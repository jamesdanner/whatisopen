import Link from "next/link";
import { Holiday } from "@/lib/types";

const PRIORITY_STYLES = {
  P0: {
    card: "bg-white border-slate-200/80",
    badge: "bg-gradient-to-r from-red-500 to-orange-500 text-white",
    label: "Major",
    bar: "p0",
  },
  P1: {
    card: "bg-white border-slate-200/80",
    badge: "bg-gradient-to-r from-amber-500 to-yellow-500 text-white",
    label: "Popular",
    bar: "p1",
  },
  P2: {
    card: "bg-white border-slate-200/80",
    badge: "bg-slate-500 text-white",
    label: "Other",
    bar: "p2",
  },
};

const HOLIDAY_ICONS: Record<string, string> = {
  "memorial-day": "🇺🇸",
  "independence-day": "🎆",
  "labor-day": "⚒️",
  thanksgiving: "🦃",
  christmas: "🎄",
  "new-years-day": "🎉",
  easter: "🐣",
  "presidents-day": "🏛️",
};

export default function HolidayCard({ holiday, countdown }: { holiday: Holiday; countdown?: string }) {
  const style = PRIORITY_STYLES[holiday.priority];
  const icon = HOLIDAY_ICONS[holiday.slug] || "📅";

  return (
    <Link href={`/${holiday.slug}`} className="group block">
      <div
        className={`priority-bar ${style.bar} rounded-xl border p-4 sm:p-5 card-hover ${style.card}`}
      >
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
            <span className="text-xl sm:text-2xl shrink-0 mt-0.5">{icon}</span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                {holiday.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 font-medium">
                {holiday.dateDisplay}
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full ${style.badge}`}
          >
            {style.label}
          </span>
        </div>
        {holiday.description && (
          <p className="text-xs sm:text-sm text-slate-400 mt-2 sm:mt-3 line-clamp-2 leading-relaxed pl-[36px] sm:pl-[44px]">
            {holiday.description}
          </p>
        )}
        {countdown && (
          <p className="text-xs text-blue-600 font-semibold mt-2 sm:mt-3 pl-[36px] sm:pl-[44px]">
            ⏱ {countdown}
          </p>
        )}
        <div className={`${countdown ? "mt-1.5 sm:mt-2" : "mt-3 sm:mt-4"} pl-[36px] sm:pl-[44px] flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 group-hover:text-blue-700 group-hover:gap-2 transition-all`}>
          Check hours
          <svg
            className="w-3 h-3 sm:w-3.5 sm:h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
