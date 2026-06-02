import { Metadata } from "next";
import { getHoliday, getHolidayWithStores } from "@/lib/getHolidayHours";
import StoreTable from "@/components/StoreTable";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";

interface Props {
  params: { holiday: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const holiday = getHoliday(params.holiday);
  if (!holiday) return {};

  // Count open/closed for the description
  const entries = await getHolidayWithStores(holiday.slug, holiday.year);
  const openCount = entries.filter(e => e.status === "open").length;
  const closedCount = entries.filter(e => e.status === "closed").length;

  return {
    title: `What's Open on ${holiday.name} ${holiday.year}? | Complete Store Hours List`,
    description: `See which stores are open and closed on ${holiday.name} ${holiday.year}. ${openCount} stores open, ${closedCount} closed — complete list with hours for Walmart, Target, CVS, and more.`,
    openGraph: {
      title: `What's Open on ${holiday.name} ${holiday.year}?`,
      description: `${openCount} stores open, ${closedCount} closed on ${holiday.name} ${holiday.dateDisplay}. Complete hours list.`,
    },
  };
}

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

export default async function HolidayPage({ params }: Props) {
  const holiday = getHoliday(params.holiday);
  if (!holiday) notFound();

  const entries = await getHolidayWithStores(holiday.slug, holiday.year);

  const openCount = entries.filter((e) => e.status === "open").length;
  const closedCount = entries.filter((e) => e.status === "closed").length;
  const reducedCount = entries.filter((e) => e.status === "reduced").length;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `Stores open on ${holiday.name} ${holiday.year}`,
      description: holiday.description,
      numberOfItems: entries.length,
      itemListElement: entries.slice(0, 10).map((e, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "LocalBusiness",
          name: e.store.name,
          openingHoursSpecification:
            e.status !== "closed"
              ? {
                  "@type": "OpeningHoursSpecification",
                  validFrom: holiday.dateDisplay,
                  validThrough: holiday.dateDisplay,
                  opens: e.hours || "00:00",
                  closes: "23:59",
                }
              : undefined,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "SpecialAnnouncement",
      name: `${holiday.name} ${holiday.year} Store Hours`,
      text: `${openCount} stores are open and ${closedCount} are closed on ${holiday.name} ${holiday.year}. See the complete list on WhatIsOpen.today.`,
      datePosted: new Date().toISOString().split("T")[0],
      expires: holiday.dateDisplay,
      category: "https://www.wikidata.org/wiki/Q40661",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What stores are open on ${holiday.name} ${holiday.year}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${openCount} stores are open on ${holiday.name} ${holiday.year}. Major retailers like Walmart, Target, and CVS are typically open, while banks and USPS are closed on federal holidays. Check the complete list above for specific hours.`,
          },
        },
        {
          "@type": "Question",
          name: `Are banks open on ${holiday.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: holiday.priority === "P2"
              ? `Most banks are open on ${holiday.name} as it is not a federal holiday. However, hours may vary by location.`
              : `No, most banks are closed on ${holiday.name} as it is a federal holiday. ATMs and online banking remain available.`,
          },
        },
        {
          "@type": "Question",
          name: `Is there mail delivery on ${holiday.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: holiday.priority === "P2"
              ? `Yes, USPS delivers mail on ${holiday.name}. UPS and FedEx also operate normal service.`
              : `No, USPS does not deliver mail on ${holiday.name}. UPS and FedEx may have modified service — check with the carrier for details.`,
          },
        },
      ],
    },
  ];

  const icon = HOLIDAY_ICONS[holiday.slug] || "📅";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 mb-6 sm:mb-8 flex-wrap">
          <Link href="/" className="hover:text-slate-600 active:text-slate-800 transition-colors">
            Home
          </Link>
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-slate-700 font-medium">{holiday.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 flex-wrap">
            <span className="text-2xl sm:text-3xl">{icon}</span>
            <div className="inline-flex items-center gap-1.5 bg-blue-50/80 text-blue-700 rounded-full px-2.5 sm:px-3 py-1 text-xs font-semibold border border-blue-100/50">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              {holiday.dateDisplay}
            </div>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            What&apos;s Open on {holiday.name} {holiday.year}?
          </h1>
          {holiday.description && (
            <p className="mt-2 sm:mt-3 text-slate-500 text-base sm:text-lg leading-relaxed">{holiday.description}</p>
          )}

          {/* Quick stats - compact on mobile */}
          <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-green-50/80 rounded-lg sm:rounded-xl border border-green-100/60">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-green-500" />
              <span className="font-bold text-green-700 text-base sm:text-lg">{openCount}</span>
              <span className="text-green-600 font-semibold text-xs sm:text-sm">Open</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-red-50/80 rounded-lg sm:rounded-xl border border-red-100/60">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-red-500" />
              <span className="font-bold text-red-700 text-base sm:text-lg">{closedCount}</span>
              <span className="text-red-600 font-semibold text-xs sm:text-sm">Closed</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-amber-50/80 rounded-lg sm:rounded-xl border border-amber-100/60">
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-amber-500" />
              <span className="font-bold text-amber-700 text-base sm:text-lg">{reducedCount}</span>
              <span className="text-amber-600 font-semibold text-xs sm:text-sm">Reduced</span>
            </div>
          </div>
        </div>

        {/* Store table with search & filter */}
        <Suspense fallback={<div className="py-8 text-center text-slate-400">Loading stores...</div>}>
        <StoreTable entries={entries} holidaySlug={holiday.slug} />
      </Suspense>

        {/* FAQ section for SEO */}
        <section className="mt-12 sm:mt-16 border-t border-slate-200/80 pt-8 sm:pt-10">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4 sm:mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-slate-50/50 rounded-xl p-4 sm:p-5 border border-slate-100/60">
              <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                What stores are open on {holiday.name}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                Most major retailers, grocery stores, and restaurants remain open
                on {holiday.name}, though some may operate on reduced hours.
                Banks and USPS are typically closed on federal holidays. Check
                the list above for specific store hours.
              </p>
            </div>
            <div className="bg-slate-50/50 rounded-xl p-4 sm:p-5 border border-slate-100/60">
              <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                Are banks open on {holiday.name}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                {holiday.priority === "P2"
                  ? "Most banks are open on " +
                    holiday.name +
                    " as it is not a federal holiday. However, hours may vary by location."
                  : "No, most banks are closed on " +
                    holiday.name +
                    " as it is a federal holiday. ATMs and online banking remain available."}
              </p>
            </div>
            <div className="bg-slate-50/50 rounded-xl p-4 sm:p-5 border border-slate-100/60">
              <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                Is there mail delivery on {holiday.name}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                {holiday.priority === "P2"
                  ? "Yes, USPS delivers mail on " +
                    holiday.name +
                    ". UPS and FedEx also operate normal service."
                  : "No, USPS does not deliver mail on " +
                    holiday.name +
                    ". UPS and FedEx may have modified service — check with the carrier for details."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
