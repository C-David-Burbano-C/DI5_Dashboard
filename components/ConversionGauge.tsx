"use client";

import dynamic from "next/dynamic";

const RechartsGauge = dynamic(() => import("./RechartsGauge"), { ssr: false });

type ConversionGaugeProps = {
  value: number;
};

export default function ConversionGauge({ value }: ConversionGaugeProps) {
  return (
    <div className="h-40 bg-white rounded-lg overflow-hidden">
      <RechartsGauge value={value} className="w-full h-full" />
    </div>
  );
}
