import { NextRequest, NextResponse } from "next/server";
import { Correction, StoreHours, ConfidenceLevel } from "@/lib/types";
import { promises as fs } from "fs";
import path from "path";

const CORRECTIONS_FILE = path.join(process.cwd(), "src", "data", "corrections.json");
const HOURS_DIR = path.join(process.cwd(), "src", "data", "hours");

/** Minimum matching corrections to trigger auto-upgrade to L2 */
const AUTO_UPGRADE_THRESHOLD = 3;

async function readCorrections(): Promise<Correction[]> {
  try {
    const raw = await fs.readFile(CORRECTIONS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeCorrections(corrections: Correction[]): Promise<void> {
  await fs.writeFile(CORRECTIONS_FILE, JSON.stringify(corrections, null, 2), "utf-8");
}

/**
 * Count matching corrections for the same store+holiday+year+status.
 * A "match" means the correctStatus agrees (independent user reports).
 */
function countMatchingCorrections(
  corrections: Correction[],
  storeSlug: string,
  holidaySlug: string,
  year: number,
  correctStatus: string
): Correction[] {
  return corrections.filter(
    (c) =>
      c.storeSlug === storeSlug &&
      c.holidaySlug === holidaySlug &&
      c.year === year &&
      c.correctStatus === correctStatus
  );
}

/**
 * Auto-upgrade: when ≥3 matching corrections agree, update the hours JSON
 * file to L2 and apply the corrected status/hours.
 */
async function tryAutoUpgrade(
  storeSlug: string,
  holidaySlug: string,
  year: number,
  matchingCorrections: Correction[]
): Promise<boolean> {
  if (matchingCorrections.length < AUTO_UPGRADE_THRESHOLD) return false;

  const hoursFile = path.join(HOURS_DIR, `${holidaySlug}-${year}.json`);
  let hours: StoreHours[];

  try {
    const raw = await fs.readFile(hoursFile, "utf-8");
    hours = JSON.parse(raw);
  } catch {
    // No hours file exists for this holiday — can't auto-upgrade
    return false;
  }

  const idx = hours.findIndex(
    (h) => h.storeSlug === storeSlug && h.holidaySlug === holidaySlug && h.year === year
  );
  if (idx === -1) return false;

  const entry = hours[idx];
  // Don't downgrade L1 — it's already officially confirmed
  const currentLevel = entry.confidenceLevel ?? entry.confidence;
  if (currentLevel === "L1") return false;

  // Pick the most recent correction's hours as the authoritative value
  const latest = matchingCorrections[matchingCorrections.length - 1];

  hours[idx] = {
    ...entry,
    status: latest.correctStatus as StoreHours["status"],
    hours: latest.correctHours || entry.hours,
    confidenceLevel: "L2" as ConfidenceLevel,
    confidence: "L2" as ConfidenceLevel,
    source: `User reported (${matchingCorrections.length} reports)`,
    correctionsCount: matchingCorrections.length,
  };

  await fs.writeFile(hoursFile, JSON.stringify(hours, null, 2), "utf-8");
  return true;
}

/** Mark all matching corrections as reviewed after auto-upgrade */
function markCorrectionsReviewed(
  corrections: Correction[],
  storeSlug: string,
  holidaySlug: string,
  year: number,
  correctStatus: string
): Correction[] {
  return corrections.map((c) => {
    if (
      c.storeSlug === storeSlug &&
      c.holidaySlug === holidaySlug &&
      c.year === year &&
      c.correctStatus === correctStatus &&
      !c.reviewed
    ) {
      return { ...c, reviewed: true };
    }
    return c;
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.storeSlug || !body.holidaySlug || !body.correctStatus) {
      return NextResponse.json(
        { error: "Missing required fields: storeSlug, holidaySlug, correctStatus" },
        { status: 400 }
      );
    }

    const validStatuses = ["open", "closed", "reduced"];
    if (!validStatuses.includes(body.correctStatus)) {
      return NextResponse.json(
        { error: "Invalid correctStatus. Must be: open, closed, reduced" },
        { status: 400 }
      );
    }

    const correction: Correction = {
      storeSlug: body.storeSlug,
      holidaySlug: body.holidaySlug,
      year: body.year || 2026,
      correctStatus: body.correctStatus,
      correctHours: body.correctHours || undefined,
      comment: body.comment || undefined,
      submittedAt: new Date().toISOString(),
      reviewed: false,
    };

    let corrections = await readCorrections();
    corrections.push(correction);

    // Check for auto-upgrade: ≥3 matching corrections
    const matching = countMatchingCorrections(
      corrections,
      correction.storeSlug,
      correction.holidaySlug,
      correction.year,
      correction.correctStatus
    );

    let autoUpgraded = false;
    if (matching.length >= AUTO_UPGRADE_THRESHOLD) {
      autoUpgraded = await tryAutoUpgrade(
        correction.storeSlug,
        correction.holidaySlug,
        correction.year,
        matching
      );
      if (autoUpgraded) {
        corrections = markCorrectionsReviewed(
          corrections,
          correction.storeSlug,
          correction.holidaySlug,
          correction.year,
          correction.correctStatus
        );
      }
    }

    await writeCorrections(corrections);

    return NextResponse.json({
      success: true,
      id: corrections.length - 1,
      autoUpgraded,
      matchingReports: matching.length,
    });
  } catch (error) {
    console.error("Error processing correction:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const corrections = await readCorrections();
    // Only return unreviewed corrections
    const unreviewed = corrections.filter((c) => !c.reviewed);
    return NextResponse.json({ corrections: unreviewed, total: unreviewed.length });
  } catch {
    return NextResponse.json({ corrections: [], total: 0 });
  }
}
