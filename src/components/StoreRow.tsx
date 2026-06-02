import Link from "next/link";
import { StoreHoursWithInfo } from "@/lib/types";
import ConfidenceBadge from "./ConfidenceBadge";
import FeedbackButton from "./FeedbackButton";
import { formatBrandHolidayUrl } from "@/lib/getHolidayHours";

const STATUS_CONFIG = {
  open: {
    label: "Open",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    dot: "bg-green-500",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  closed: {
    label: "Closed",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    dot: "bg-red-500",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
  },
  reduced: {
    label: "Reduced",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-500",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
};

export default function StoreRow({
  entry,
  holidaySlug,
}: {
  entry: StoreHoursWithInfo;
  holidaySlug: string;
}) {
  const statusCfg = STATUS_CONFIG[entry.status];

  return (
    <div className="group px-3 sm:px-5 py-3 sm:py-3.5 border-b border-slate-100 last:border-0 store-row-hover">
      <div className="flex items-center gap-2 sm:gap-4">
        <Link
          href={formatBrandHolidayUrl(entry.storeSlug, holidaySlug)}
          className="font-semibold text-slate-900 hover:text-blue-600 active:text-blue-700 transition-colors min-w-0 flex-1 truncate text-sm sm:text-base py-1"
        >
          {entry.store.name}
        </Link>

        <span
          className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold ${statusCfg.bg} ${statusCfg.text} shrink-0`}
        >
          {statusCfg.icon}
          {statusCfg.label}
        </span>

        {entry.hours && (
          <span className="hidden sm:block text-sm text-slate-500 font-medium shrink-0">
            {entry.hours}
          </span>
        )}
        <Link
          href={`/stores/${entry.storeSlug}/hours`}
          className="hidden sm:block text-[11px] text-blue-500 hover:text-blue-600 font-medium shrink-0"
        >
          Regular hours
        </Link>

        <div className="hidden sm:block shrink-0">
          <ConfidenceBadge entry={entry} />
        </div>

        <div className="hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-auto shrink-0">
          <FeedbackButton
            storeSlug={entry.storeSlug}
            holidaySlug={holidaySlug}
          />
        </div>
      </div>

      <div className="sm:hidden flex items-center gap-2 mt-1 text-xs">
        {entry.hours && (
          <span className="text-slate-500 font-medium">{entry.hours}</span>
        )}
        <ConfidenceBadge entry={entry} />
        <div className="ml-auto">
          <FeedbackButton
            storeSlug={entry.storeSlug}
            holidaySlug={holidaySlug}
          />
        </div>
      </div>

      {entry.note && (
        <p className="text-xs text-slate-400 mt-1 sm:pl-[160px]">
          {entry.note}
        </p>
      )}
    </div>
  );
}
