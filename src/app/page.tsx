import { getHolidays } from "@/lib/getHolidayHours";
import HolidayCard from "@/components/HolidayCard";

// Revalidate daily so countdowns and upcoming/past grouping stay current
export const revalidate = 86400;

function getCountdown(dateDisplay: string): string {
  const target = new Date(dateDisplay);
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return "Today";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 1) return "Tomorrow";
  return `${days} days away`;
}

export default function HomePage() {
  const holidays = getHolidays();

  const upcoming = holidays.filter((h) => {
    const d = new Date(h.dateDisplay);
    return d >= new Date(new Date().toDateString());
  });

  const past = holidays.filter((h) => {
    const d = new Date(h.dateDisplay);
    return d < new Date(new Date().toDateString());
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      {/* Archive notice */}
      <div className="mt-4 rounded-lg border border-amber-200/70 bg-amber-50/80 px-4 py-3 text-xs sm:text-sm text-amber-800">
        <strong className="font-semibold">Notice:</strong> This site is no longer actively maintained. Store hours were last reviewed in September 2026 — always confirm with the store before visiting.
      </div>
      {/* Hero */}
      <section className="relative py-12 sm:py-24 text-center hero-gradient hero-grid">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm text-blue-700 rounded-full px-3 sm:px-4 py-1.5 text-xs font-semibold mb-6 sm:mb-8 badge-shadow border border-blue-100/60">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 status-dot-pulse" />
            Updated for {new Date().getFullYear()}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            What&apos;s Open on{" "}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Holidays
            </span>
            ?
          </h1>
          <p className="mt-4 sm:mt-5 text-base sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Check store and restaurant hours for every major U.S. holiday.
            <span className="text-slate-400"> One search replaces ten.</span>
          </p>

          {/* Quick jump for next holiday */}
          {upcoming.length > 0 && (
            <div className="mt-6 sm:mt-8">
              <a
                href={`/${upcoming[0].slug}`}
                className="inline-flex items-center gap-2 bg-slate-900 text-white rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold hover:bg-slate-800 active:bg-slate-700 transition-colors shadow-lg shadow-slate-900/10"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 status-dot-pulse" />
                <span className="truncate">Next: {upcoming[0].name} — {getCountdown(upcoming[0].dateDisplay)}</span>
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Upcoming holidays */}
      {upcoming.length > 0 && (
        <section className="mb-12 sm:mb-16 mt-4">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Upcoming Holidays
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Plan ahead for store hours
              </p>
            </div>
            <span className="text-xs text-slate-400 font-semibold bg-slate-50 px-2.5 py-1 rounded-full">
              {upcoming.length} holidays
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 stagger-children">
            {upcoming.map((holiday) => (
              <HolidayCard key={holiday.slug} holiday={holiday} countdown={getCountdown(holiday.dateDisplay)} />
            ))}
          </div>
        </section>
      )}

      {/* Past holidays */}
      {past.length > 0 && (
        <section className="mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Past Holidays
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Reference hours from previous dates
              </p>
            </div>
            <span className="text-xs text-slate-400 font-semibold bg-slate-50 px-2.5 py-1 rounded-full">
              {past.length} holidays
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {past.map((holiday) => (
              <HolidayCard key={holiday.slug} holiday={holiday} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
