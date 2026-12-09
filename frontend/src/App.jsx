import React, { useState, useMemo, useEffect } from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  BookOpen,
  BarChart3,
  Menu,
  X,
  IndianRupee,
  TrendingUp,
  RotateCcw,
  Package,
  Sparkles,
  Search,
  Download,
  CheckCircle2,
  AlertCircle,
  Plus,
  Store,
  LogOut,
  Lock,
  Mail,
  User,
  Bot,
  Send,
  Languages,
  ArrowUpRight,
  Award,
  Activity,
  ShoppingBag,
  Calendar,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const TRANSLATIONS = {
  en: {
    appName: 'VyaparDesk',
    dashboard: 'Dashboard',
    recordSale: 'Record Sale',
    salesLedger: 'Sales Ledger',
    reports: 'Reports',
    signOut: 'Sign Out',
    today: 'Today',
    last7Days: 'Last 7 Days',
    thisMonth: 'This Month',
    customRange: 'Custom Range',
    welcomeBack: 'Store Overview',
    welcomeSub: 'Real-time revenue, returns, and inventory performance',
    netRevenue: 'Net Revenue',
    grossMinusReturns: 'After deducting returns',
    grossSalesRevenue: 'Gross Sales',
    totalUnitsSold: 'units sold',
    returnsValue: 'Returns Value',
    unitsReturnedText: 'units returned',
    avgOrderValue: 'Avg. Sale Value',
    acrossOrders: 'orders recorded',
    revenueTrend: 'Revenue vs. Returns Trend',
    revenueTrendSub: 'Daily breakdown for selected period',
    grossLegend: 'Gross Sales',
    returnsLegend: 'Returns',
    topProducts: 'Top Performing Products',
    topProductsSub: 'By net revenue contribution',
    noProductData: 'Record sales to view product performance breakdown.',
    storeSummary: 'Smart Store Insights',
    syncedDb: 'Live SQLite Ledger Synced',
    recentActivity: 'Recent Transactions',
    viewFullLedger: 'Full Ledger →',
    noSalesYet: 'No sales recorded yet. Click "Record Sale" to add your first entry!',
    recordNewSale: 'Record New Sale',
    recordNewSaleSub: 'Enter line item details below. Saved permanently to SQLite.',
    product: 'Product',
    addNewProduct: '+ Add New Product',
    cancel: 'Cancel',
    save: 'Save',
    quantityUnits: 'Quantity (Units)',
    unitPrice: 'Unit Price (₹)',
    saleDateTime: 'Sale Date & Time',
    liveLinePreview: 'Live Line Total Preview',
    confirmRecordSale: 'Confirm & Record Sale',
    searchPlaceholder: 'Search by product name or Sale ID...',
    dateAndId: 'Date & ID',
    productName: 'Product Name',
    qtySold: 'Qty Sold',
    qtyReturned: 'Qty Returned',
    lineTotal: 'Line Total',
    status: 'Status',
    action: 'Action',
    recordReturn: 'Record Return',
    completed: 'Completed',
    partiallyReturned: 'Partially Returned',
    fullyReturned: 'Fully Returned',
    exportCsv: 'Export CSV',
    netUnits: 'Net Units',
    total: 'Total',
    recordItemReturn: 'Record Item Return',
    returnQuantity: 'Return Quantity',
    returnDateTime: 'Return Date & Time',
    confirmReturn: 'Confirm Return',
    askAiBtn: 'Ask VyaparMitra AI',
    aiWelcome: 'Namaste! I am VyaparMitra AI. Ask me anything about your sales, returns, or top products.',
    aiPlaceholder: 'Ask about your sales...',
    aiThinking: 'VyaparMitra is thinking...',
    chip1: 'Total net revenue?',
    chip2: 'Best selling product?',
    chip3: 'Return rate analysis',
  },
  hi: {
    appName: 'व्यापार डेस्क (VyaparDesk)',
    dashboard: 'डैशबोर्ड',
    recordSale: 'बिक्री दर्ज करें',
    salesLedger: 'बिक्री बहीखाता',
    reports: 'रिपोर्ट्स',
    signOut: 'लॉग आउट',
    today: 'आज',
    last7Days: 'पिछले 7 दिन',
    thisMonth: 'इस महीने',
    customRange: 'कस्टम तारीख',
    welcomeBack: 'दुकान का ओवरव्यू',
    welcomeSub: 'बिक्री, वापसी और स्टॉक का लाइव विश्लेषण',
    netRevenue: 'शुद्ध कमाई (Net Revenue)',
    grossMinusReturns: 'वापसी घटाने के बाद शुद्ध आय',
    grossSalesRevenue: 'कुल बिक्री (Gross Sales)',
    totalUnitsSold: 'पीस बिके',
    returnsValue: 'वापसी राशि (Returns)',
    unitsReturnedText: 'पीस वापस आए',
    avgOrderValue: 'औसत बिल राशि',
    acrossOrders: 'कुल बिल दर्ज',
    revenueTrend: 'बिक्री बनाम वापसी ग्राफ',
    revenueTrendSub: 'चुनी गई अवधि का दैनिक विवरण',
    grossLegend: 'कुल बिक्री',
    returnsLegend: 'वापसी',
    topProducts: 'सबसे ज्यादा बिकने वाले सामान',
    topProductsSub: 'शुद्ध कमाई में हिस्सेदारी के अनुसार',
    noProductData: 'प्रोडक्ट विश्लेषण देखने के लिए बिक्री दर्ज करें।',
    storeSummary: 'स्मार्ट दुकान सारांश',
    syncedDb: 'SQLite डेटाबेस से लाइव जुड़ा हुआ',
    recentActivity: 'हाल के लेन-देन',
    viewFullLedger: 'पूरा बहीखाता →',
    noSalesYet: 'अभी कोई बिक्री दर्ज नहीं है। पहली बिक्री जोड़ने के लिए "बिक्री दर्ज करें" दबाएं!',
    recordNewSale: 'नई बिक्री दर्ज करें',
    recordNewSaleSub: 'नीचे सामान का विवरण भरें। यह डेटाबेस में सुरक्षित रहेगा।',
    product: 'प्रोडक्ट / सामान',
    addNewProduct: '+ नया सामान जोड़ें',
    cancel: 'रद्द करें',
    save: 'सेव करें',
    quantityUnits: 'मात्रा (पीस)',
    unitPrice: 'प्रति पीस कीमत (₹)',
    saleDateTime: 'बिक्री की तारीख और समय',
    liveLinePreview: 'कुल बिल राशि पूर्वावलोकन',
    confirmRecordSale: 'बिक्री पक्की करें',
    searchPlaceholder: 'सामान का नाम या सेल ID खोजें...',
    dateAndId: 'तारीख और ID',
    productName: 'सामान का नाम',
    qtySold: 'बिके पीस',
    qtyReturned: 'वापस पीस',
    lineTotal: 'कुल राशि',
    status: 'स्थिति',
    action: 'कार्रवाई',
    recordReturn: 'वापसी दर्ज करें',
    completed: 'पूर्ण',
    partiallyReturned: 'आंशिक वापसी',
    fullyReturned: 'पूर्ण वापसी',
    exportCsv: 'CSV डाउनलोड करें',
    netUnits: 'शुद्ध पीस',
    total: 'कुल योग',
    recordItemReturn: 'सामान वापसी दर्ज करें',
    returnQuantity: 'वापसी की मात्रा',
    returnDateTime: 'वापसी की तारीख और समय',
    confirmReturn: 'वापसी पक्की करें',
    askAiBtn: 'व्यापारमित्र AI से पूछें',
    aiWelcome: 'नमस्ते! मैं व्यापारमित्र AI हूँ। अपनी दुकान की बिक्री, वापसी या सबसे ज्यादा बिकने वाले सामान के बारे में कुछ भी पूछें।',
    aiPlaceholder: 'अपनी बिक्री के बारे में पूछें...',
    aiThinking: 'व्यापारमित्र सोच रहा है...',
    chip1: 'कुल शुद्ध कमाई कितनी है?',
    chip2: 'सबसे ज्यादा बिकने वाला सामान?',
    chip3: 'वापसी दर (Return rate) बताएं',
  },
};

const formatINR = (paise) => {
  const rupees = (paise || 0) / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: rupees % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rupees);
};

const toLocalDatetimeInput = (isoString) => {
  const d = isoString ? new Date(isoString) : new Date();
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 16);
};

const formatDateTime = (isoString) => {
  return new Date(isoString).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getDateBounds = (period, customStart, customEnd) => {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

  if (period === 'today') return { start: startOfToday, end: endOfToday };
  if (period === '7d') {
    const start = new Date(startOfToday);
    start.setDate(start.getDate() - 6);
    return { start, end: endOfToday };
  }
  if (period === 'month') {
    const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    return { start, end: endOfToday };
  }
  const start = customStart ? new Date(`${customStart}T00:00:00`) : new Date(0);
  const end = customEnd ? new Date(`${customEnd}T23:59:59.999`) : new Date(8640000000000000);
  return { start, end };
};

const AuthScreen = ({ onAuthSuccess, lang, toggleLang }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [storeName, setStoreName] = useState('');
  const [email, setEmail] = useState('admin@vyapardesk.in');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const endpoint = isRegister ? '/register' : '/login';
      const body = isRegister
        ? { name, store_name: storeName, email, password }
        : { email, password };

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || 'Authentication failed');
        return;
      }

      localStorage.setItem('vyapardesk_user', JSON.stringify(data));
      onAuthSuccess(data);
    } catch (err) {
      setError('Cannot connect to server. Make sure backend is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-indigo-50/40 to-slate-100 flex items-center justify-center p-4 relative">
      <button
        onClick={toggleLang}
        className="absolute top-5 right-5 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 backdrop-blur px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:bg-white transition"
      >
        <Languages className="h-4 w-4 text-indigo-600" />
        <span>{lang === 'en' ? 'हिंदी में देखें' : 'Switch to English'}</span>
      </button>

      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/50">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 to-violet-600 text-white text-2xl font-bold shadow-md shadow-indigo-500/25">
            ₹
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            {lang === 'hi' ? 'व्यापार डेस्क (VyaparDesk)' : 'VyaparDesk'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {lang === 'hi'
              ? isRegister
                ? 'अपनी दुकान का नया खाता बनाएं'
                : 'अपनी दुकान का बहीखाता प्रबंधित करने के लिए लॉगिन करें'
              : isRegister
              ? 'Create your merchant store account'
              : 'Sign in to manage your store ledger'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isRegister && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {lang === 'hi' ? 'मालिक का नाम' : 'Owner Name'}
                </label>
                <div className="relative mt-1">
                  <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Shreyash Mishra"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {lang === 'hi' ? 'दुकान / व्यापार का नाम' : 'Store / Business Name'}
                </label>
                <div className="relative mt-1">
                  <Store className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Mishra Enterprises"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700">
              {lang === 'hi' ? 'ईमेल पता' : 'Email Address'}
            </label>
            <div className="relative mt-1">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                placeholder="admin@vyapardesk.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              {lang === 'hi' ? 'पासवर्ड' : 'Password'}
            </label>
            <div className="relative mt-1">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50"
          >
            {submitting
              ? lang === 'hi'
                ? 'कृपया प्रतीक्षा करें...'
                : 'Please wait...'
              : isRegister
              ? lang === 'hi'
                ? 'दुकान खाता बनाएं'
                : 'Create Store Account'
              : lang === 'hi'
              ? 'लॉगिन करें (Sign In)'
              : 'Sign In'}
          </button>
        </form>

        {!isRegister && (
          <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs text-slate-500 text-center">
            Demo Login: <span className="font-mono font-semibold text-slate-700">admin@vyapardesk.in</span> /{' '}
            <span className="font-mono font-semibold text-slate-700">admin123</span>
          </div>
        )}

        <div className="mt-5 text-center text-sm text-slate-600">
          {isRegister
            ? lang === 'hi'
              ? 'पहले से खाता है?'
              : 'Already have an account?'
            : lang === 'hi'
            ? 'नया खाता बनाना चाहते हैं?'
            : "Don't have a store account?"}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
              if (!isRegister) {
                setEmail('');
                setPassword('');
              } else {
                setEmail('admin@vyapardesk.in');
                setPassword('admin123');
              }
            }}
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            {isRegister
              ? lang === 'hi'
                ? 'लॉगिन करें'
                : 'Sign In'
              : lang === 'hi'
              ? 'रजिस्टर करें'
              : 'Register Store'}
          </button>
        </div>
      </div>
    </div>
  );
};

const PeriodFilterBar = ({ period, setPeriod, customStart, setCustomStart, customEnd, setCustomEnd, t }) => {
  const options = [
    { id: 'today', label: t.today },
    { id: '7d', label: t.last7Days },
    { id: 'month', label: t.thisMonth },
    { id: 'custom', label: t.customRange },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex rounded-xl border border-slate-200/80 bg-white p-1 shadow-2xs">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setPeriod(opt.id)}
            className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition focus:outline-none ${
              period === opt.id
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {period === 'custom' && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm shadow-2xs">
          <Calendar className="h-4 w-4 text-slate-400" />
          <input
            type="date"
            value={customStart}
            onChange={(e) => setCustomStart(e.target.value)}
            aria-label="Start date"
            className="rounded border border-slate-200 px-2 py-1 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
          />
          <span className="text-slate-400 text-xs">→</span>
          <input
            type="date"
            value={customEnd}
            onChange={(e) => setCustomEnd(e.target.value)}
            aria-label="End date"
            className="rounded border border-slate-200 px-2 py-1 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      )}
    </div>
  );
};

// Interactive Revenue & Returns Bar Chart Component
const RevenueTrendChart = ({ dailyData, t }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const maxVal = useMemo(() => {
    if (dailyData.length === 0) return 100;
    return Math.max(...dailyData.map((d) => Math.max(d.gross_paise, d.returns_paise)), 100);
  }, [dailyData]);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs flex flex-col justify-between">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Activity className="h-4 w-4" />
            </span>
            <h2 className="text-base font-bold text-slate-900">{t.revenueTrend}</h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">{t.revenueTrendSub}</p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
            <span className="text-slate-600">{t.grossLegend}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="text-slate-600">{t.returnsLegend}</span>
          </div>
        </div>
      </div>

      {dailyData.length === 0 ? (
        <div className="my-12 flex flex-col items-center justify-center text-center text-slate-400">
          <BarChart3 className="h-10 w-10 text-slate-300 mb-2" />
          <p className="text-xs">{t.noProductData}</p>
        </div>
      ) : (
        <div className="mt-6">
          <div className="relative h-48 flex items-end gap-2 sm:gap-3 pt-8 pb-2 px-1 border-b border-slate-100">
            {/* Background Gridlines */}
            <div className="absolute inset-x-0 top-8 border-t border-dashed border-slate-100 pointer-events-none" />
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-100 pointer-events-none" />

            {dailyData.map((day, idx) => {
              const grossPct = Math.max(4, Math.round((day.gross_paise / maxVal) * 100));
              const retPct = day.returns_paise > 0 ? Math.max(4, Math.round((day.returns_paise / maxVal) * 100)) : 0;
              const isHovered = hoveredIdx === idx;

              return (
                <div
                  key={day.dateKey}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="relative flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
                >
                  {/* Floating Tooltip */}
                  {isHovered && (
                    <div className="absolute -top-3 z-20 -translate-y-full rounded-xl bg-slate-900 px-3 py-2 text-[11px] text-white shadow-lg whitespace-nowrap pointer-events-none">
                      <p className="font-bold text-slate-200 mb-0.5">{day.label}</p>
                      <p className="text-indigo-300">
                        {t.grossLegend}: <span className="font-semibold text-white">{formatINR(day.gross_paise)}</span>
                      </p>
                      {day.returns_paise > 0 && (
                        <p className="text-amber-300">
                          {t.returnsLegend}: <span className="font-semibold text-white">{formatINR(day.returns_paise)}</span>
                        </p>
                      )}
                    </div>
                  )}

                  <div className="w-full max-w-[36px] h-full flex items-end justify-center gap-1">
                    <div
                      style={{ height: `${grossPct}%` }}
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        isHovered
                          ? 'bg-indigo-700 shadow-md shadow-indigo-500/20'
                          : 'bg-linear-to-t from-indigo-600 to-indigo-400'
                      }`}
                    />
                    {retPct > 0 && (
                      <div
                        style={{ height: `${retPct}%` }}
                        className="w-2.5 rounded-t-md bg-amber-400 transition-all duration-300"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* X-Axis Labels */}
          <div className="mt-2 flex items-center gap-2 sm:gap-3 px-1">
            {dailyData.map((day, idx) => (
              <div
                key={day.dateKey}
                className={`flex-1 text-center text-[10px] sm:text-xs truncate ${
                  hoveredIdx === idx ? 'font-bold text-indigo-600' : 'text-slate-400'
                }`}
              >
                {day.shortLabel}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('vyapardesk_lang') || 'en');
  const t = TRANSLATIONS[lang];

  const toggleLang = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    localStorage.setItem('vyapardesk_lang', next);
    setAiMessages([{ role: 'assistant', text: TRANSLATIONS[next].aiWelcome }]);
  };

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('vyapardesk_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [storeData, setStoreData] = useState({
    owner_id: user?.id || 'owner_1',
    products: [],
    sales: [],
    saleLines: [],
    returns: [],
  });
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const todayStr = new Date().toISOString().slice(0, 10);
  const weekAgoStr = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);
  const [period, setPeriod] = useState('month');
  const [customStart, setCustomStart] = useState(weekAgoStr);
  const [customEnd, setCustomEnd] = useState(todayStr);

  const [searchQuery, setSearchQuery] = useState('');
  const [returnModalLine, setReturnModalLine] = useState(null);
  const [returnQty, setReturnQty] = useState(1);
  const [returnDate, setReturnDate] = useState(toLocalDatetimeInput());
  const [returnError, setReturnError] = useState('');

  const [selectedProductId, setSelectedProductId] = useState('');
  const [saleQty, setSaleQty] = useState('1');
  const [unitPriceRupees, setUnitPriceRupees] = useState('100');
  const [soldAt, setSoldAt] = useState(toLocalDatetimeInput());
  const [saleErrors, setSaleErrors] = useState({});
  const [showNewProductInput, setShowNewProductInput] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductError, setNewProductError] = useState('');

  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([{ role: 'assistant', text: TRANSLATIONS[lang].aiWelcome }]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const fetchStoreData = async () => {
      try {
        const res = await fetch(`${API_BASE}/store?owner_id=${user.id}`);
        if (!res.ok) throw new Error('Failed to load store data');
        const data = await res.json();
        setStoreData(data);
        if (data.products.length > 0) {
          setSelectedProductId(data.products[0].id);
        } else {
          setSelectedProductId('');
        }
      } catch (err) {
        showToast('Could not connect to backend API');
      } finally {
        setLoading(false);
      }
    };
    fetchStoreData();
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('vyapardesk_user');
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleAskAI = async (e, presetQuestion = null) => {
    if (e) e.preventDefault();
    const question = (presetQuestion || aiInput).trim();
    if (!question || aiLoading) return;

    setAiMessages((prev) => [...prev, { role: 'user', text: question }]);
    setAiInput('');
    setAiLoading(true);

    try {
      const res = await fetch(`${API_BASE}/ai-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ owner_id: user.id, question, lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiMessages((prev) => [
          ...prev,
          { role: 'assistant', text: `Error: ${data.detail || 'Could not reach AI assistant.'}` },
        ]);
      } else {
        setAiMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      }
    } catch (err) {
      setAiMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Network error: Backend server se connect nahi ho paya.' },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const enrichedLines = useMemo(() => {
    const productMap = Object.fromEntries(storeData.products.map((p) => [p.id, p]));
    const saleMap = Object.fromEntries(storeData.sales.map((s) => [s.id, s]));

    return storeData.saleLines
      .map((line) => {
        const sale = saleMap[line.sale_id];
        const product = productMap[line.product_id];
        const lineReturns = storeData.returns.filter((r) => r.sale_line_id === line.id);
        const returned_qty = lineReturns.reduce((acc, r) => acc + r.quantity, 0);
        const remaining_qty = line.quantity - returned_qty;
        const line_total_paise = line.quantity * line.price_paise;

        let status = 'Completed';
        if (returned_qty >= line.quantity) status = 'Fully Returned';
        else if (returned_qty > 0) status = 'Partially Returned';

        return {
          ...line,
          sold_at: sale?.sold_at || new Date().toISOString(),
          product_name: product?.name || 'Unknown Product',
          returned_qty,
          remaining_qty,
          line_total_paise,
          status,
        };
      })
      .sort((a, b) => new Date(b.sold_at) - new Date(a.sold_at));
  }, [storeData]);

  const analytics = useMemo(() => {
    const { start, end } = getDateBounds(period, customStart, customEnd);
    const inRange = (iso) => {
      const d = new Date(iso);
      return d >= start && d <= end;
    };

    const saleMap = Object.fromEntries(storeData.sales.map((s) => [s.id, s]));
    const lineMap = Object.fromEntries(storeData.saleLines.map((l) => [l.id, l]));

    const periodLines = storeData.saleLines.filter((l) => {
      const sale = saleMap[l.sale_id];
      return sale && inRange(sale.sold_at);
    });

    const periodReturns = storeData.returns.filter((r) => inRange(r.returned_at));

    const gross_revenue_paise = periodLines.reduce((sum, l) => sum + l.quantity * l.price_paise, 0);
    const units_sold = periodLines.reduce((sum, l) => sum + l.quantity, 0);

    const returns_paise = periodReturns.reduce((sum, r) => {
      const line = lineMap[r.sale_line_id];
      return sum + (line ? r.quantity * line.price_paise : 0);
    }, 0);
    const units_returned = periodReturns.reduce((sum, r) => sum + r.quantity, 0);

    const net_revenue_paise = gross_revenue_paise - returns_paise;
    const net_units = units_sold - units_returned;

    const uniqueOrders = new Set(periodLines.map((l) => l.sale_id)).size;
    const avg_order_paise = uniqueOrders > 0 ? Math.round(gross_revenue_paise / uniqueOrders) : 0;
    const return_rate_pct = units_sold > 0 ? ((units_returned / units_sold) * 100).toFixed(1) : '0.0';
    const retention_pct = units_sold > 0 ? (100 - (units_returned / units_sold) * 100).toFixed(1) : '100.0';

    // Daily breakdown for chart
    const dailyMap = {};
    periodLines.forEach((l) => {
      const sale = saleMap[l.sale_id];
      if (!sale) return;
      const d = new Date(sale.sold_at);
      const key = d.toISOString().slice(0, 10);
      if (!dailyMap[key]) {
        dailyMap[key] = {
          dateKey: key,
          label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          shortLabel: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
          gross_paise: 0,
          returns_paise: 0,
        };
      }
      dailyMap[key].gross_paise += l.quantity * l.price_paise;
    });

    periodReturns.forEach((r) => {
      const line = lineMap[r.sale_line_id];
      if (!line) return;
      const d = new Date(r.returned_at);
      const key = d.toISOString().slice(0, 10);
      if (!dailyMap[key]) {
        dailyMap[key] = {
          dateKey: key,
          label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          shortLabel: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
          gross_paise: 0,
          returns_paise: 0,
        };
      }
      dailyMap[key].returns_paise += r.quantity * line.price_paise;
    });

    const dailyTrend = Object.values(dailyMap)
      .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
      .slice(-10);

    const byProduct = storeData.products
      .map((prod) => {
        const pLines = periodLines.filter((l) => l.product_id === prod.id);
        const pReturns = periodReturns.filter((r) => lineMap[r.sale_line_id]?.product_id === prod.id);

        const pUnitsSold = pLines.reduce((s, l) => s + l.quantity, 0);
        const pUnitsReturned = pReturns.reduce((s, r) => s + r.quantity, 0);
        const pGrossPaise = pLines.reduce((s, l) => s + l.quantity * l.price_paise, 0);
        const pReturnsPaise = pReturns.reduce((s, r) => {
          const line = lineMap[r.sale_line_id];
          return s + (line ? r.quantity * line.price_paise : 0);
        }, 0);
        const pNetPaise = pGrossPaise - pReturnsPaise;

        return {
          product_id: prod.id,
          product_name: prod.name,
          units_sold: pUnitsSold,
          units_returned: pUnitsReturned,
          net_units: pUnitsSold - pUnitsReturned,
          gross_revenue_paise: pGrossPaise,
          returns_paise: pReturnsPaise,
          net_revenue_paise: pNetPaise,
          share_pct: net_revenue_paise > 0 ? Math.max(0, Math.round((pNetPaise / net_revenue_paise) * 100)) : 0,
        };
      })
      .filter((row) => row.units_sold > 0 || row.units_returned > 0)
      .sort((a, b) => b.net_revenue_paise - a.net_revenue_paise);

    let insightText =
      lang === 'hi'
        ? 'इस अवधि में कोई बिक्री या वापसी दर्ज नहीं की गई है।'
        : 'No sales or return activity recorded in this date range.';
    if (byProduct.length > 0) {
      const topProduct = byProduct[0];
      const highestReturnProd = [...byProduct].sort((a, b) => b.units_returned - a.units_returned)[0];

      insightText =
        lang === 'hi'
          ? `${topProduct.product_name} ${formatINR(topProduct.net_revenue_paise)} की शुद्ध कमाई (${
              topProduct.net_units
            } शुद्ध पीस) के साथ सबसे आगे है। कुल वापसी दर ${return_rate_pct}% है${
              highestReturnProd && highestReturnProd.units_returned > 0
                ? `, जिसमें ${highestReturnProd.product_name} के ${highestReturnProd.units_returned} पीस वापस हुए हैं।`
                : '।'
            }`
          : `${topProduct.product_name} leads this period with ${formatINR(
              topProduct.net_revenue_paise
            )} in net revenue (${topProduct.net_units} net units). Overall unit return rate is ${return_rate_pct}%${
              highestReturnProd && highestReturnProd.units_returned > 0
                ? `, with ${highestReturnProd.product_name} accounting for ${highestReturnProd.units_returned} returned unit(s).`
                : ', indicating strong order retention.'
            }`;
    }

    return {
      gross_revenue_paise,
      returns_paise,
      net_revenue_paise,
      units_sold,
      units_returned,
      net_units,
      uniqueOrders,
      avg_order_paise,
      return_rate_pct,
      retention_pct,
      dailyTrend,
      byProduct,
      insightText,
    };
  }, [storeData, period, customStart, customEnd, lang]);

  const recentActivities = useMemo(() => {
    const productMap = Object.fromEntries(storeData.products.map((p) => [p.id, p]));
    const saleMap = Object.fromEntries(storeData.sales.map((s) => [s.id, s]));
    const lineMap = Object.fromEntries(storeData.saleLines.map((l) => [l.id, l]));

    const saleEvents = storeData.saleLines.map((l) => {
      const sale = saleMap[l.sale_id];
      return {
        id: `act_s_${l.id}`,
        type: 'sale',
        title: productMap[l.product_id]?.name || 'Item',
        subtitle: `${l.quantity} unit(s) • ${l.sale_id}`,
        amount_paise: l.quantity * l.price_paise,
        timestamp: sale?.sold_at || new Date().toISOString(),
      };
    });

    const returnEvents = storeData.returns.map((r) => {
      const line = lineMap[r.sale_line_id];
      return {
        id: `act_r_${r.id}`,
        type: 'return',
        title: productMap[line?.product_id]?.name || 'Item',
        subtitle: `Returned ${r.quantity} unit(s) • ${line?.sale_id || ''}`,
        amount_paise: line ? r.quantity * line.price_paise : 0,
        timestamp: r.returned_at,
      };
    });

    return [...saleEvents, ...returnEvents]
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 5);
  }, [storeData]);

  const filteredLedger = useMemo(() => {
    const { start, end } = getDateBounds(period, customStart, customEnd);
    const q = searchQuery.trim().toLowerCase();

    return enrichedLines.filter((row) => {
      const d = new Date(row.sold_at);
      const matchesPeriod = d >= start && d <= end;
      const matchesSearch =
        !q ||
        row.product_name.toLowerCase().includes(q) ||
        row.sale_id.toLowerCase().includes(q);
      return matchesPeriod && matchesSearch;
    });
  }, [enrichedLines, period, customStart, customEnd, searchQuery]);

  if (!user) {
    return <AuthScreen onAuthSuccess={(loggedInUser) => setUser(loggedInUser)} lang={lang} toggleLang={toggleLang} />;
  }

  const handleAddProduct = async () => {
    const trimmed = newProductName.trim();
    if (!trimmed) {
      setNewProductError('Product name cannot be empty.');
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmed, owner_id: user.id }),
      });
      if (!res.ok) throw new Error('Failed to add product');
      const newProd = await res.json();

      setStoreData((prev) => ({
        ...prev,
        products: [...prev.products, newProd],
      }));
      setSelectedProductId(newProd.id);
      setNewProductName('');
      setNewProductError('');
      setShowNewProductInput(false);
      showToast(`Added product "${trimmed}"`);
    } catch (err) {
      setNewProductError(err.message);
    }
  };

  const handleRecordSale = async (e) => {
    e.preventDefault();
    const errors = {};
    const qtyNum = Number(saleQty);
    const priceNum = Number(unitPriceRupees);

    if (!selectedProductId) errors.product = 'Please add or select a product first.';
    if (!Number.isInteger(qtyNum) || qtyNum <= 0) errors.qty = 'Quantity must be a whole number greater than 0.';
    if (Number.isNaN(priceNum) || priceNum < 0) errors.price = 'Unit price must be ₹0 or greater.';
    if (!soldAt) errors.soldAt = 'Please choose a valid sale date and time.';

    if (Object.keys(errors).length > 0) {
      setSaleErrors(errors);
      return;
    }

    const price_paise = Math.round(priceNum * 100);
    const isoSoldAt = new Date(soldAt).toISOString();

    try {
      const res = await fetch(`${API_BASE}/sales`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: selectedProductId,
          quantity: qtyNum,
          price_paise,
          sold_at: isoSoldAt,
          owner_id: user.id,
        }),
      });
      if (!res.ok) throw new Error('Failed to record sale');
      const { sale, saleLine } = await res.json();

      setStoreData((prev) => ({
        ...prev,
        sales: [sale, ...prev.sales],
        saleLines: [saleLine, ...prev.saleLines],
      }));

      setSaleErrors({});
      setSaleQty('1');
      setSoldAt(toLocalDatetimeInput());
      showToast(`Sale recorded: ${qtyNum} unit(s) for ${formatINR(qtyNum * price_paise)}`);
    } catch (err) {
      showToast(err.message);
    }
  };

  const openReturnModal = (line) => {
    setReturnModalLine(line);
    setReturnQty(1);
    setReturnDate(toLocalDatetimeInput());
    setReturnError('');
  };

  const handleConfirmReturn = async (e) => {
    e.preventDefault();
    if (!returnModalLine) return;

    const qty = Number(returnQty);
    if (!Number.isInteger(qty) || qty <= 0) {
      setReturnError('Return quantity must be at least 1.');
      return;
    }
    if (qty > returnModalLine.remaining_qty) {
      setReturnError(`Cannot exceed remaining returnable quantity (${returnModalLine.remaining_qty}).`);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/returns`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sale_line_id: returnModalLine.id,
          quantity: qty,
          returned_at: new Date(returnDate).toISOString(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReturnError(data.detail || 'Failed to record return');
        return;
      }

      setStoreData((prev) => ({
        ...prev,
        returns: [data, ...prev.returns],
      }));

      showToast(`Recorded return of ${qty} unit(s) for ${returnModalLine.product_name}`);
      setReturnModalLine(null);
    } catch (err) {
      setReturnError('Network error while recording return');
    }
  };

  const handleExportCSV = () => {
    const headers = [
      'Product Name',
      'Units Sold',
      'Units Returned',
      'Net Units',
      'Gross Revenue (INR)',
      'Returns Value (INR)',
      'Net Revenue (INR)',
    ];

    const rows = analytics.byProduct.map((r) => [
      `"${r.product_name.replace(/"/g, '""')}"`,
      r.units_sold,
      r.units_returned,
      r.net_units,
      (r.gross_revenue_paise / 100).toFixed(2),
      (r.returns_paise / 100).toFixed(2),
      (r.net_revenue_paise / 100).toFixed(2),
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sales_report_${period}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('CSV report downloaded');
  };

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'record', label: t.recordSale, icon: PlusCircle },
    { id: 'ledger', label: t.salesLedger, icon: BookOpen },
    { id: 'reports', label: t.reports, icon: BarChart3 },
  ];

  const liveQty = Math.max(0, Number(saleQty) || 0);
  const livePricePaise = Math.max(0, Math.round((Number(unitPriceRupees) || 0) * 100));
  const liveTotalPaise = liveQty * livePricePaise;

  const translateStatus = (status) => {
    if (status === 'Completed') return t.completed;
    if (status === 'Partially Returned') return t.partiallyReturned;
    return t.fullyReturned;
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-slate-900 flex flex-col md:flex-row overflow-x-hidden">
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Refined Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200/80 bg-white transition-transform duration-200 flex flex-col md:static md:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-violet-600 text-white font-bold shadow-sm shadow-indigo-500/20">
              ₹
            </div>
            <div>
              <span className="font-bold tracking-tight text-slate-900 block leading-none">VyaparDesk</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600">Retail Pro</span>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1.5 p-4 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition focus:outline-none ${
                  active
                    ? 'bg-linear-to-r from-indigo-600 to-indigo-500 text-white shadow-sm shadow-indigo-500/20'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4 space-y-3">
          <div className="rounded-xl bg-linear-to-br from-slate-50 to-slate-100/70 border border-slate-200/60 p-3.5 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 font-bold">
                {user.name?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-slate-800 truncate">{user.name}</p>
                <p className="text-slate-500 truncate text-[11px]">{user.email}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 backdrop-blur px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Store className="h-3.5 w-3.5 text-indigo-600" />
                <span className="font-medium">{user.store_name}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              title="Switch Language"
            >
              <Languages className="h-4 w-4 text-indigo-600" />
              <span>{lang === 'en' ? 'हिंदी' : 'EN'}</span>
            </button>

            <button
              onClick={() => setActiveTab('record')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-500/20 transition hover:from-emerald-700 hover:to-teal-700"
            >
              <Plus className="h-4 w-4" />
              <span>{t.recordSale}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6 pb-24">
          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
              Loading store ledger...
            </div>
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <>
                  {/* Executive Welcome Banner + Filter Bar */}
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 mb-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>{t.syncedDb}</span>
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {t.welcomeBack} • {user.store_name}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{t.welcomeSub}</p>
                    </div>

                    <PeriodFilterBar
                      period={period}
                      setPeriod={setPeriod}
                      customStart={customStart}
                      setCustomStart={setCustomStart}
                      customEnd={customEnd}
                      setCustomEnd={setCustomEnd}
                      t={t}
                    />
                  </div>

                  {/* 4 Refined KPI Cards */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Net Revenue Card */}
                    <div className="relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-linear-to-br from-emerald-50/70 via-white to-white p-5 shadow-xs transition hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                          {t.netRevenue}
                        </span>
                        <span className="rounded-xl bg-emerald-600 p-2 text-white shadow-xs">
                          <IndianRupee className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                        {formatINR(analytics.net_revenue_paise)}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-slate-500">{t.grossMinusReturns}</span>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100/80 px-2 py-0.5 font-semibold text-emerald-800">
                          <ArrowUpRight className="h-3 w-3" />
                          {analytics.retention_pct}%
                        </span>
                      </div>
                    </div>

                    {/* Gross Sales Card */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {t.grossSalesRevenue}
                        </span>
                        <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
                          <TrendingUp className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                        {formatINR(analytics.gross_revenue_paise)}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-slate-500">
                          {analytics.units_sold} {t.totalUnitsSold}
                        </span>
                        <span className="font-semibold text-indigo-600">{analytics.net_units} net</span>
                      </div>
                    </div>

                    {/* Returns Value Card */}
                    <div className="rounded-2xl border border-amber-200/80 bg-linear-to-br from-amber-50/50 via-white to-white p-5 shadow-xs transition hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                          {t.returnsValue}
                        </span>
                        <span className="rounded-xl bg-amber-100 p-2 text-amber-700">
                          <RotateCcw className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-amber-950">
                        {formatINR(analytics.returns_paise)}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-amber-800/80">
                          {analytics.units_returned} {t.unitsReturnedText}
                        </span>
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-800">
                          {analytics.return_rate_pct}% rate
                        </span>
                      </div>
                    </div>

                    {/* Avg Order Value Card */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {t.avgOrderValue}
                        </span>
                        <span className="rounded-xl bg-violet-50 p-2 text-violet-600">
                          <ShoppingBag className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                        {formatINR(analytics.avg_order_paise)}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-slate-500">
                          {analytics.uniqueOrders} {t.acrossOrders}
                        </span>
                        <span className="font-semibold text-violet-600">AOV</span>
                      </div>
                    </div>
                  </div>

                  {/* Middle Analytics Row: Interactive Trend Chart + Top Products Breakdown */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <RevenueTrendChart dailyData={analytics.dailyTrend} t={t} />
                    </div>

                    <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                            <Award className="h-4 w-4" />
                          </span>
                          <div>
                            <h2 className="text-base font-bold text-slate-900">{t.topProducts}</h2>
                            <p className="text-xs text-slate-500">{t.topProductsSub}</p>
                          </div>
                        </div>

                        {analytics.byProduct.length === 0 ? (
                          <div className="my-12 text-center text-xs text-slate-400">{t.noProductData}</div>
                        ) : (
                          <div className="mt-5 space-y-4">
                            {analytics.byProduct.slice(0, 4).map((prod, idx) => (
                              <div key={prod.product_id} className="space-y-1.5">
                                <div className="flex items-center justify-between text-xs">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-bold text-slate-700">
                                      #{idx + 1}
                                    </span>
                                    <span className="font-semibold text-slate-800 truncate">
                                      {prod.product_name}
                                    </span>
                                  </div>
                                  <div className="shrink-0 text-right">
                                    <span className="font-bold text-slate-900">
                                      {formatINR(prod.net_revenue_paise)}
                                    </span>
                                    <span className="ml-1.5 text-[11px] text-slate-400">
                                      ({prod.share_pct}%)
                                    </span>
                                  </div>
                                </div>
                                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                                  <div
                                    style={{ width: `${Math.min(100, Math.max(6, prod.share_pct))}%` }}
                                    className={`h-full rounded-full transition-all duration-500 ${
                                      idx === 0
                                        ? 'bg-linear-to-r from-indigo-600 to-violet-500'
                                        : idx === 1
                                        ? 'bg-emerald-500'
                                        : 'bg-sky-500'
                                    }`}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-6 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                        <span className="text-slate-400">
                          {analytics.byProduct.length} active SKU(s)
                        </span>
                        <button
                          onClick={() => setActiveTab('reports')}
                          className="font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                          {t.reports} →
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Smart Store Summary + Recent Activity */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-1 rounded-2xl border border-indigo-200/80 bg-linear-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-md shadow-indigo-500/15 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-xs">
                          <Sparkles className="h-4 w-4 text-amber-300" />
                          <span>{t.storeSummary}</span>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-indigo-50">
                          {analytics.insightText}
                        </p>
                      </div>
                      <button
                        onClick={() => setAiOpen(true)}
                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-indigo-700 shadow-xs transition hover:bg-indigo-50"
                      >
                        <Bot className="h-4 w-4" />
                        <span>{t.askAiBtn}</span>
                      </button>
                    </div>

                    <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-base font-bold text-slate-900">{t.recentActivity}</h2>
                        <button
                          onClick={() => setActiveTab('ledger')}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                          {t.viewFullLedger}
                        </button>
                      </div>

                      {recentActivities.length === 0 ? (
                        <p className="py-8 text-center text-sm text-slate-500">{t.noSalesYet}</p>
                      ) : (
                        <div className="divide-y divide-slate-100">
                          {recentActivities.map((act) => (
                            <div
                              key={act.id}
                              className="flex items-center justify-between py-3 px-2 rounded-xl hover:bg-slate-50/80 transition gap-4"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                                    act.type === 'sale'
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                                      : 'bg-amber-50 text-amber-700 border border-amber-200/60'
                                  }`}
                                >
                                  {act.type === 'sale' ? '+' : '−'}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-slate-900">
                                    {act.title}
                                  </p>
                                  <p className="truncate text-xs text-slate-500">
                                    {act.subtitle} • {formatDateTime(act.timestamp)}
                                  </p>
                                </div>
                              </div>
                              <span
                                className={`shrink-0 text-sm font-bold ${
                                  act.type === 'sale' ? 'text-emerald-600' : 'text-amber-700'
                                }`}
                              >
                                {act.type === 'sale' ? '+' : '-'}
                                {formatINR(act.amount_paise)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'record' && (
                <div className="max-w-xl mx-auto">
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
                    <h2 className="text-lg font-bold text-slate-900">{t.recordNewSale}</h2>
                    <p className="mt-1 text-sm text-slate-500">{t.recordNewSaleSub}</p>

                    <form onSubmit={handleRecordSale} className="mt-6 space-y-5">
                      <div>
                        <div className="flex items-center justify-between">
                          <label className="block text-sm font-medium text-slate-700">{t.product}</label>
                          <button
                            type="button"
                            onClick={() => {
                              setShowNewProductInput(!showNewProductInput);
                              setNewProductError('');
                            }}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                          >
                            {showNewProductInput ? t.cancel : t.addNewProduct}
                          </button>
                        </div>

                        {showNewProductInput || storeData.products.length === 0 ? (
                          <div className="mt-2 rounded-xl border border-indigo-200 bg-indigo-50/40 p-3 space-y-2">
                            <div className="flex gap-2">
                              <input
                                type="text"
                                placeholder="e.g., USB-C Fast Charger"
                                value={newProductName}
                                onChange={(e) => setNewProductName(e.target.value)}
                                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={handleAddProduct}
                                className="rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                              >
                                {t.save}
                              </button>
                            </div>
                            {newProductError && <p className="text-xs text-red-600">{newProductError}</p>}
                          </div>
                        ) : (
                          <select
                            value={selectedProductId}
                            onChange={(e) => setSelectedProductId(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                          >
                            {storeData.products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                        )}
                        {saleErrors.product && <p className="mt-1 text-xs text-red-600">{saleErrors.product}</p>}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-sm font-medium text-slate-700">{t.quantityUnits}</label>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            value={saleQty}
                            onChange={(e) => setSaleQty(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                          />
                          {saleErrors.qty && <p className="mt-1 text-xs text-red-600">{saleErrors.qty}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700">{t.unitPrice}</label>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={unitPriceRupees}
                            onChange={(e) => setUnitPriceRupees(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                          />
                          <p className="mt-1 text-xs text-slate-500">
                            Integer Paise: <span className="font-mono font-semibold">{livePricePaise}</span>
                          </p>
                          {saleErrors.price && <p className="mt-1 text-xs text-red-600">{saleErrors.price}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700">{t.saleDateTime}</label>
                        <input
                          type="datetime-local"
                          value={soldAt}
                          onChange={(e) => setSoldAt(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                        />
                        {saleErrors.soldAt && <p className="mt-1 text-xs text-red-600">{saleErrors.soldAt}</p>}
                      </div>

                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                          {t.liveLinePreview}
                        </p>
                        <p className="mt-1 text-lg font-bold text-emerald-950">
                          {liveQty} × {formatINR(livePricePaise)} ={' '}
                          <span className="text-emerald-700">{formatINR(liveTotalPaise)}</span>
                        </p>
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-emerald-700 hover:to-teal-700"
                      >
                        {t.confirmRecordSale}
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {activeTab === 'ledger' && (
                <div className="space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm focus:border-indigo-500 focus:outline-none shadow-2xs"
                      />
                    </div>

                    <PeriodFilterBar
                      period={period}
                      setPeriod={setPeriod}
                      customStart={customStart}
                      setCustomStart={setCustomStart}
                      customEnd={customEnd}
                      setCustomEnd={setCustomEnd}
                      t={t}
                    />
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                        <thead className="bg-slate-50/80 text-xs font-semibold uppercase text-slate-500">
                          <tr>
                            <th className="px-4 py-3.5">{t.dateAndId}</th>
                            <th className="px-4 py-3.5">{t.productName}</th>
                            <th className="px-4 py-3.5 text-right">{t.qtySold}</th>
                            <th className="px-4 py-3.5 text-right">{t.qtyReturned}</th>
                            <th className="px-4 py-3.5 text-right">{t.unitPrice}</th>
                            <th className="px-4 py-3.5 text-right">{t.lineTotal}</th>
                            <th className="px-4 py-3.5">{t.status}</th>
                            <th className="px-4 py-3.5 text-right">{t.action}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {filteredLedger.length === 0 ? (
                            <tr>
                              <td colSpan="8" className="px-4 py-12 text-center text-slate-500">
                                {t.noSalesYet}
                              </td>
                            </tr>
                          ) : (
                            filteredLedger.map((row) => (
                              <tr key={row.id} className="hover:bg-slate-50/80 transition">
                                <td className="px-4 py-3.5 whitespace-nowrap">
                                  <div className="font-medium text-slate-900">
                                    {formatDateTime(row.sold_at)}
                                  </div>
                                  <div className="text-xs font-mono text-slate-400">{row.sale_id}</div>
                                </td>
                                <td className="px-4 py-3.5 font-semibold text-slate-900">
                                  {row.product_name}
                                </td>
                                <td className="px-4 py-3.5 text-right font-medium">{row.quantity}</td>
                                <td className="px-4 py-3.5 text-right text-amber-700 font-medium">
                                  {row.returned_qty}
                                </td>
                                <td className="px-4 py-3.5 text-right text-slate-600">
                                  {formatINR(row.price_paise)}
                                </td>
                                <td className="px-4 py-3.5 text-right font-bold text-slate-900">
                                  {formatINR(row.line_total_paise)}
                                </td>
                                <td className="px-4 py-3.5 whitespace-nowrap">
                                  <span
                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                      row.status === 'Completed'
                                        ? 'bg-emerald-50 text-emerald-700'
                                        : row.status === 'Partially Returned'
                                        ? 'bg-amber-50 text-amber-700'
                                        : 'bg-red-50 text-red-700'
                                    }`}
                                  >
                                    {translateStatus(row.status)}
                                  </span>
                                </td>
                                <td className="px-4 py-3.5 text-right whitespace-nowrap">
                                  <button
                                    disabled={row.remaining_qty === 0}
                                    onClick={() => openReturnModal(row)}
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                  >
                                    {t.recordReturn}
                                  </button>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reports' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <PeriodFilterBar
                      period={period}
                      setPeriod={setPeriod}
                      customStart={customStart}
                      setCustomStart={setCustomStart}
                      customEnd={customEnd}
                      setCustomEnd={setCustomEnd}
                      t={t}
                    />

                    <button
                      onClick={handleExportCSV}
                      disabled={analytics.byProduct.length === 0}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50 disabled:opacity-40"
                    >
                      <Download className="h-4 w-4" />
                      <span>{t.exportCsv}</span>
                    </button>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                        <thead className="bg-slate-50/80 text-xs font-semibold uppercase text-slate-500">
                          <tr>
                            <th className="px-4 py-3.5">{t.productName}</th>
                            <th className="px-4 py-3.5 text-right">{t.qtySold}</th>
                            <th className="px-4 py-3.5 text-right">{t.qtyReturned}</th>
                            <th className="px-4 py-3.5 text-right">{t.netUnits}</th>
                            <th className="px-4 py-3.5 text-right">{t.grossSalesRevenue}</th>
                            <th className="px-4 py-3.5 text-right">{t.returnsValue}</th>
                            <th className="px-4 py-3.5 text-right">{t.netRevenue}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {analytics.byProduct.length === 0 ? (
                            <tr>
                              <td colSpan="7" className="px-4 py-12 text-center text-slate-500">
                                {t.noSalesYet}
                              </td>
                            </tr>
                          ) : (
                            analytics.byProduct.map((row) => (
                              <tr key={row.product_id} className="hover:bg-slate-50/80">
                                <td className="px-4 py-3.5 font-semibold text-slate-900">
                                  {row.product_name}
                                </td>
                                <td className="px-4 py-3.5 text-right">{row.units_sold}</td>
                                <td className="px-4 py-3.5 text-right text-amber-700">
                                  {row.units_returned}
                                </td>
                                <td className="px-4 py-3.5 text-right font-semibold">
                                  {row.net_units}
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                  {formatINR(row.gross_revenue_paise)}
                                </td>
                                <td className="px-4 py-3.5 text-right text-amber-700">
                                  {formatINR(row.returns_paise)}
                                </td>
                                <td className="px-4 py-3.5 text-right font-bold text-emerald-700">
                                  {formatINR(row.net_revenue_paise)}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                        {analytics.byProduct.length > 0 && (
                          <tfoot className="border-t-2 border-slate-300 bg-slate-50 font-bold text-slate-900">
                            <tr>
                              <td className="px-4 py-3.5">{t.total}</td>
                              <td className="px-4 py-3.5 text-right">{analytics.units_sold}</td>
                              <td className="px-4 py-3.5 text-right text-amber-800">
                                {analytics.units_returned}
                              </td>
                              <td className="px-4 py-3.5 text-right">{analytics.net_units}</td>
                              <td className="px-4 py-3.5 text-right">
                                {formatINR(analytics.gross_revenue_paise)}
                              </td>
                              <td className="px-4 py-3.5 text-right text-amber-800">
                                {formatINR(analytics.returns_paise)}
                              </td>
                              <td className="px-4 py-3.5 text-right text-emerald-700">
                                {formatINR(analytics.net_revenue_paise)}
                              </td>
                            </tr>
                          </tfoot>
                        )}
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Floating VyaparMitra AI Assistant */}
      <div className="fixed bottom-5 right-5 z-40">
        {aiOpen ? (
          <div className="w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-none">
                    {lang === 'hi' ? 'व्यापारमित्र AI' : 'VyaparMitra AI'}
                  </p>
                  <p className="text-[11px] text-indigo-100 mt-0.5">Powered by Gemini</p>
                </div>
              </div>
              <button
                onClick={() => setAiOpen(false)}
                className="rounded-lg p-1 text-indigo-100 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="h-72 overflow-y-auto p-3.5 space-y-2.5 bg-slate-50 text-sm">
              {aiMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-xs'
                        : 'bg-white border border-slate-200/80 text-slate-800 shadow-2xs rounded-bl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && <div className="text-xs text-slate-400 italic px-1">{t.aiThinking}</div>}
            </div>

            <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-3 py-2">
              {[t.chip1, t.chip2, t.chip3].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleAskAI(null, chip)}
                  className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50/70 px-2.5 py-1 text-[11px] font-medium text-indigo-700 hover:bg-indigo-100"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form onSubmit={handleAskAI} className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5">
              <input
                type="text"
                placeholder={t.aiPlaceholder}
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={aiLoading || !aiInput.trim()}
                className="rounded-xl bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setAiOpen(true)}
            className="flex items-center gap-2 rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-700 hover:to-violet-700"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>{t.askAiBtn}</span>
          </button>
        )}
      </div>

      {/* Record Return Modal */}
      {returnModalLine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">{t.recordItemReturn}</h3>
              <button
                onClick={() => setReturnModalLine(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-slate-900 text-sm">{returnModalLine.product_name}</p>
              <p>
                {t.qtySold}: <span className="font-semibold">{returnModalLine.quantity}</span> •{' '}
                {t.qtyReturned}: <span className="font-semibold">{returnModalLine.returned_qty}</span> • Max:{' '}
                <span className="font-bold text-indigo-600">{returnModalLine.remaining_qty}</span>
              </p>
            </div>

            <form onSubmit={handleConfirmReturn} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.returnQuantity} (Max {returnModalLine.remaining_qty})
                </label>
                <input
                  type="number"
                  min="1"
                  max={returnModalLine.remaining_qty}
                  value={returnQty}
                  onChange={(e) => setReturnQty(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">{t.returnDateTime}</label>
                <input
                  type="datetime-local"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {returnError && (
                <div className="flex items-center gap-2 rounded-xl bg-red-50 p-2.5 text-xs text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{returnError}</span>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReturnModalLine(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
                >
                  {t.confirmReturn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}