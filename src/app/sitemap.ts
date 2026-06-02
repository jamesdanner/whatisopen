import { MetadataRoute } from "next";
import { getHolidays, getStores } from "@/lib/getHolidayHours";

const BASE_URL = "https://whatisopen.today";

export default function sitemap(): MetadataRoute.Sitemap {
  const holidays = getHolidays();
  const stores = getStores();

  const now = new Date();

  // Homepage
  const entries: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  // Holiday aggregation pages
  for (const holiday of holidays) {
    entries.push({
      url: `${BASE_URL}/${holiday.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: holiday.priority === "P0" ? 0.9 : holiday.priority === "P1" ? 0.8 : 0.7,
    });
  }

  // Brand-holiday detail pages
  for (const holiday of holidays) {
    for (const store of stores) {
      entries.push({
        url: `${BASE_URL}/is-${store.slug}-open-on-${holiday.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: holiday.priority === "P0" ? 0.7 : 0.5,
      });
    }
  }

  // Regular hours pages (placeholder — will be populated when D module is done)
  for (const store of stores) {
    entries.push({
      url: `${BASE_URL}/stores/${store.slug}/hours`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
