import { Metadata } from "next";
import {
  getStore,
  getHoliday,
  getStores,
  getHolidays,
  getBrandHolidayDetail,
  getHolidayWithStores,
} from "@/lib/getHolidayHours";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfidenceBadge from "@/components/ConfidenceBadge";
import FeedbackButton from "@/components/FeedbackButton";

interface Props {
  params: { brand: string; holiday: string };
}

export function generateStaticParams() {
  const stores = getStores();
  const holidays = getHolidays();
  const params: { brand: string; holiday: string }[] = [];
  for (const store of stores) {
    for (const holiday of holidays) {
      params.push({ brand: store.slug, holiday: holiday.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const store = getStore(params.brand);
  const holiday = getHoliday(params.holiday);
  if (!store || !holiday) return {};

  const detail = await getBrandHolidayDetail(params.brand, params.holiday, holiday.year);

  // AI Overview optimized description: first sentence directly answers the question
  const directAnswer = detail
    ? detail.status === "open"
      ? `Yes, ${store.name} is open on ${holiday.name} ${holiday.year}${detail.hours && detail.hours !== "Regular hours" ? ` from ${detail.hours}` : ""}.`
      : detail.status === "closed"
        ? `No, ${store.name} is closed on ${holiday.name} ${holiday.year}.`
        : `${store.name} is open on ${holiday.name} ${holiday.year} with reduced hours${detail.hours ? `: ${detail.hours}` : ""}.`
    : `Check if ${store.name} is open or closed on ${holiday.name}.`;

  return {
    title: `Is ${store.name} Open on ${holiday.name} ${holiday.year}? | Hours & Details`,
    description: `${directAnswer} View hours, status, and confidence level for ${holiday.dateDisplay}.`,
    openGraph: {
      title: `Is ${store.name} Open on ${holiday.name} ${holiday.year}?`,
      description: `${directAnswer}`,
    },
  };
}

const STATUS_DISPLAY = {
  open: {
    label: "Open",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  closed: {
    label: "Closed",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
  },
  reduced: {
    label: "Reduced Hours",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
};

// Generate the direct-answer paragraph for AI Overview optimization
function getDirectAnswer(
  storeName: string,
  holidayName: string,
  year: number,
  status: string,
  hours?: string
): string {
  if (status === "open") {
    return `Is ${storeName} open on ${holidayName} ${year}? Yes, ${storeName} will be open on ${holidayName} ${year}${hours && hours !== "Regular hours" ? ` from ${hours}` : ""}. Hours may vary by location.`;
  }
  if (status === "closed") {
    return `Is ${storeName} open on ${holidayName} ${year}? No, ${storeName} will be closed on ${holidayName} ${year}.`;
  }
  // reduced
  return `Is ${storeName} open on ${holidayName} ${year}? ${storeName} will be open on ${holidayName} ${year} with reduced hours${hours ? `: ${hours}` : ""}. Hours may vary by location.`;
}

// Generate FAQ answer text
function getFaqAnswer(
  storeName: string,
  holidayName: string,
  year: number,
  status: string,
  hours?: string,
  note?: string
): string {
  if (status === "open") {
    return `Yes, ${storeName} is open on ${holidayName} ${year}. ${hours ? `Hours: ${hours}.` : ""} However, hours may vary by location.`;
  }
  if (status === "closed") {
    return `No, ${storeName} is closed on ${holidayName} ${year}. ${note || ""}`;
  }
  return `${storeName} is open on ${holidayName} ${year} but with reduced hours. ${hours ? `Hours: ${hours}.` : ""} Check your local store for specific hours.`;
}

export default async function BrandHolidayPage({ params }: Props) {
  const store = getStore(params.brand);
  const holiday = getHoliday(params.holiday);

  if (!store || !holiday) notFound();

  const detail = await getBrandHolidayDetail(params.brand, params.holiday, holiday.year);
  if (!detail) notFound();

  const statusCfg = STATUS_DISPLAY[detail.status];
  const directAnswer = getDirectAnswer(store.name, holiday.name, holiday.year, detail.status, detail.hours);

  const allEntries = await getHolidayWithStores(holiday.slug, holiday.year);
  const sameCategory = allEntries.filter(
    (e) => e.store.category === store.category && e.storeSlug !== store.slug
  );

  // FAQ data for Schema
  const faq1Answer = getFaqAnswer(store.name, holiday.name, holiday.year, detail.status, detail.hours, detail.note);
  const faq2Answer = detail.hours
    ? `On ${holiday.name} ${holiday.year}, ${store.name} operates from ${detail.hours}. ${detail.note || ""}`
    : detail.status === "closed"
      ? `${store.name} is closed on ${holiday.name}. ${detail.note || ""}`
      : `Specific hours for ${store.name} on ${holiday.name} may vary by location. We recommend calling your local store to confirm.`;

  // Combined JSON-LD: LocalBusiness + FAQPage
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: store.name,
      description: store.description,
      url: store.website,
      openingHoursSpecification:
        detail.status !== "closed"
          ? {
              "@type": "OpeningHoursSpecification",
              validFrom: holiday.dateDisplay,
              validThrough: holiday.dateDisplay,
              opens: detail.hours || "00:00",
              closes: "23:59",
            }
          : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `Is ${store.name} open on ${holiday.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq1Answer,
          },
        },
        {
          "@type": "Question",
          name: `What are ${store.name}'s hours on ${holiday.name}?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq2Answer,
          },
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 mb-6 sm:mb-8 flex-wrap">
          <Link href="/" className="hover:text-slate-600 active:text-slate-800 transition-colors">
            Home
          </Link>
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <Link
            href={`/${holiday.slug}`}
            className="hover:text-slate-600 active:text-slate-800 transition-colors"
          >
            {holiday.name}
          </Link>
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-slate-700 font-medium">{store.name}</span>
        </nav>

        {/* Main heading */}
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
          Is {store.name} Open on {holiday.name} {holiday.year}?
        </h1>

        {/* Direct-answer paragraph (AI Overview optimization: first 50-70 words answer the core question) */}
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
          {directAnswer}
        </p>

        {/* Status card */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 rounded-2xl border ${statusCfg.bg} ${statusCfg.border} mb-6`}
        >
          <div className="flex items-center gap-3">
            <div className={`shrink-0 ${statusCfg.text}`}>{statusCfg.icon}</div>
            <div>
              <div className={`text-lg sm:text-xl font-bold ${statusCfg.text}`}>
                {store.name} is{" "}
                {detail.status === "open"
                  ? "Open"
                  : detail.status === "closed"
                    ? "Closed"
                    : "Open with Reduced Hours"}
              </div>
              {detail.hours && (
                <div className="text-sm text-slate-600 mt-0.5 font-medium">
                  {detail.hours}
                </div>
              )}
            </div>
          </div>
          {detail.note && (
            <div className="text-sm text-slate-500 sm:hidden">{detail.note}</div>
          )}
          <div className="flex items-center gap-3 sm:ml-auto sm:shrink-0">
            <ConfidenceBadge entry={detail} />
            <FeedbackButton storeSlug={store.slug} holidaySlug={holiday.slug} />
          </div>
          {detail.note && (
            <div className="hidden sm:block text-sm text-slate-500 sm:ml-0">{detail.note}</div>
          )}
        </div>

        {/* Previous year comparison */}
        {detail.previousYear && (
          <div className="bg-slate-50/50 rounded-xl border border-slate-100/60 px-4 py-3 mb-6">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                <strong className="text-slate-600">{holiday.year - 1} hours:</strong>{" "}
                {detail.previousYear.status === "closed"
                  ? "Closed"
                  : detail.previousYear.hours || "Open"}
              </span>
            </div>
          </div>
        )}

        {/* Store info */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="font-bold text-slate-900 mb-3 text-sm sm:text-base">About {store.name}</h2>
          {store.description && (
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {store.description}
            </p>
          )}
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
          <Link
            href={`/stores/${store.slug}/hours`}
            className="inline-flex items-center gap-1.5 mt-2 text-xs sm:text-sm text-blue-600 hover:text-blue-700 active:text-blue-800 font-medium"
          >
            📅 View regular hours
          </Link>
        </div>

        {/* Related stores in same category */}
        {sameCategory.length > 0 && (
          <div className="mb-6 sm:mb-8">
            <h2 className="font-bold text-slate-900 mb-3 sm:mb-4 text-sm sm:text-base">
              Other {store.category === "grocery" ? "Grocery & Retail" : store.category === "dining" ? "Restaurants" : store.category === "bank" ? "Banks" : store.category === "home" ? "Home & Hardware" : "Stores"} on {holiday.name}
            </h2>
            <div className="space-y-2">
              {sameCategory.slice(0, 6).map((entry) => {
                const cfg = STATUS_DISPLAY[entry.status];
                return (
                  <Link
                    key={entry.storeSlug}
                    href={`/is-${entry.storeSlug}-open-on-${holiday.slug}`}
                    className="flex items-center justify-between gap-2 px-3 sm:px-4 py-3 rounded-xl border border-slate-100 hover:border-slate-200 active:bg-slate-50 hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="font-medium text-slate-900 text-sm truncate min-w-0">
                      {entry.store.name}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold shrink-0 ${cfg.bg} ${cfg.text}`}
                    >
                      {cfg.icon}
                      {cfg.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* FAQ for SEO */}
        <section className="border-t border-slate-200/80 pt-6 sm:pt-8">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4 sm:mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-slate-50/50 rounded-xl p-4 sm:p-5 border border-slate-100/60">
              <h3 className="font-semibold text-slate-900 text-sm">
                Is {store.name} open on {holiday.name}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                {faq1Answer}
              </p>
            </div>
            <div className="bg-slate-50/50 rounded-xl p-4 sm:p-5 border border-slate-100/60">
              <h3 className="font-semibold text-slate-900 text-sm">
                What are {store.name}&apos;s hours on {holiday.name}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                {faq2Answer}
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
