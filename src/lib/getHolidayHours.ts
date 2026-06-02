import holidaysData from "@/data/holidays.json";
import storesData from "@/data/stores.json";
import {
  Holiday,
  Store,
  StoreHours,
  StoreHoursWithInfo,
  StoreCategory,
  CATEGORY_LABELS,
  ConfidenceLevel,
} from "./types";
import { applyAutoDowngrade } from "./confidence";

// Re-export for convenience
export { CATEGORY_LABELS };

export function getHolidays(): Holiday[] {
  return holidaysData as Holiday[];
}

export function getStores(): Store[] {
  return storesData as Store[];
}

export function getStoresByCategory(category: StoreCategory): Store[] {
  return getStores().filter((s) => s.category === category);
}

export function getHoliday(slug: string): Holiday | undefined {
  return getHolidays().find((h) => h.slug === slug);
}

export function getStore(slug: string): Store | undefined {
  return getStores().find((s) => s.slug === slug);
}

export function getCategories(): StoreCategory[] {
  return ["grocery", "home", "dining", "bank", "shipping", "other"];
}

// Dynamically import hours data for a given holiday+year combo
export async function getHoursForHoliday(
  holidaySlug: string,
  year: number
): Promise<StoreHours[]> {
  try {
    const hoursModule = await import(`@/data/hours/${holidaySlug}-${year}.json`);
    return hoursModule.default as StoreHours[];
  } catch {
    // No hours file yet — generate L4 estimated defaults
    return generateEstimatedHours(holidaySlug, year);
  }
}

// Generate L4 estimated hours when no file exists
function generateEstimatedHours(
  holidaySlug: string,
  year: number
): StoreHours[] {
  const stores = getStores();
  return stores.map((store) => {
    const estimate = estimateStatus(store, holidaySlug);
    return {
      storeSlug: store.slug,
      holidaySlug,
      year,
      status: estimate.status,
      hours: estimate.hours,
      confidence: "L4" as ConfidenceLevel,
      confidenceLevel: "L4" as ConfidenceLevel,
      sourceUrl: undefined,
      confirmedAt: undefined,
      source: undefined,
      note: estimate.note,
      correctionsCount: 0,
      previousYear: undefined,
    };
  });
}

// Heuristic: most banks & USPS closed on federal holidays;
// most grocery open (reduced hours); Chick-fil-A always closed Sundays;
// Waffle House & Denny's almost always open
function estimateStatus(
  store: Store,
  holidaySlug: string
): { status: "open" | "closed" | "reduced"; hours?: string; note?: string } {
  // Easter is always a Sunday — Chick-fil-A closed
  if (store.slug === "chickfila" && holidaySlug === "easter") {
    return { status: "closed", note: "Chick-fil-A is closed every Sunday" };
  }

  // Thanksgiving & Christmas — most places close
  if (holidaySlug === "thanksgiving" || holidaySlug === "christmas") {
    if (store.category === "bank" || store.slug === "usps") {
      return { status: "closed" };
    }
    if (store.slug === "wafflehouse" || store.slug === "dennys") {
      return { status: "open" };
    }
    if (store.category === "dining") {
      return { status: "closed", note: "Most restaurants closed on Thanksgiving/Christmas" };
    }
    if (store.category === "grocery") {
      if (
        ["walmart", "target", "costco", "samsclub", "kroger", "wholefoods", "traderjoes", "publix", "aldi"].includes(store.slug)
      ) {
        if (holidaySlug === "thanksgiving" && store.slug === "walmart") {
          return { status: "closed", hours: undefined, note: "Walmart closed on Thanksgiving since 2020" };
        }
        if (holidaySlug === "christmas") {
          return { status: "closed" };
        }
        return { status: "reduced", hours: "Check local store for hours" };
      }
      if (store.slug === "cvs" || store.slug === "walgreens") {
        return { status: "reduced", hours: "9:00 AM - 6:00 PM" };
      }
      return { status: "closed" };
    }
    return { status: "closed" };
  }

  // Other federal holidays — most retail & dining open
  if (store.category === "bank" || store.slug === "usps") {
    return { status: "closed", note: "Banks and USPS closed on federal holidays" };
  }

  if (store.slug === "chickfila") {
    if (holidaySlug === "easter") {
      return { status: "closed", note: "Chick-fil-A is closed every Sunday" };
    }
    return { status: "reduced", hours: "10:30 AM - 4:00 PM" };
  }

  // Costco and Sam's Club close on all major federal holidays
  if (store.slug === "costco" || store.slug === "samsclub") {
    const closedHolidays = ["memorial-day", "independence-day", "labor-day", "new-years-day"];
    if (closedHolidays.includes(holidaySlug)) {
      return { status: "closed", note: `${store.name} is closed on ${holidaySlug === "memorial-day" ? "Memorial Day" : holidaySlug === "independence-day" ? "Independence Day" : holidaySlug === "labor-day" ? "Labor Day" : "New Year's Day"}` };
    }
    return { status: "open", hours: "Regular hours" };
  }

  return { status: "open", hours: "Regular hours" };
}

export async function getHolidayWithStores(
  holidaySlug: string,
  year: number
): Promise<StoreHoursWithInfo[]> {
  const hours = await getHoursForHoliday(holidaySlug, year);
  const holiday = getHoliday(holidaySlug);
  const dateDisplay = holiday?.dateDisplay || "";
  const stores = getStores();
  return hours
    .map((h) => ({
      ...applyAutoDowngrade(h, dateDisplay),
      store: stores.find((s) => s.slug === h.storeSlug)!,
    }))
    .filter((h) => h.store);
}

export async function getBrandHolidayDetail(
  storeSlug: string,
  holidaySlug: string,
  year: number
): Promise<StoreHoursWithInfo | null> {
  const hours = await getHoursForHoliday(holidaySlug, year);
  const holiday = getHoliday(holidaySlug);
  const dateDisplay = holiday?.dateDisplay || "";
  const store = getStore(storeSlug);
  if (!store) return null;
  const hour = hours.find((h) => h.storeSlug === storeSlug);
  return hour ? { ...applyAutoDowngrade(hour, dateDisplay), store } : null;
}

export function formatHolidayUrl(holidaySlug: string): string {
  return `/${holidaySlug}`;
}

export function formatBrandHolidayUrl(storeSlug: string, holidaySlug: string): string {
  return `/is-${storeSlug}-open-on-${holidaySlug}`;
}
