// ─── Design Tokens ────────────────────────────────────────────────────────────
export const C = {
  bg:       "#0A0B0E",
  surface:  "#111318",
  card:     "#161A22",
  border:   "#1E2330",
  accent:   "#00D4A8",
  accentDim:"#00D4A820",
  gold:     "#F5C542",
  red:      "#FF4D6A",
  redDim:   "#FF4D6A20",
  text:     "#E8EAF0",
  muted:    "#5A6070",
  blue:     "#4F8EF7",
} as const;

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV = [
  { id:"dashboard",  label:"Dashboard",     icon:"▦" },
  { id:"journal",    label:"Trade Journal", icon:"✎" },
  { id:"analytics",  label:"Analytics",     icon:"◎" },
  { id:"ftmo",       label:"FTMO Tracker",  icon:"⬡" },
  { id:"psychology", label:"Psychology",    icon:"◈" },
  { id:"ai",         label:"AI Coach",      icon:"✦" },
  { id:"bootcamp",   label:"Bootcamp",      icon:"⚑" },
  { id:"calendar",   label:"Calendar",      icon:"⊞" },
  { id:"goals",      label:"Goals",         icon:"◉" },
  { id:"settings",   label:"Settings",      icon:"⚙" },
] as const;

export type PageId = typeof NAV[number]["id"];

// ─── Types ────────────────────────────────────────────────────────────────────
export interface Trade {
  id: number;
  pair: string;
  dir: "BUY" | "SELL";
  entry: number;
  sl: number;
  tp: number;
  rr: string;
  pnl: number;
  result: "WIN" | "LOSS";
  date: string;
  session: string;
  strategy: string;
  emotion: string;
}

export interface EquityPoint {
  date: string;
  pnl: number;
  cum: number;
}

// ─── Mock Trades ──────────────────────────────────────────────────────────────
export const mockTrades: Trade[] = [
  { id:1, pair:"XAUUSD", dir:"BUY",  entry:2312.5, sl:2298,   tp:2341,   rr:"2.0", pnl:280,  result:"WIN",  date:"Jul 21", session:"London",  strategy:"ICT BOS",      emotion:"Confident" },
  { id:2, pair:"EURUSD", dir:"SELL", entry:1.0854, sl:1.0874, tp:1.0814, rr:"2.0", pnl:180,  result:"WIN",  date:"Jul 18", session:"NY",      strategy:"S&R Flip",     emotion:"Neutral"   },
  { id:3, pair:"GBPUSD", dir:"BUY",  entry:1.2701, sl:1.2680, tp:1.2743, rr:"2.0", pnl:-90,  result:"LOSS", date:"Jul 17", session:"London",  strategy:"FVG",           emotion:"Anxious"   },
  { id:4, pair:"USDJPY", dir:"SELL", entry:157.34, sl:157.80, tp:156.42, rr:"2.0", pnl:220,  result:"WIN",  date:"Jul 16", session:"Asia",    strategy:"OB Rejection",  emotion:"Calm"      },
  { id:5, pair:"XAUUSD", dir:"SELL", entry:2298.0, sl:2310,   tp:2274,   rr:"2.0", pnl:310,  result:"WIN",  date:"Jul 15", session:"London",  strategy:"ICT BOS",      emotion:"Focused"   },
  { id:6, pair:"GBPJPY", dir:"BUY",  entry:198.42, sl:197.90, tp:199.46, rr:"2.0", pnl:150,  result:"WIN",  date:"Jul 14", session:"Overlap", strategy:"S&R Flip",     emotion:"Calm"      },
  { id:7, pair:"EURUSD", dir:"BUY",  entry:1.0802, sl:1.0782, tp:1.0842, rr:"2.0", pnl:-60,  result:"LOSS", date:"Jul 11", session:"London",  strategy:"FVG",           emotion:"Anxious"   },
  { id:8, pair:"XAUUSD", dir:"BUY",  entry:2289.0, sl:2275,   tp:2317,   rr:"2.0", pnl:420,  result:"WIN",  date:"Jul 10", session:"London",  strategy:"ICT BOS",      emotion:"Focused"   },
];

// ─── Equity Data ──────────────────────────────────────────────────────────────
export const equityData: EquityPoint[] = [
  { date:"Jul 1",  pnl:120,  cum:120  }, { date:"Jul 2",  pnl:200,  cum:320  },
  { date:"Jul 3",  pnl:-80,  cum:240  }, { date:"Jul 4",  pnl:340,  cum:580  },
  { date:"Jul 7",  pnl:150,  cum:730  }, { date:"Jul 8",  pnl:-60,  cum:670  },
  { date:"Jul 9",  pnl:280,  cum:950  }, { date:"Jul 10", pnl:420,  cum:1370 },
  { date:"Jul 11", pnl:180,  cum:1550 }, { date:"Jul 14", pnl:-40,  cum:1510 },
  { date:"Jul 15", pnl:390,  cum:1900 }, { date:"Jul 16", pnl:220,  cum:2120 },
  { date:"Jul 17", pnl:-90,  cum:2030 }, { date:"Jul 18", pnl:310,  cum:2340 },
  { date:"Jul 21", pnl:126,  cum:2466 },
];

// ─── Calendar Data ────────────────────────────────────────────────────────────
export const calendarDays = [
  120,200,-80,340,0,150,-60,280,420,180,
  -40,390,220,-90,310,0,260,180,-120,400,
  150,80,230,-50,310,0,180,290,0,126,0,
].map((pnl, i) => ({ day: i + 1, pnl }));

// ─── Leaderboard ──────────────────────────────────────────────────────────────
export const leaderboard = [
  { rank:1, name:"Biniam T.", score:91, pnl:4820, win:"79%", flag:"🇪🇷" },
  { rank:2, name:"Alex M.",   score:87, pnl:3210, win:"74%", flag:"🇺🇬" },
  { rank:3, name:"Sara K.",   score:84, pnl:2960, win:"71%", flag:"🇰🇪" },
  { rank:4, name:"David O.",  score:79, pnl:2100, win:"68%", flag:"🇳🇬" },
  { rank:5, name:"Lena P.",   score:76, pnl:1870, win:"65%", flag:"🇿🇦" },
];

// ─── Trade form options ───────────────────────────────────────────────────────
export const PAIRS      = ["XAUUSD","EURUSD","GBPUSD","USDJPY","BTCUSD","GBPJPY","AUDUSD"];
export const SESSIONS   = ["London","New York","Asia","London/NY Overlap"];
export const EMOTIONS   = ["Confident","Calm","Neutral","Anxious","Fearful","Greedy","Focused"];
export const STRATEGIES = ["ICT BOS","S&R Flip","FVG","OB Rejection","Trendline","Break & Retest"];
