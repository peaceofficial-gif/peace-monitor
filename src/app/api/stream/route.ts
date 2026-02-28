import {
  initialPayload,
  type DashboardPayload,
  type MarketData,
} from "@/lib/dashboard/payload";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function jitter(n: number, amount: number) {
  return n + (Math.random() * 2 - 1) * amount;
}

function nextSeries(series: number[], amount: number, min = 0, max = 100) {
  const last = series[series.length - 1] ?? 0;
  const next = clamp(jitter(last, amount), min, max);
  return [...series.slice(1), Number(next.toFixed(0))];
}

function avg(series: number[]) {
  if (series.length === 0) return 0;
  return series.reduce((a, b) => a + b, 0) / series.length;
}

function downsample(values: number[], maxPoints: number) {
  if (values.length <= maxPoints) return values;
  const step = values.length / maxPoints;
  const result: number[] = [];
  for (let i = 0; i < maxPoints; i++) {
    result.push(values[Math.floor(i * step)]!);
  }
  return result;
}

function advance(state: DashboardPayload): DashboardPayload {
  const regions = state.regions.map((r) => {
    const amount = r.status === "critical" ? 5 : r.status === "warning" ? 3 : 2;
    const series = nextSeries(r.series, amount, 0, 60);
    const score = clamp(jitter(r.score, amount * 0.6), 0, 100);
    const deltaPct = clamp(jitter(r.deltaPct, 0.7), -9.9, 9.9);
    return {
      ...r,
      series,
      score: Number(score.toFixed(1)),
      deltaPct: Number(deltaPct.toFixed(1)),
    };
  });

  const threats = state.threats.map((t) => {
    const series = nextSeries(t.series, 3, 0, 100);
    const value = clamp(Math.round(avg(series)), 0, 100);
    return { ...t, series, value };
  });

  const globalIndex = clamp(jitter(state.globalIndex, 0.6), 0, 100);
  const gauge = clamp(jitter(state.gauge, 1.5), 0, 100);

  return {
    ...state,
    now: Date.now(),
    globalIndex: Number(globalIndex.toFixed(1)),
    gauge: Number(gauge.toFixed(0)),
    regions,
    threats,
  };
}

async function fetchMarket(): Promise<MarketData | undefined> {
  const provider = (process.env.MARKET_PROVIDER || "").toLowerCase();
  if (!provider) return undefined;
  if (provider !== "coingecko") throw new Error(`Unsupported MARKET_PROVIDER: ${provider}`);

  const coins = (process.env.MARKET_COINS || "bitcoin,ethereum,solana")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (coins.length === 0) return { updatedAt: Date.now(), items: [] };

  const vs = (process.env.MARKET_VS_CURRENCY || "usd").toLowerCase();
  const maxPoints = Math.max(12, Math.min(64, Number(process.env.MARKET_SERIES_POINTS || 28)));

  const url = new URL("https://api.coingecko.com/api/v3/coins/markets");
  url.searchParams.set("vs_currency", vs);
  url.searchParams.set("ids", coins.join(","));
  url.searchParams.set("sparkline", "true");
  url.searchParams.set("price_change_percentage", "24h");

  const res = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Market API responded with ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as unknown;
  if (!Array.isArray(json)) {
    throw new Error("Market API returned non-array response");
  }

  const items = json
    .map((row) => {
      const r = row as Record<string, unknown>;
      const id = typeof r.id === "string" ? r.id : undefined;
      const symbol = typeof r.symbol === "string" ? r.symbol : undefined;
      const name = typeof r.name === "string" ? r.name : undefined;

      const price = typeof r.current_price === "number" ? r.current_price : undefined;
      const change =
        typeof r.price_change_percentage_24h === "number"
          ? r.price_change_percentage_24h
          : typeof r.price_change_percentage_24h_in_currency === "number"
            ? r.price_change_percentage_24h_in_currency
            : 0;

      const spark = r.sparkline_in_7d as { price?: unknown } | undefined;
      const seriesRaw = Array.isArray(spark?.price)
        ? (spark?.price as unknown[])
            .filter((n): n is number => typeof n === "number" && Number.isFinite(n))
        : [];

      if (!id || !symbol || !name || typeof price !== "number") return undefined;

      const series = downsample(seriesRaw, maxPoints);
      return {
        id,
        symbol: symbol.toUpperCase(),
        name,
        priceUsd: vs === "usd" ? price : price,
        change24hPct: Number(change.toFixed(2)),
        series: series.length ? series : [price],
      };
    })
    .filter(
      (
        item,
      ): item is NonNullable<MarketData["items"][number]> => Boolean(item),
    );

  return { updatedAt: Date.now(), items };
}

function isDashboardPayload(value: unknown): value is DashboardPayload {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.now === "number" &&
    typeof v.doughcon === "number" &&
    typeof v.globalIndex === "number" &&
    typeof v.gauge === "number" &&
    Array.isArray(v.regions) &&
    Array.isArray(v.threats) &&
    Array.isArray(v.intelLeft) &&
    Array.isArray(v.intelRight) &&
    Array.isArray(v.history)
  );
}

async function fetchFromApi(): Promise<DashboardPayload> {
  const url = process.env.DASHBOARD_API_URL;
  if (!url) throw new Error("DASHBOARD_API_URL is not set");

  const headers = new Headers();
  headers.set("Accept", "application/json");

  const token = process.env.DASHBOARD_API_TOKEN;
  if (token) {
    const headerName = process.env.DASHBOARD_API_AUTH_HEADER || "Authorization";
    const scheme = process.env.DASHBOARD_API_AUTH_SCHEME || "Bearer";
    headers.set(headerName, scheme ? `${scheme} ${token}` : token);
  }

  const res = await fetch(url, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`API responded with ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as unknown;
  if (!isDashboardPayload(json)) {
    throw new Error("API payload does not match DashboardPayload shape");
  }

  return json;
}

export async function GET() {
  const encoder = new TextEncoder();
  let state: DashboardPayload = structuredClone(initialPayload);
  let interval: ReturnType<typeof setInterval> | undefined;
  let inFlight = false;

  const useApi = Boolean(process.env.DASHBOARD_API_URL);
  const pollMs = Math.max(500, Number(process.env.DASHBOARD_POLL_MS || 2000));
  const marketEnabled = (process.env.MARKET_ENABLED || "1") !== "0";

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const send = async () => {
        if (inFlight) return;
        inFlight = true;

        try {
          const [base, market] = await Promise.all([
            useApi ? fetchFromApi() : Promise.resolve(advance(state)),
            marketEnabled ? fetchMarket().catch(() => undefined) : Promise.resolve(undefined),
          ]);

          state = market ? { ...base, market } : base;

          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(state)}\n\n`),
          );
        } catch (err) {
          const message = err instanceof Error ? err.message : "Unknown error";
          // Keep the stream alive even if the upstream API fails.
          state = advance(state);
          controller.enqueue(
            encoder.encode(
              `event: telemetry_error\ndata: ${JSON.stringify({ message })}\n\n`,
            ),
          );
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(state)}\n\n`));
        } finally {
          inFlight = false;
        }
      };

      controller.enqueue(encoder.encode("retry: 2000\n\n"));
      void send();
      interval = setInterval(() => void send(), pollMs);
    },
    cancel() {
      if (interval) clearInterval(interval);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
