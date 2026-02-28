"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Datum = { v: number; i: number };

export function BarSpark({
  values,
  color = "#3b82f6",
}: {
  values: number[];
  color?: string;
}) {
  const data: Datum[] = values.map((v, i) => ({ v, i }));

  return (
    <div className="h-20 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 6, right: 0, left: 0, bottom: 0 }}>
          <XAxis dataKey="i" hide />
          <YAxis hide domain={[0, "dataMax + 8"]} />
          <Tooltip
            cursor={{ fill: "rgba(255,255,255,0.06)" }}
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
          <Bar
            dataKey="v"
            fill={color}
            radius={[4, 4, 0, 0]}
            opacity={0.9}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
