import { StoreHours } from "./types";

/**
 * Auto-downgrade logic per PRD v2.0 §4.5:
 * - Within 60 days before a holiday: if confirmedAt > 30 days ago → downgrade to L4
 * - Outside 60-day window: no auto-downgrade, just mark "confirmed earlier"
 */
export function applyAutoDowngrade(
  entry: StoreHours,
  holidayDate: string // ISO date like "2026-07-04" or display date like "July 4, 2026"
): StoreHours {
  const level = entry.confidenceLevel ?? entry.confidence;
  
  // Only L1 and L2 can be auto-downgraded
  if (level !== "L1" && level !== "L2") return entry;

  if (!entry.confirmedAt) {
    // No confirmation date — already uncertain
    return { ...entry, confidenceLevel: "L4", confidence: "L4" };
  }

  const now = new Date();
  const confirmedDate = new Date(entry.confirmedAt);
  const holidayTarget = parseHolidayDate(holidayDate);

  if (!holidayTarget) return entry; // Can't parse date, skip

  // Check if we're within 60 days before the holiday
  const daysUntilHoliday = daysBetween(now, holidayTarget);
  const withinHolidayWindow = daysUntilHoliday > 0 && daysUntilHoliday <= 60;

  if (!withinHolidayWindow) {
    // Outside 60-day window — no auto-downgrade
    return entry;
  }

  // Within 60-day window: check if confirmed > 30 days ago
  const daysSinceConfirmation = daysBetween(confirmedDate, now);
  if (daysSinceConfirmation > 30) {
    return { ...entry, confidenceLevel: "L4", confidence: "L4" };
  }

  return entry;
}

/** Calculate the L1+L2 percentage for a set of entries */
export function calculateCredibilityPercentage(entries: StoreHours[]): number {
  if (entries.length === 0) return 0;
  const confirmed = entries.filter(
    (e) => (e.confidenceLevel ?? e.confidence) === "L1" || (e.confidenceLevel ?? e.confidence) === "L2"
  ).length;
  return Math.round((confirmed / entries.length) * 100);
}

function parseHolidayDate(dateStr: string): Date | null {
  // Try ISO format first (e.g. "2026-07-04")
  const isoMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    return new Date(parseInt(isoMatch[1]), parseInt(isoMatch[2]) - 1, parseInt(isoMatch[3]));
  }

  // Try display format (e.g. "July 4, 2026")
  const parsed = Date.parse(dateStr);
  if (!isNaN(parsed)) return new Date(parsed);

  return null;
}

function daysBetween(a: Date, b: Date): number {
  const msPerDay = 86400000;
  return Math.round((b.getTime() - a.getTime()) / msPerDay);
}
