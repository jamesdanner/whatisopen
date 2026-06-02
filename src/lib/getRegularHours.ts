import { RegularHours } from "./types";

const regularHoursCache = new Map<string, RegularHours | null>();

export async function getRegularHours(
  storeSlug: string
): Promise<RegularHours | null> {
  if (regularHoursCache.has(storeSlug)) {
    return regularHoursCache.get(storeSlug) ?? null;
  }

  try {
    const data = await import(`@/data/regular/${storeSlug}.json`);
    const result = data.default as RegularHours;
    regularHoursCache.set(storeSlug, result);
    return result;
  } catch {
    regularHoursCache.set(storeSlug, null);
    return null;
  }
}
