"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type RechartsGaugeProps = {
  value: number;
  max?: number;
  className?: string;
};

export default function RechartsGauge({ value, max = 100, className }: RechartsGaugeProps) {
  const clamped = Math.min(max, Math.max(0, value));
  const percent = (clamped / max) * 100;
  const remaining = 100 - percent;

  const data = [
    { name: "fill", value: percent },
    { name: "empty", value: remaining },
  ];

  const COLORS = ["#3b82f6", "#dbeafe"];

  return (
    <div className={`relative ${className ?? ""}`}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <Pie
            data={data}
            innerRadius="60%"
            outerRadius="98%"
            startAngle={180}
            endAngle={0}
            dataKey="value"
            paddingAngle={1}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div
        className="absolute inset-x-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ top: "50%", transform: "translateY(-50%)" }}
      >
        <span className="text-xl font-semibold text-slate-800">{Math.round(clamped)}%</span>
        <span className="text-xs text-slate-500">of target</span>
      </div>
    </div>
  );
}
