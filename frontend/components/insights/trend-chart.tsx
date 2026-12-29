"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { HealthPoint } from "@/types";

export function TrendChart({ points, color = "#167d70", unit, height = 220 }: { points: HealthPoint[]; color?: string; unit: string; height?: number }) {
  return <div className="chart-wrap" style={{ height }}>
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={points} margin={{ top: 10, right: 8, left: -24, bottom: 0 }}>
        <defs><linearGradient id={`fill-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity={0.16} /><stop offset="95%" stopColor={color} stopOpacity={0.015} /></linearGradient></defs>
        <CartesianGrid vertical={false} stroke="#edf1ef" strokeDasharray="4 5" />
        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#93a09d", fontSize: 11 }} dy={10} />
        <YAxis axisLine={false} tickLine={false} tick={{ fill: "#93a09d", fontSize: 11 }} />
        <Tooltip contentStyle={{ border: "1px solid #e7ecea", borderRadius: 12, boxShadow: "0 8px 24px rgba(20,44,40,.08)", fontSize: 12 }} formatter={(value) => [`${value} ${unit}`, "Result"]} />
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2.3} fill={`url(#fill-${color.replace("#", "")})`} activeDot={{ r: 4, fill: color, stroke: "#fff", strokeWidth: 2 }} />
      </AreaChart>
    </ResponsiveContainer>
  </div>;
}
