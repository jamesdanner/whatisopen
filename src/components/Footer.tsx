export default function Footer() {
  return (
    <footer className="border-t border-slate-200/60 mt-20 bg-slate-50/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-sm">
          <div>
            <h3 className="font-extrabold text-slate-900 mb-3">
              WhatIsOpen<span className="text-blue-600">.today</span>
            </h3>
            <p className="text-slate-400 leading-relaxed">
              Check store and restaurant hours for every major U.S. holiday. One search replaces ten.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-3">Holidays</h3>
            <ul className="space-y-2.5 sm:space-y-2">
              <li>
                <a href="/memorial-day" className="text-slate-500 hover:text-blue-600 active:text-blue-700 transition-colors font-medium py-0.5 inline-block">
                  Memorial Day
                </a>
              </li>
              <li>
                <a href="/independence-day" className="text-slate-500 hover:text-blue-600 active:text-blue-700 transition-colors font-medium py-0.5 inline-block">
                  Independence Day
                </a>
              </li>
              <li>
                <a href="/thanksgiving" className="text-slate-500 hover:text-blue-600 active:text-blue-700 transition-colors font-medium py-0.5 inline-block">
                  Thanksgiving
                </a>
              </li>
              <li>
                <a href="/christmas" className="text-slate-500 hover:text-blue-600 active:text-blue-700 transition-colors font-medium py-0.5 inline-block">
                  Christmas
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-3">Disclaimer</h3>
            <p className="text-slate-400 leading-relaxed">
              Hours may vary by location. Always confirm with your local store
              before visiting. This project is no longer actively maintained — hours shown here were last reviewed in September 2026 and may be out of date.
            </p>
          </div>
        </div>
        <div className="mt-6 sm:mt-8 pt-5 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-xs text-slate-400">
          <span className="font-medium">&copy; {new Date().getFullYear()} WhatIsOpen.today</span>
          <div className="flex items-center gap-3 font-medium">
            <span>Store hours for U.S. holidays</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span>Archived — no longer updated</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
