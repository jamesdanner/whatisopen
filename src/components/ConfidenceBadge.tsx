import { StoreHours, getConfidenceLevel, CONFIDENCE_CONFIG } from "@/lib/types";

export default function ConfidenceBadge({ entry }: { entry: StoreHours }) {
  const level = getConfidenceLevel(entry);
  const cfg = CONFIDENCE_CONFIG[level];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-bold ${cfg.color} ${cfg.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.shortLabel}
      {(level === "L1" || level === "L2") && entry.confirmedAt && (
        <span className="text-[10px] opacity-60 font-normal">
          {new Date(entry.confirmedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </span>
      )}
    </span>
  );
}
