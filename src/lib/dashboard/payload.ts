export type RegionStatus = "stable" | "warning" | "critical";

export type RegionCard = {
  id: string;
  label: string;
  code: string;
  status: RegionStatus;
  score: number;
  deltaPct: number;
  series: number[];
};

export type ThreatCard = {
  id: string;
  label: string;
  value: number;
  series: number[];
};

export type IntelligenceSeverity = "low" | "medium" | "high";

export type IntelligenceItem = {
  id: string;
  title: string;
  source: string;
  severity: IntelligenceSeverity;
  time: string;
  body: string;
};

export type TimelineItem = {
  id: string;
  period: string;
  title: string;
  bullets: string[];
  accent: "red" | "amber" | "green" | "blue" | "purple" | "zinc";
};

export type MarketItem = {
  id: string;
  symbol: string;
  name: string;
  priceUsd: number;
  change24hPct: number;
  series: number[];
};

export type MarketData = {
  updatedAt: number;
  items: MarketItem[];
};

export type DashboardPayload = {
  now: number;
  doughcon: number;
  globalIndex: number;
  gauge: number;
  market?: MarketData;
  regions: RegionCard[];
  threats: ThreatCard[];
  intelLeft: IntelligenceItem[];
  intelRight: IntelligenceItem[];
  history: TimelineItem[];
};

export const initialPayload: DashboardPayload = {
  now: 0,
  doughcon: 4,
  globalIndex: 73.2,
  gauge: 100,
  market: {
    updatedAt: 0,
    items: [
      {
        id: "bitcoin",
        symbol: "BTC",
        name: "Bitcoin",
        priceUsd: 68250,
        change24hPct: 1.8,
        series: [
          67020, 67140, 66980, 67210, 67390, 67540, 67420, 67610, 67830, 67910,
          68040, 68120, 68010, 68180, 68310, 68420, 68390, 68480, 68510, 68420,
          68590, 68620, 68510, 68250,
        ],
      },
      {
        id: "ethereum",
        symbol: "ETH",
        name: "Ethereum",
        priceUsd: 3560,
        change24hPct: -0.7,
        series: [
          3602, 3596, 3588, 3599, 3608, 3610, 3601, 3598, 3589, 3580, 3572,
          3568, 3571, 3576, 3582, 3579, 3573, 3569, 3565, 3561, 3558, 3556,
          3559, 3560,
        ],
      },
      {
        id: "solana",
        symbol: "SOL",
        name: "Solana",
        priceUsd: 148,
        change24hPct: 3.1,
        series: [
          142, 143, 141, 142, 144, 145, 146, 145, 147, 146, 147, 148, 149, 148,
          147, 148, 150, 151, 149, 148, 149, 148, 147, 148,
        ],
      },
    ],
  },
  regions: [
    {
      id: "doner",
      label: "Doner-1 Peace",
      code: "DN-1",
      status: "warning",
      score: 68.1,
      deltaPct: 1.2,
      series: [14, 18, 17, 19, 22, 21, 24, 23, 22, 25, 26, 27],
    },
    {
      id: "extreme",
      label: "Extreme Peace",
      code: "EX-9",
      status: "stable",
      score: 54.7,
      deltaPct: -0.6,
      series: [9, 10, 12, 11, 13, 14, 12, 12, 13, 14, 13, 12],
    },
    {
      id: "midnight",
      label: "Midnight Peace Palace",
      code: "MN-0",
      status: "critical",
      score: 88.9,
      deltaPct: 3.8,
      series: [22, 25, 27, 26, 29, 31, 34, 36, 35, 38, 40, 42],
    },
    {
      id: "thin",
      label: "Thin-XL Peace",
      code: "TX-2",
      status: "stable",
      score: 49.2,
      deltaPct: 0.3,
      series: [7, 8, 8, 9, 10, 9, 9, 10, 9, 10, 11, 10],
    },
    {
      id: "pepperoni",
      label: "Pepperoni Peace",
      code: "PP-5",
      status: "warning",
      score: 71.4,
      deltaPct: -2.1,
      series: [18, 20, 23, 21, 22, 20, 19, 18, 21, 23, 22, 21],
    },
    {
      id: "johns",
      label: "Papa Johns Peace",
      code: "PJ-3",
      status: "stable",
      score: 57.8,
      deltaPct: 0.8,
      series: [10, 11, 12, 12, 13, 13, 14, 13, 13, 14, 15, 15],
    },
  ],
  threats: [
    {
      id: "polyphase",
      label: "PolyPhase",
      value: 62,
      series: [30, 31, 30, 33, 35, 34, 37, 39, 38, 41, 40, 42],
    },
    {
      id: "bilateral",
      label: "Bilateral",
      value: 48,
      series: [18, 19, 20, 19, 21, 22, 23, 22, 24, 25, 24, 26],
    },
    {
      id: "triad",
      label: "Triad",
      value: 35,
      series: [12, 13, 12, 12, 14, 15, 14, 15, 16, 15, 16, 17],
    },
    {
      id: "mesh",
      label: "Mesh",
      value: 71,
      series: [28, 29, 30, 32, 34, 33, 36, 38, 40, 41, 43, 44],
    },
  ],
  intelLeft: [
    {
      id: "i1",
      title: "Spike in cross-border chatter",
      source: "OpenSignals",
      severity: "medium",
      time: "2m ago",
      body: "Short-lived surge observed across three corridors; sentiment remains mixed.",
    },
    {
      id: "i2",
      title: "New narrative cluster emerging",
      source: "PolyGlobe",
      severity: "high",
      time: "9m ago",
      body: "Coordinated amplification detected; attribution pending further verification.",
    },
    {
      id: "i3",
      title: "Baseline returns on coastal nodes",
      source: "Bayside",
      severity: "low",
      time: "18m ago",
      body: "Throughput normalizing after minor disruption earlier today.",
    },
  ],
  intelRight: [
    {
      id: "i4",
      title: "Mentions heatmap shifts",
      source: "MentionHub",
      severity: "medium",
      time: "4m ago",
      body: "Topic redistribution suggests migration from general to niche channels.",
    },
    {
      id: "i5",
      title: "Anomaly in long-tail keywords",
      source: "DeepIndex",
      severity: "low",
      time: "21m ago",
      body: "Long-tail spike aligns with prior seasonal patterns; monitoring continues.",
    },
    {
      id: "i6",
      title: "Coordinated posting window",
      source: "SignalWatch",
      severity: "high",
      time: "33m ago",
      body: "Synchronized bursts across time zones indicate scheduling behavior.",
    },
  ],
  history: [
    {
      id: "h1",
      period: "1970s–1980s",
      title: "Soviet ‘Pizzinny’ Doctrine",
      bullets: [
        "Early signal monitoring via open indicators",
        "First-generation correlation rules",
        "Manual analyst verification loops",
      ],
      accent: "red",
    },
    {
      id: "h2",
      period: "1981–1989",
      title: "Pattern Validation Phase",
      bullets: [
        "Broader sampling across regions",
        "False-positive reduction experiments",
        "More consistent alert thresholds",
      ],
      accent: "amber",
    },
    {
      id: "h3",
      period: "Aug 1990 – Jan 1991",
      title: "Gulf War Documentation",
      bullets: [
        "Faster incident logging",
        "Shared dashboards for teams",
        "Improved time-series tracking",
      ],
      accent: "green",
    },
    {
      id: "h4",
      period: "2023–2024",
      title: "Digital Renaissance",
      bullets: [
        "Modern UI overlays and streaming data",
        "Operator-friendly triage workflows",
        "Integration-first architecture",
      ],
      accent: "purple",
    },
    {
      id: "h5",
      period: "June 2025",
      title: "Official Response",
      bullets: [
        "Public clarification and mitigation efforts",
        "Tighter operational review processes",
        "Expanded monitoring coverage",
      ],
      accent: "blue",
    },
  ],
};
