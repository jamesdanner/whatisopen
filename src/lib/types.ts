// Core types for WhatIsOpen.today
// Updated for PRD v2.0: L1-L4 confidence system

export type StoreCategory =
  | "grocery"
  | "home"
  | "dining"
  | "bank"
  | "shipping"
  | "other";

export const CATEGORY_LABELS: Record<StoreCategory, string> = {
  grocery: "Grocery & Retail",
  home: "Home & Hardware",
  dining: "Restaurants & Dining",
  bank: "Banks & Finance",
  shipping: "Shipping & Delivery",
  other: "Other",
};

export type HoursStatus = "open" | "closed" | "reduced";

/**
 * L1-L4 Data Confidence System (PRD v2.0 §4.5)
 *
 * L1 = Officially Confirmed  — Brand website / press release
 * L2 = Phone Verified        — Called store to confirm
 * L3 = User Reported         — ≥3 independent user reports agree
 * L4 = AI Estimated          — Based on prior year data + no change announcement
 */
export type ConfidenceLevel = "L1" | "L2" | "L3" | "L4";

/** @deprecated Use ConfidenceLevel instead. Kept for backward compat during migration. */
export type LegacyConfidenceLevel = "confirmed" | "estimated" | "unverified";

export const CONFIDENCE_CONFIG: Record<
  ConfidenceLevel,
  { label: string; shortLabel: string; color: string; dot: string; border: string }
> = {
  L1: {
    label: "Officially Confirmed",
    shortLabel: "Confirmed",
    color: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
    border: "border border-emerald-200/60",
  },
  L2: {
    label: "Phone Verified",
    shortLabel: "Phone Verified",
    color: "bg-sky-50 text-sky-700",
    dot: "bg-sky-500",
    border: "border border-sky-200/60",
  },
  L3: {
    label: "User Reported",
    shortLabel: "User Reported",
    color: "bg-violet-50 text-violet-700",
    dot: "bg-violet-500",
    border: "border border-violet-200/60",
  },
  L4: {
    label: "AI Estimated",
    shortLabel: "Estimated",
    color: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
    border: "border border-amber-200/60",
  },
};

export interface Store {
  slug: string;
  name: string;
  category: StoreCategory;
  logoUrl?: string;
  website?: string;
  description?: string;
}

export interface Holiday {
  slug: string;
  name: string;
  date: string; // ISO date or description like "4th Thursday in November"
  dateDisplay: string; // Human-readable date for the current year
  year: number;
  priority: "P0" | "P1" | "P2";
  description?: string;
}

export interface StoreHours {
  storeSlug: string;
  holidaySlug: string;
  year: number;
  status: HoursStatus;
  hours?: string; // e.g. "6:00 AM - 6:00 PM"
  /** @deprecated Use confidenceLevel instead */
  confidence: ConfidenceLevel;
  /** L1-L4 confidence level (PRD v2.0) */
  confidenceLevel?: ConfidenceLevel;
  /** Source URL for L1 data (brand website / press release) */
  sourceUrl?: string;
  /** ISO date when data was confirmed/verified */
  confirmedAt?: string; // ISO date e.g. "2026-05-15"
  /** Original source description (for display) */
  source?: string;
  note?: string;
  /** Number of user corrections received */
  correctionsCount?: number; // default 0
  /** Reference to previous year's data */
  previousYear?: {
    status: HoursStatus;
    hours?: string;
  };
}

export interface HolidayWithHours extends Holiday {
  stores: StoreHoursWithInfo[];
}

export interface StoreHoursWithInfo extends StoreHours {
  store: Store;
}

export interface StoreWithHours extends Store {
  hours?: StoreHours;
}

/** Resolve the effective confidence level, falling back to the legacy field */
export function getConfidenceLevel(entry: StoreHours): ConfidenceLevel {
  return entry.confidenceLevel ?? entry.confidence;
}

/** Regular (non-holiday) weekly hours for a store */
export interface RegularHours {
  storeSlug: string;
  weeklyHours: {
    day: string; // "Monday" ... "Sunday"
    hours: string; // e.g. "6:00 AM - 11:00 PM" or "Closed"
  }[];
  source: "official" | "ai-generated";
  sourceUrl?: string;
  lastVerified: string; // ISO date
}

/** User correction submission */
export interface Correction {
  storeSlug: string;
  holidaySlug: string;
  year: number;
  correctStatus: HoursStatus;
  correctHours?: string;
  comment?: string;
  submittedAt: string; // ISO date
  reviewed: boolean;
}
