"use client";

import { Gauge } from "@/components/Gauge";
import { Chip, StatusBadge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import {
  type DashboardPayload,
  initialPayload,
} from "@/lib/dashboard/payload";
import { cn } from "@/lib/utils";
import { useSse } from "@/lib/useSse";
import dynamic from "next/dynamic";

const BarSpark = dynamic(
  () => import("@/components/charts/BarSpark").then((m) => m.BarSpark),
  { ssr: false, loading: () => <div className="h-20 w-full" /> },
);

const LineSpark = dynamic(
  () => import("@/components/charts/LineSpark").then((m) => m.LineSpark),
  { ssr: false, loading: () => <div className="h-16 w-full" /> },
);

function fmtPct(n: number) {
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)}%`;
}

function fmtUsd(n: number) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n >= 1000 ? 0 : n >= 10 ? 2 : 4,
  }).format(n);
}

function fmtTime(ts: number) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "Asia/Jakarta",
  }).format(new Date(ts));
}

function severityPill(sev: "low" | "medium" | "high") {
  if (sev === "high") return "bg-rose-500/15 text-rose-200 ring-rose-500/25";
  if (sev === "medium") return "bg-amber-500/15 text-amber-200 ring-amber-500/25";
  return "bg-emerald-500/15 text-emerald-200 ring-emerald-500/25";
}

function accentBorder(accent: DashboardPayload["history"][number]["accent"]) {
  switch (accent) {
    case "red":
      return "border-rose-500/35";
    case "amber":
      return "border-amber-500/35";
    case "green":
      return "border-emerald-500/35";
    case "blue":
      return "border-sky-500/35";
    case "purple":
      return "border-purple-500/35";
    default:
      return "border-white/10";
  }
}

export function Dashboard() {
  const { data, connected, error } = useSse<DashboardPayload>(
    "/api/stream",
    initialPayload,
  );

  return (
    <div className="min-h-screen bg-[#05060b] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 opacity-70 [background:radial-gradient(circle_at_12%_20%,rgba(59,130,246,0.18),transparent_38%),radial-gradient(circle_at_70%_10%,rgba(249,115,22,0.14),transparent_35%),radial-gradient(circle_at_20%_95%,rgba(34,197,94,0.12),transparent_45%),radial-gradient(circle_at_95%_85%,rgba(244,63,94,0.10),transparent_40%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.25] [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]" />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05060b]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-sky-500/25 to-rose-500/20 ring-1 ring-white/10" />
            <div>
              <div className="text-xs font-semibold tracking-[0.22em] text-zinc-300">
                PENTAGON PEACE INDEX
              </div>
              <div className="text-[11px] text-zinc-500">
                {data.now ? fmtTime(data.now) : "—"} •{" "}
                <span className="inline-flex items-center gap-1">
                  <span
                    className={cn(
                      "inline-block h-2 w-2 rounded-full",
                      connected ? "bg-emerald-400" : "bg-rose-400",
                    )}
                  />
                  {connected ? "realtime" : "offline"}
                  {error ? ` (${error})` : ""}
                </span>
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Chip>OPS</Chip>
            <Chip>INTEL</Chip>
            <Chip>HISTORY</Chip>
            <Chip className="bg-sky-500/15 text-sky-200 ring-sky-500/25">
              STATUS
            </Chip>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6">
        <div className="grid gap-4 lg:grid-cols-12">
          <Panel className="lg:col-span-7">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Doughcon
                </div>
                <div className="mt-1 flex items-end gap-3">
                  <div className="text-5xl font-black tracking-tight text-sky-200">
                    {data.doughcon}
                  </div>
                  <div className="pb-1 text-xs text-zinc-400">
                    Current posture
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Chip>Global Index: {data.globalIndex.toFixed(1)}</Chip>
                <Chip>Alert: {data.gauge >= 90 ? "HIGH" : "MED"}</Chip>
                <Chip>Nodes: {data.regions.length}</Chip>
              </div>
            </div>
            <div className="border-t border-white/10 px-5 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="font-semibold text-zinc-200">
                  Notes:
                </span>
                <span>Demo stream updates every ~2s.</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span>Swap `/api/stream` with real telemetry later.</span>
              </div>
            </div>
          </Panel>

          <Panel className="lg:col-span-5">
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    Status
                  </div>
                  <div className="mt-1 text-2xl font-bold tracking-tight">
                    It Happened
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-zinc-400">Realtime health</div>
                  <div className="text-sm font-semibold text-zinc-200">
                    {connected ? "Nominal" : "Degraded"}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <div className="text-[11px] uppercase tracking-widest text-zinc-500">
                    Incident
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-200">
                    1 active
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    Auto-triage enabled
                  </div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <div className="text-[11px] uppercase tracking-widest text-zinc-500">
                    Change
                  </div>
                  <div className="mt-1 text-sm font-semibold text-rose-200">
                    -100%
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    vs. baseline
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    Threat Monitor
                  </div>
                  <Chip className="bg-rose-500/10 text-rose-200 ring-rose-500/20">
                    LIVE
                  </Chip>
                </div>
                <div className="mt-2 h-[170px]">
                  <Gauge value={data.gauge} className="h-full" />
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <section className="mt-6">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Regional Overview
              </div>
              <h2 className="mt-1 text-lg font-bold tracking-tight">
                Stations & Slices
              </h2>
            </div>
            <div className="text-xs text-zinc-500">
              Auto-refreshing cards
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.regions.map((r) => (
              <Panel key={r.id} className="">
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-zinc-100">
                        {r.label}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                        <span>{r.code}</span>
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        <span>Score</span>
                        <span className="font-semibold text-zinc-200">
                          {r.score.toFixed(1)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <StatusBadge status={r.status} />
                      <div
                        className={cn(
                          "text-xs font-semibold",
                          r.deltaPct >= 0 ? "text-emerald-200" : "text-rose-200",
                        )}
                      >
                        {fmtPct(r.deltaPct)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <BarSpark
                      values={r.series}
                      color={
                        r.status === "critical"
                          ? "#ef4444"
                          : r.status === "warning"
                            ? "#f59e0b"
                            : "#3b82f6"
                      }
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                    <span>Rolling window</span>
                    <span className="text-zinc-300">updated</span>
                  </div>
                </div>
              </Panel>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Polyphase • Bilateral Threat Monitor
              </div>
              <h2 className="mt-1 text-lg font-bold tracking-tight">
                Signals
              </h2>
            </div>
            <Chip className="bg-white/5 text-zinc-200">SSE</Chip>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {data.threats.map((t, idx) => (
              <Panel
                key={t.id}
                className={cn(
                  "border-rose-500/25",
                  idx % 2 === 1 && "border-sky-500/20",
                )}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                        {t.label}
                      </div>
                      <div className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-100">
                        {t.value}
                      </div>
                    </div>
                    <Chip
                      className={cn(
                        "text-zinc-200",
                        t.value >= 65 && "bg-rose-500/12 text-rose-200 ring-rose-500/20",
                      )}
                    >
                      {t.value >= 65 ? "Elevated" : "Normal"}
                    </Chip>
                  </div>

                  <div className="mt-2">
                    <LineSpark
                      values={t.series}
                      color={t.value >= 65 ? "#f43f5e" : "#22c55e"}
                    />
                  </div>
                </div>
              </Panel>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Market Data
              </div>
              <h2 className="mt-1 text-lg font-bold tracking-tight">Prices</h2>
            </div>
            <div className="text-xs text-zinc-500">
              {data.market?.updatedAt
                ? `updated ${fmtTime(data.market.updatedAt)}`
                : ""}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {(data.market?.items || []).map((m) => (
              <Panel key={m.id}>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-zinc-100">
                        {m.name}
                      </div>
                      <div className="mt-1 text-xs text-zinc-500">
                        {m.symbol.toUpperCase()} • spot
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-extrabold tracking-tight text-zinc-100">
                        {fmtUsd(m.priceUsd)}
                      </div>
                      <div
                        className={cn(
                          "text-xs font-semibold",
                          m.change24hPct >= 0
                            ? "text-emerald-200"
                            : "text-rose-200",
                        )}
                      >
                        {fmtPct(m.change24hPct)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <LineSpark
                      values={m.series}
                      color={m.change24hPct >= 0 ? "#22c55e" : "#f43f5e"}
                    />
                  </div>
                </div>
              </Panel>
            ))}

            {!data.market?.items?.length ? (
              <Panel>
                <div className="p-4">
                  <div className="text-sm font-semibold text-zinc-100">
                    Market feed not configured
                  </div>
                  <div className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Set <span className="font-semibold text-zinc-200">MARKET_PROVIDER</span> and
                    <span className="font-semibold text-zinc-200"> MARKET_COINS</span> in
                    <span className="font-semibold text-zinc-200"> .env.local</span> to enable.
                  </div>
                </div>
              </Panel>
            ) : null}
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <Panel>
            <div className="p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Poly
              </div>
              <div className="mt-1 text-3xl font-black tracking-tight">
                GLOBE
              </div>
              <p className="mt-2 max-w-md text-sm text-zinc-400">
                Global vantage overlay with region-level drilldown.
              </p>
              <div className="mt-4 flex gap-2">
                <Chip className="bg-sky-500/12 text-sky-200 ring-sky-500/20">
                  View map
                </Chip>
                <Chip>Export</Chip>
              </div>
            </div>
          </Panel>

          <Panel>
            <div className="p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Mention
              </div>
              <div className="mt-1 text-3xl font-black tracking-tight">
                HUB
              </div>
              <p className="mt-2 max-w-md text-sm text-zinc-400">
                Track topic mentions, sentiment shifts, and amplification windows.
              </p>
              <div className="mt-4 flex gap-2">
                <Chip className="bg-amber-500/12 text-amber-200 ring-amber-500/20">
                  Open stream
                </Chip>
                <Chip>Rules</Chip>
              </div>
            </div>
          </Panel>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Market Intelligence
              </div>
              <h2 className="mt-1 text-lg font-bold tracking-tight">
                Feed
              </h2>
            </div>
            <div className="text-xs text-zinc-500">rolling updates</div>
          </div>

          <Panel>
            <div className="grid gap-4 p-4 lg:grid-cols-2">
              {[data.intelLeft, data.intelRight].map((col, colIdx) => (
                <div key={colIdx} className="space-y-3">
                  {col.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-white/10 bg-white/5 p-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold text-zinc-100">
                            {item.title}
                          </div>
                          <div className="mt-1 text-xs text-zinc-500">
                            {item.source} • {item.time}
                          </div>
                        </div>
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ring-1",
                            severityPill(item.severity),
                          )}
                        >
                          {item.severity}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Panel>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Peace Intelligence History
              </div>
              <h2 className="mt-1 text-lg font-bold tracking-tight">
                Timeline
              </h2>
            </div>
            <Chip className="bg-white/5 text-zinc-200">chronology</Chip>
          </div>

          <div className="space-y-4">
            {data.history.map((h) => (
              <Panel key={h.id} className={cn("border", accentBorder(h.accent))}>
                <div className="p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      {h.period}
                    </div>
                    <div className="text-lg font-bold tracking-tight text-zinc-100">
                      {h.title}
                    </div>
                  </div>
                  <ul className="mt-3 grid gap-2 text-sm text-zinc-300 sm:grid-cols-3">
                    {h.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Frequently Asked Questions
            </div>
          </div>
          <Panel>
            <div className="divide-y divide-white/10">
              {[
                {
                  q: "What is the Pentagon Peace Index?",
                  a: "This dashboard is a UI demo inspired by the layout you provided; data here is simulated realtime via Server-Sent Events (SSE).",
                },
                {
                  q: "Can this connect to real sensors/APIs?",
                  a: "Yes—replace the generator behind /api/stream with your real telemetry source (database, Kafka, webhooks, etc.) and keep the same payload shape.",
                },
                {
                  q: "Why SSE instead of WebSockets?",
                  a: "SSE is simplest for server→client streaming and works great for dashboards; if you need bi-directional control, we can swap to WebSockets.",
                },
              ].map((item) => (
                <details key={item.q} className="group p-4">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-zinc-100">
                    <span className="inline-flex items-center gap-2">
                      <span className="text-zinc-500 group-open:rotate-90 transition-transform">
                        ▸
                      </span>
                      {item.q}
                    </span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </Panel>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
          Demo dashboard • Next.js + Tailwind • realtime via SSE
        </footer>
      </main>
    </div>
  );
}
