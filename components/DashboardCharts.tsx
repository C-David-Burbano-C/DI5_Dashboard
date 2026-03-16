"use client";

import dynamic from "next/dynamic";

const RechartsLine = dynamic(() => import("./RechartsLine"), { ssr: false });
const RechartsGauge = dynamic(() => import("./RechartsGauge"), { ssr: false });

export default function DashboardCharts() {
  return (
    <>
      <div className="h-[40vh] bg-white rounded-lg overflow-hidden">
        <RechartsLine
          data={
            [
              { x: "0", y: 40 },
              { x: "60", y: 72 },
              { x: "110", y: 56 },
              { x: "160", y: 92 },
              { x: "200", y: 68 },
            ]
          }
          className="w-full h-full"
        />
      </div>
    </>
  );
}
