import { Metadata } from "next";
import { getStore, getHolidays } from "@/lib/getHolidayHours";
import { getRegularHours } from "@/lib/getRegularHours";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: { brand: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const store = getStore(params.brand);
  if (!store) return {};

  return {
    title: `${store.name} Hours Today | Weekly Store Hours | WhatIsOpen.today`,
    description: `View ${store.name} weekly store hours. Check opening and closing times for every day of the week, plus holiday hours.`,
    openGraph: {
      title: `${store.name} Hours Today | Weekly Store Hours`,
      description: `Weekly store hours for ${store.name}`,
    },
  };
}

const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default async function RegularHoursPage({ params }: Props) {
  const store = getStore(params.brand);
  if (!store) notFound();

  const regularHours = await getRegularHours(params.brand);
  const holidays = getHolidays();

  // LocalBusiness Schema for regular hours
  const jsonLd = regularHours
    ? {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: store.name,
        description: store.description,
        url: store.website,
        openingHoursSpecification: regularHours.weeklyHours
          .filter((h) => h.hours !== "Closed")
          .map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.day,
            opens: h.hours.split(" - ")[0] || "00:00",
            closes: h.hours.split(" - ")[1] || "23:59",
          })),
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 mb-6 sm:mb-8 flex-wrap">
          <Link href="/" className="hover:text-slate-600 active:text-slate-800 transition-colors">
            Home
          </Link>
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-slate-700 font-medium">{store.name} Hours</span>
        </nav>

        {/* Heading */}
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2">
          {store.name} Store Hours
        </h1>
        <p className="text-sm text-slate-500 mb-6 sm:mb-8">
          Regular weekly hours for {store.name}. Hours may vary by location.
        </p>

        {/* Weekly hours table */}
        {regularHours ? (
          <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden shadow-sm mb-8">
            <div className="px-4 sm:px-5 py-3 bg-slate-50/50 border-b border-slate-200/60">
              <h2 className="font-bold text-slate-900 text-sm">Weekly Hours</h2>
            </div>
            <div>
              {DAY_ORDER.map((day) => {
                const dayHours = regularHours.weeklyHours.find((h) => h.day === day);
                const isToday = new Date().toLocaleDateString("en-US", { weekday: "long" }) === day;
                return (
                  <div
                    key={day}
                    className={`flex items-center justify-between px-4 sm:px-5 py-3 border-b border-slate-100 last:border-0 ${isToday ? "bg-blue-50/30" : ""}`}
                  >
                    <span className={`text-sm font-medium ${isToday ? "text-blue-700" : "text-slate-900"}`}>
                      {day}
                      {isToday && (
                        <span className="ml-2 text-xs font-semibold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                          Today
                        </span>
                      )}
                    </span>
                    <span className={`text-sm ${dayHours?.hours === "Closed" ? "text-red-600 font-semibold" : isToday ? "text-blue-700 font-semibold" : "text-slate-600 font-medium"}`}>
                      {dayHours?.hours || "—"}
                    </span>
                  </div>
                );
              })}
            </div>
            {regularHours.source === "ai-generated" && (
              <div className="px-4 sm:px-5 py-2.5 bg-amber-50/30 border-t border-amber-100/60 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  L4 Estimated
                </span>
                <span className="text-xs text-amber-600 font-medium">
                  Hours are estimated and may vary. Confirm with your local store.
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-slate-50/50 border border-slate-200/80 rounded-xl p-8 text-center mb-8">
            <p className="text-slate-400 text-sm">
              Regular hours for {store.name} are not yet available.
            </p>
            {store.website && (
              <a
                href={store.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Visit {store.name} website
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            )}
          </div>
        )}

        {/* Holiday hours links */}
        <div className="mb-8">
          <h2 className="font-bold text-slate-900 mb-3 sm:mb-4 text-sm sm:text-base">
            📅 Holiday Hours
          </h2>
          <div className="space-y-2">
            {holidays.map((holiday) => (
              <Link
                key={holiday.slug}
                href={`/is-${store.slug}-open-on-${holiday.slug}`}
                className="flex items-center justify-between gap-2 px-3 sm:px-4 py-3 rounded-xl border border-slate-100 hover:border-slate-200 active:bg-slate-50 hover:bg-slate-50/50 transition-colors"
              >
                <span className="font-medium text-slate-900 text-sm">
                  {holiday.name}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {holiday.dateDisplay}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Store info */}
        {store.description && (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6">
            <h2 className="font-bold text-slate-900 mb-3 text-sm sm:text-base">About {store.name}</h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{store.description}</p>
            {store.website && (
              <a
                href={store.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-xs sm:text-sm text-blue-600 hover:text-blue-700 active:text-blue-800 font-medium"
              >
                Visit website
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>
    </>
  );
}
