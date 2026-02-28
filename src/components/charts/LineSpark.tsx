"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Datum = { v: number; i: number };

export function LineSpark({
  values,
  color = "#f43f5e",
}: {
  values: number[];
  color?: string;
}) {
  const data: Datum[] = values.map((v, i) => ({ v, i }));

  return (
    <div className="h-16 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
          <XAxis dataKey="i" hide />
          <YAxis hide domain={[0, "dataMax + 8"]} />
          <Tooltip
            cursor={{ stroke: "rgba(255,255,255,0.12)", strokeWidth: 1 }}
            contentStyle={{
              background: "rgba(10,10,16,0.9)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 10,
              color: "#e5e7eb",
              boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
            }}
            labelStyle={{ display: "none" }}
            formatter={(value) => [value, ""]}
          />
          <Line
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            dot={false}
            opacity={0.95}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
