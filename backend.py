from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import uuid
import hashlib
import os
from datetime import datetime, timezone
from dotenv import load_dotenv
from google import genai

load_dotenv()

app = FastAPI(title="VyaparDesk API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = "vyapardesk.db"


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


def init_db():
    conn = get_db()
    cur = conn.cursor()

    cur.executescript(
        """
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            store_name TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS products (
            id TEXT PRIMARY KEY,
            owner_id TEXT NOT NULL,
            name TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS sales (
            id TEXT PRIMARY KEY,
            owner_id TEXT NOT NULL,
            sold_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS sale_lines (
            id TEXT PRIMARY KEY,
            sale_id TEXT NOT NULL,
            product_id TEXT NOT NULL,
            quantity INTEGER NOT NULL,
            price_paise INTEGER NOT NULL
        );

        CREATE TABLE IF NOT EXISTS returns (
            id TEXT PRIMARY KEY,
            sale_line_id TEXT NOT NULL,
            quantity INTEGER NOT NULL,
            returned_at TEXT NOT NULL
        );
        """
    )

    cur.execute("SELECT COUNT(*) as cnt FROM users")
    if cur.fetchone()["cnt"] == 0:
        cur.execute(
            "INSERT INTO users (id, name, email, password_hash, store_name) VALUES (?, ?, ?, ?, ?)",
            (
                "owner_1",
                "Store Admin",
                "admin@vyapardesk.in",
                hash_password("admin123"),
                "Campus General & Tech Store",
            ),
        )

    cur.execute("SELECT COUNT(*) as cnt FROM products")
    if cur.fetchone()["cnt"] == 0:
        now_iso = datetime.now(timezone.utc).isoformat()
        cur.execute(
            "INSERT INTO products (id, owner_id, name) VALUES (?, ?, ?)",
            ("prod_1", "owner_1", "Classic Cotton T-Shirt"),
        )
        cur.execute(
            "INSERT INTO sales (id, owner_id, sold_at) VALUES (?, ?, ?)",
            ("SALE-1001", "owner_1", now_iso),
        )
        cur.execute(
            "INSERT INTO sale_lines (id, sale_id, product_id, quantity, price_paise) VALUES (?, ?, ?, ?, ?)",
            ("line_1", "SALE-1001", "prod_1", 2, 49900),
        )

    conn.commit()
    conn.close()


init_db()


class LoginIn(BaseModel):
    email: str
    password: str


class RegisterIn(BaseModel):
    name: str
    email: str
    password: str
    store_name: str


class ProductIn(BaseModel):
    name: str
    owner_id: str = "owner_1"


class SaleIn(BaseModel):
    product_id: str
    quantity: int
    price_paise: int
    sold_at: str
    owner_id: str = "owner_1"


class ReturnIn(BaseModel):
    sale_line_id: str
    quantity: int
    returned_at: str


class AIChatIn(BaseModel):
    owner_id: str = "owner_1"
    question: str
    lang: str = "en"


@app.post("/api/login")
def login(payload: LoginIn):
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM users WHERE email = ?", (payload.email.strip().lower(),))
    user = cur.fetchone()
    conn.close()

    if not user or user["password_hash"] != hash_password(payload.password):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    return {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "store_name": user["store_name"],
    }


@app.post("/api/register")
def register(payload: RegisterIn):
    conn = get_db()
    cur = conn.cursor()
    email = payload.email.strip().lower()
    cur.execute("SELECT id FROM users WHERE email = ?", (email,))
    if cur.fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail="Email already registered.")

    user_id = f"owner_{uuid.uuid4().hex[:6]}"
    cur.execute(
        "INSERT INTO users (id, name, email, password_hash, store_name) VALUES (?, ?, ?, ?, ?)",
        (user_id, payload.name.strip(), email, hash_password(payload.password), payload.store_name.strip()),
    )
    conn.commit()
    conn.close()

    return {
        "id": user_id,
        "name": payload.name.strip(),
        "email": email,
        "store_name": payload.store_name.strip(),
    }


@app.get("/api/store")
def get_store(owner_id: str = "owner_1"):
    conn = get_db()
    cur = conn.cursor()

    cur.execute("SELECT * FROM products WHERE owner_id = ?", (owner_id,))
    products = [dict(r) for r in cur.fetchall()]

    cur.execute("SELECT * FROM sales WHERE owner_id = ?", (owner_id,))
    sales = [dict(r) for r in cur.fetchall()]
    sale_ids = [s["id"] for s in sales]

    if sale_ids:
        placeholders = ",".join("?" for _ in sale_ids)
        cur.execute(f"SELECT * FROM sale_lines WHERE sale_id IN ({placeholders})", sale_ids)
        sale_lines = [dict(r) for r in cur.fetchall()]
    else:
        sale_lines = []

    line_ids = [l["id"] for l in sale_lines]
    if line_ids:
        placeholders = ",".join("?" for _ in line_ids)
        cur.execute(f"SELECT * FROM returns WHERE sale_line_id IN ({placeholders})", line_ids)
        returns = [dict(r) for r in cur.fetchall()]
    else:
        returns = []

    conn.close()
    return {
        "owner_id": owner_id,
        "products": products,
        "sales": sales,
        "saleLines": sale_lines,
        "returns": returns,
    }


@app.post("/api/products")
def create_product(payload: ProductIn):
    conn = get_db()
    cur = conn.cursor()
    prod_id = f"prod_{uuid.uuid4().hex[:6]}"
    cur.execute(
        "INSERT INTO products (id, owner_id, name) VALUES (?, ?, ?)",
        (prod_id, payload.owner_id, payload.name.strip()),
    )
    conn.commit()
    conn.close()
    return {"id": prod_id, "owner_id": payload.owner_id, "name": payload.name.strip()}


@app.post("/api/sales")
def create_sale(payload: SaleIn):
    if payload.quantity <= 0 or payload.price_paise < 0:
        raise HTTPException(status_code=400, detail="Invalid quantity or price")

    conn = get_db()
    cur = conn.cursor()
    sale_id = f"SALE-{uuid.uuid4().hex[:4].upper()}"
    line_id = f"line_{uuid.uuid4().hex[:6]}"

    cur.execute(
        "INSERT INTO sales (id, owner_id, sold_at) VALUES (?, ?, ?)",
        (sale_id, payload.owner_id, payload.sold_at),
    )
    cur.execute(
        "INSERT INTO sale_lines (id, sale_id, product_id, quantity, price_paise) VALUES (?, ?, ?, ?, ?)",
        (line_id, sale_id, payload.product_id, payload.quantity, payload.price_paise),
    )
    conn.commit()
    conn.close()

    return {
        "sale": {"id": sale_id, "owner_id": payload.owner_id, "sold_at": payload.sold_at},
        "saleLine": {
            "id": line_id,
            "sale_id": sale_id,
            "product_id": payload.product_id,
            "quantity": payload.quantity,
            "price_paise": payload.price_paise,
        },
    }


@app.post("/api/returns")
def create_return(payload: ReturnIn):
    conn = get_db()
    cur = conn.cursor()

    cur.execute("SELECT quantity FROM sale_lines WHERE id = ?", (payload.sale_line_id,))
    line = cur.fetchone()
    if not line:
        conn.close()
        raise HTTPException(status_code=404, detail="Sale line not found")

    cur.execute("SELECT COALESCE(SUM(quantity), 0) as total FROM returns WHERE sale_line_id = ?", (payload.sale_line_id,))
    already_returned = cur.fetchone()["total"]
    remaining = line["quantity"] - already_returned

    if payload.quantity <= 0 or payload.quantity > remaining:
        conn.close()
        raise HTTPException(status_code=400, detail=f"Cannot exceed remaining returnable quantity ({remaining}).")

    ret_id = f"ret_{uuid.uuid4().hex[:6]}"
    cur.execute(
        "INSERT INTO returns (id, sale_line_id, quantity, returned_at) VALUES (?, ?, ?, ?)",
        (ret_id, payload.sale_line_id, payload.quantity, payload.returned_at),
    )
    conn.commit()
    conn.close()

    return {
        "id": ret_id,
        "sale_line_id": payload.sale_line_id,
        "quantity": payload.quantity,
        "returned_at": payload.returned_at,
    }


@app.post("/api/ai-chat")
def ai_chat(payload: AIChatIn):
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY environment variable is not set on the server.",
        )

    store = get_store(payload.owner_id)
    product_map = {p["id"]: p["name"] for p in store["products"]}
    sale_date_map = {s["id"]: s["sold_at"] for s in store["sales"]}
    returns_by_line = {}
    for r in store["returns"]:
        returns_by_line[r["sale_line_id"]] = returns_by_line.get(r["sale_line_id"], 0) + r["quantity"]

    gross_paise = 0
    returns_paise = 0
    product_stats = {}

    for line in store["saleLines"]:
        p_name = product_map.get(line["product_id"], "Unknown")
        sold_qty = line["quantity"]
        ret_qty = returns_by_line.get(line["id"], 0)
        line_gross = sold_qty * line["price_paise"]
        line_ret = ret_qty * line["price_paise"]

        gross_paise += line_gross
        returns_paise += line_ret

        if p_name not in product_stats:
            product_stats[p_name] = {"sold": 0, "returned": 0, "net_rupees": 0.0}
        product_stats[p_name]["sold"] += sold_qty
        product_stats[p_name]["returned"] += ret_qty
        product_stats[p_name]["net_rupees"] += (line_gross - line_ret) / 100.0

    net_paise = gross_paise - returns_paise
    summary_context = (
        f"Current Date/Time: {datetime.now().strftime('%Y-%m-%d %H:%M')}\n"
        f"Total Gross Revenue: ₹{gross_paise / 100:.2f}\n"
        f"Total Returns Value: ₹{returns_paise / 100:.2f}\n"
        f"Total Net Revenue: ₹{net_paise / 100:.2f}\n"
        f"Product Breakdown: {product_stats}\n"
        f"Total Sales Transactions: {len(store['sales'])}\n"
        f"Recent Sale Dates: {list(sale_date_map.values())[-5:]}"
    )

    lang_instruction = (
        "Respond strictly in clear, simple Hindi (Devanagari script) suitable for an Indian shopkeeper."
        if payload.lang == "hi"
        else "Respond in clear English (or Hinglish if the user asks in Hinglish)."
    )

    system_prompt = (
        "You are VyaparMitra AI, an intelligent retail business assistant inside VyaparDesk. "
        f"{lang_instruction} "
        "Use exact INR (₹) numbers from the store data provided below. "
        "Do not invent sales figures that are not in the data.\n\n"
        f"--- LIVE STORE DATA ---\n{summary_context}"
    )

    try:
        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=f"{system_prompt}\n\nMerchant Question: {payload.question}",
        )
        return {"reply": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini API error: {str(e)}")