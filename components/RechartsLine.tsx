"use client";

import React from "react";
import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type DataPoint = { x: string; y: number };

type RechartsLineProps = {
  data: DataPoint[];
  className?: string;
};

export default function RechartsLine({ data, className }: RechartsLineProps) {
  return (
    <div className={className}>
      <div className="w-full h-full">
        <ResponsiveContainer width="100%" height="100%" aspect={2}>
          <ReLineChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
          <XAxis dataKey="x" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              borderColor: "rgba(148, 163, 184, 0.25)",
              boxShadow: "0 10px 20px rgba(15, 23, 42, 0.08)",
            }}
            cursor={{ stroke: "#a5b4fc", strokeWidth: 2 }}
          />
          <Line
            type="monotone"
            dataKey="y"
            stroke="url(#lineGradient)"
            strokeWidth={3}
            dot={{ r: 4, fill: "#fff", stroke: "#7c3aed", strokeWidth: 2 }}
            activeDot={{ r: 6, fill: "#7c3aed" }}
          />
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="35%" stopColor="#7c3aed" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#ec4899" stopOpacity={0.95} />
            </linearGradient>
          </defs>
        </ReLineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
