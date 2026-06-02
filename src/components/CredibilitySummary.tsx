"use client";

import { StoreHoursWithInfo } from "@/lib/types";

export default function CredibilitySummary({
  entries,
}: {
  entries: StoreHoursWithInfo[];
}) {
  const total = entries.length;
  if (total === 0) return null;

  const confirmed = entries.filter(
    (e) => (e.confidenceLevel ?? e.confidence) === "L1" || (e.confidenceLevel ?? e.confidence) === "L2"
  ).length;

  const pct = Math.round((confirmed / total) * 100);

  return (
    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
      <div className="flex-1 max-w-[200px] sm:max-w-[280px]">
        <div className="h-1.5 sm:h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <span className="text-slate-500 font-medium whitespace-nowrap">
        <span className="font-bold text-emerald-600">{pct}%</span> officially confirmed
      </span>
    </div>
  );
}
