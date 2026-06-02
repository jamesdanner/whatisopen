import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200/60 shadow-sm shadow-slate-100/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-2"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-sm shadow-blue-600/20 shrink-0">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <span className="hidden xs:inline">
            WhatIsOpen<span className="text-blue-600">.today</span>
          </span>
          <span className="xs:hidden text-blue-600 font-bold">WIO</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4 text-sm">
          <Link
            href="/"
            className="text-slate-500 hover:text-slate-900 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-slate-50 active:bg-slate-100"
          >
            Holidays
          </Link>
          <a
            href="https://twitter.com/whatisopentoday"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on X (Twitter)"
            className="text-slate-400 hover:text-slate-900 transition-colors p-2 rounded-lg hover:bg-slate-50 active:bg-slate-100"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}
