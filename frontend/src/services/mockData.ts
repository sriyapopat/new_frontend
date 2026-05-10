// Mock dataset for the Fraud Intelligence Dashboard.
// Designed so that totals across charts feel internally consistent.

export type RiskLevel = "high" | "medium" | "low";
export type TxStatus = "blocked" | "flagged" | "approved" | "review";

export interface Transaction {
  id: string;
  timestamp: string; // ISO
  amount: number;
  currency: "USD" | "EUR" | "GBP";
  customer: string;
  customerEmail: string;
  vendor: string;
  category: string;
  country: string;
  countryCode: string;
  paymentMethod: "card" | "bank" | "wallet" | "crypto";
  riskScore: number; // 0-100
  risk: RiskLevel;
  status: TxStatus;
  device: string;
  ip: string;
  reasons: string[];
}

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: RiskLevel;
  source: string;
  timestamp: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  riskScore: number;
  trend: number; // percentage change
  volume: number;
  flagged: number;
}

export interface KpiPoint {
  label: string;
  value: number;
  change: number; // % vs previous period
  spark: number[];
  unit?: "currency" | "count" | "percent";
}

export interface FraudTrendPoint {
  date: string;
  fraud: number;
  blocked: number;
  attempted: number;
}

export interface CategoryRisk {
  name: string;
  value: number;
  color: string;
}

export interface VendorBarPoint {
  vendor: string;
  high: number;
  medium: number;
  low: number;
}

export interface HeatmapCell {
  hour: number; // 0-23
  day: string; // Mon..Sun
  value: number; // 0-100
}

// ---------- KPIs ----------
export const KPI_DATA: KpiPoint[] = [
  {
    label: "Total Transactions",
    value: 1284230,
    change: 12.4,
    spark: [42, 48, 50, 47, 55, 60, 58, 65, 70, 72, 78, 82],
    unit: "count",
  },
  {
    label: "Fraud Prevented",
    value: 8472190,
    change: 28.1,
    spark: [12, 18, 22, 24, 30, 38, 44, 50, 58, 64, 70, 78],
    unit: "currency",
  },
  {
    label: "High-Risk Alerts",
    value: 342,
    change: -6.2,
    spark: [80, 76, 70, 65, 62, 58, 55, 52, 50, 48, 46, 44],
    unit: "count",
  },
  {
    label: "Detection Rate",
    value: 98.7,
    change: 1.3,
    spark: [95, 96, 96, 97, 97, 97, 98, 98, 98, 98, 98, 99],
    unit: "percent",
  },
];

// ---------- Fraud trend (line / stacked area) ----------
const TREND_DAYS = 30;
const todayMs = Date.now();
export const FRAUD_TREND: FraudTrendPoint[] = Array.from({ length: TREND_DAYS }).map((_, i) => {
  const d = new Date(todayMs - (TREND_DAYS - 1 - i) * 86400000);
  const seed = (i * 37 + 11) % 100;
  const fraud = 40 + Math.round(Math.sin(i / 3) * 18 + seed * 0.3);
  const blocked = Math.round(fraud * (0.78 + ((i % 5) * 0.02)));
  const attempted = fraud + Math.round(20 + (seed % 25));
  return {
    date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    fraud,
    blocked,
    attempted,
  };
});

// ---------- Donut: risk categories ----------
export const RISK_CATEGORIES: CategoryRisk[] = [
  { name: "Card Testing", value: 32, color: "#f43f5e" },
  { name: "Account Takeover", value: 24, color: "#f59e0b" },
  { name: "Synthetic Identity", value: 18, color: "#06b6d4" },
  { name: "Refund Abuse", value: 14, color: "#a78bfa" },
  { name: "Chargeback", value: 12, color: "#10b981" },
];

// ---------- Vendor risk bar ----------
export const VENDOR_BAR: VendorBarPoint[] = [
  { vendor: "Stripe", high: 12, medium: 38, low: 210 },
  { vendor: "PayPal", high: 22, medium: 56, low: 184 },
  { vendor: "Adyen", high: 8, medium: 30, low: 168 },
  { vendor: "Square", high: 18, medium: 48, low: 142 },
  { vendor: "Klarna", high: 28, medium: 64, low: 120 },
  { vendor: "Wise", high: 6, medium: 22, low: 96 },
];

// ---------- Heatmap ----------
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const HEATMAP: HeatmapCell[] = DAYS.flatMap((day, di) =>
  Array.from({ length: 24 }).map((_, h) => {
    // Higher risk: weekday business hours + late night Friday/Saturday
    const businessBoost = h >= 9 && h <= 18 ? 25 : 0;
    const nightBoost = (di === 4 || di === 5) && (h >= 22 || h <= 3) ? 35 : 0;
    const noise = (Math.sin(di * 1.3 + h * 0.7) + 1) * 12;
    const v = Math.min(100, Math.round(15 + businessBoost + nightBoost + noise));
    return { hour: h, day, value: v };
  })
);

// ---------- Alerts ----------
export const ALERTS: AlertItem[] = [
  {
    id: "alt_8821",
    title: "Velocity anomaly detected",
    description: "User ax_3781 attempted 14 charges across 6 cards in 90s.",
    severity: "high",
    source: "Velocity Engine",
    timestamp: new Date(todayMs - 1000 * 60 * 2).toISOString(),
  },
  {
    id: "alt_8820",
    title: "Geo-mismatch on settlement",
    description: "Card issued in DE used from device in BR within 11min.",
    severity: "high",
    source: "Geo Risk Module",
    timestamp: new Date(todayMs - 1000 * 60 * 7).toISOString(),
  },
  {
    id: "alt_8819",
    title: "Synthetic identity match",
    description: "Profile fingerprint overlaps 3 prior chargebacks.",
    severity: "medium",
    source: "Identity Graph",
    timestamp: new Date(todayMs - 1000 * 60 * 14).toISOString(),
  },
  {
    id: "alt_8818",
    title: "Refund abuse pattern",
    description: "Vendor Klarna shows 18% MoM rise in refund-then-chargeback.",
    severity: "medium",
    source: "Behavior ML",
    timestamp: new Date(todayMs - 1000 * 60 * 31).toISOString(),
  },
  {
    id: "alt_8817",
    title: "BIN attack signal",
    description: "200+ small auths across BIN 414720 in 4 minutes.",
    severity: "high",
    source: "BIN Watchdog",
    timestamp: new Date(todayMs - 1000 * 60 * 44).toISOString(),
  },
  {
    id: "alt_8816",
    title: "Device reputation downgrade",
    description: "Device dv_77af linked to 2 disputed transactions.",
    severity: "low",
    source: "Device Trust",
    timestamp: new Date(todayMs - 1000 * 60 * 58).toISOString(),
  },
  {
    id: "alt_8815",
    title: "IP allowlist violation",
    description: "Privileged action from non-trusted ASN in PH.",
    severity: "medium",
    source: "Network Policy",
    timestamp: new Date(todayMs - 1000 * 60 * 71).toISOString(),
  },
];

// ---------- Vendor ranking widget ----------
export const VENDORS: Vendor[] = [
  { id: "v_01", name: "Klarna",  category: "BNPL",     riskScore: 78, trend:  4.2, volume: 12842, flagged: 312 },
  { id: "v_02", name: "PayPal",  category: "Wallet",   riskScore: 64, trend: -1.8, volume: 28411, flagged: 184 },
  { id: "v_03", name: "Square",  category: "POS",      riskScore: 58, trend:  2.1, volume: 18230, flagged: 142 },
  { id: "v_04", name: "Stripe",  category: "PSP",      riskScore: 41, trend: -0.7, volume: 64880, flagged:  98 },
  { id: "v_05", name: "Adyen",   category: "PSP",      riskScore: 38, trend:  0.4, volume: 41220, flagged:  77 },
  { id: "v_06", name: "Wise",    category: "Transfer", riskScore: 26, trend: -2.1, volume: 17440, flagged:  31 },
];

// ---------- Transactions (60 records) ----------
const VENDOR_NAMES = ["Stripe", "PayPal", "Adyen", "Square", "Klarna", "Wise", "Revolut", "Apple Pay"];
const CATEGORIES = ["Subscription", "E-commerce", "Travel", "Crypto", "Gaming", "Marketplace", "Wire Transfer"];
const COUNTRIES: Array<[string, string]> = [
  ["US", "United States"],
  ["GB", "United Kingdom"],
  ["DE", "Germany"],
  ["BR", "Brazil"],
  ["IN", "India"],
  ["NG", "Nigeria"],
  ["JP", "Japan"],
  ["FR", "France"],
  ["RU", "Russia"],
  ["AE", "U.A.E."],
];
const CUSTOMER_FIRST = ["Mira", "Jonas", "Akira", "Lea", "Owen", "Priya", "Theo", "Sage", "Rumi", "Kai", "Ezra", "Nadia"];
const CUSTOMER_LAST = ["Kapoor", "Reyes", "Tanaka", "Schmidt", "Okafor", "Silva", "Park", "Novak", "Larsen", "Ivanov"];
const PAYMENT_METHODS: Transaction["paymentMethod"][] = ["card", "bank", "wallet", "crypto"];
const REASON_BANK: string[] = [
  "Velocity > 8 in 60s",
  "Mismatched billing geo",
  "New device",
  "BIN under attack",
  "ATO indicators",
  "Card-not-present anomaly",
  "Listed sanctions hit",
  "Behavior drift",
  "Tor exit node",
  "Synthetic identity match",
];

const rand = (i: number, mod: number) => ((i * 9301 + 49297) % 233280) % mod;

export const TRANSACTIONS: Transaction[] = Array.from({ length: 60 }).map((_, i) => {
  const seed = i + 1;
  const country = COUNTRIES[seed % COUNTRIES.length];
  const vendor = VENDOR_NAMES[seed % VENDOR_NAMES.length];
  const category = CATEGORIES[seed % CATEGORIES.length];
  const first = CUSTOMER_FIRST[(seed * 3) % CUSTOMER_FIRST.length];
  const last = CUSTOMER_LAST[(seed * 7) % CUSTOMER_LAST.length];
  const customer = `${first} ${last}`;
  const email = `${first.toLowerCase()}.${last.toLowerCase()}@${
    ["fastmail.io", "proton.me", "hexa.com", "neon.work"][seed % 4]
  }`;
  const amount = Math.round(40 + rand(seed, 9000) + (seed % 7) * 35);
  const currency: Transaction["currency"] = (["USD", "EUR", "GBP"] as const)[seed % 3];
  const score = (rand(seed * 13, 100) + (vendor === "Klarna" ? 18 : 0)) % 100;
  const risk: RiskLevel = score >= 75 ? "high" : score >= 45 ? "medium" : "low";
  const status: TxStatus =
    risk === "high" ? (seed % 3 === 0 ? "blocked" : "flagged") : risk === "medium" ? (seed % 2 === 0 ? "review" : "flagged") : "approved";
  const ts = new Date(todayMs - i * 1000 * 60 * (7 + (seed % 9))).toISOString();
  const reasons = [
    REASON_BANK[seed % REASON_BANK.length],
    REASON_BANK[(seed * 3) % REASON_BANK.length],
    ...(risk === "high" ? [REASON_BANK[(seed * 5) % REASON_BANK.length]] : []),
  ];
  return {
    id: `tx_${(100000 + seed).toString(16).toUpperCase()}`,
    timestamp: ts,
    amount,
    currency,
    customer,
    customerEmail: email,
    vendor,
    category,
    country: country[1],
    countryCode: country[0],
    paymentMethod: PAYMENT_METHODS[seed % PAYMENT_METHODS.length],
    riskScore: score,
    risk,
    status,
    device: `dv_${(seed * 911).toString(16).slice(0, 6)}`,
    ip: `${10 + (seed % 240)}.${(seed * 7) % 240}.${(seed * 13) % 240}.${(seed * 17) % 240}`,
    reasons,
  };
});
