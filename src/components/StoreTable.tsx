"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { StoreHoursWithInfo, StoreCategory } from "@/lib/types";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import StoreRow from "./StoreRow";
import CredibilitySummary from "./CredibilitySummary";

export default function StoreTable({
  entries,
  holidaySlug,
}: {
  entries: StoreHoursWithInfo[];
  holidaySlug: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState("");

  // Read category from URL query param
  const categoryFromUrl = searchParams.get("category") as StoreCategory | null;
  const [category, setCategory] = useState<StoreCategory | "all">(
    categoryFromUrl || "all"
  );

  // Sync URL param → state when URL changes externally
  useEffect(() => {
    const param = searchParams.get("category");
    if (param) {
      setCategory(param as StoreCategory);
    } else {
      setCategory("all");
    }
  }, [searchParams]);

  // Update URL when category changes
  const handleCategoryChange = (newCategory: StoreCategory | "all") => {
    setCategory(newCategory);
    const params = new URLSearchParams(searchParams.toString());
    if (newCategory === "all") {
      params.delete("category");
    } else {
      params.set("category", newCategory);
    }
    const query = params.toString();
    router.push(`/${holidaySlug}${query ? `?${query}` : ""}`, { scroll: false });
  };

  const filtered = entries.filter((e) => {
    const matchesSearch =
      !search ||
      e.store.name.toLowerCase().includes(search.toLowerCase()) ||
      e.storeSlug.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "all" || e.store.category === category;
    return matchesSearch && matchesCategory;
  });

  const openCount = filtered.filter((e) => e.status === "open").length;
  const closedCount = filtered.filter((e) => e.status === "closed").length;
  const reducedCount = filtered.filter((e) => e.status === "reduced").length;

  return (
    <div>
      {/* Search + Filter */}
      <div className="flex flex-col gap-4 mb-4">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter selected={category} onChange={handleCategoryChange} />
      </div>

      {/* Credibility summary */}
      <div className="mb-4">
        <CredibilitySummary entries={filtered} />
      </div>

      {/* Summary stats */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 text-sm">
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-green-50/80 rounded-lg border border-green-100/60">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="font-bold text-green-700">{openCount}</span>
          <span className="text-green-600 font-medium">Open</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-red-50/80 rounded-lg border border-red-100/60">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span className="font-bold text-red-700">{closedCount}</span>
          <span className="text-red-600 font-medium">Closed</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-amber-50/80 rounded-lg border border-amber-100/60">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span className="font-bold text-amber-700">{reducedCount}</span>
          <span className="text-amber-600 font-medium">Reduced</span>
        </div>
        <span className="text-slate-400 sm:ml-auto text-xs font-semibold w-full sm:w-auto">
          {filtered.length} stores
        </span>
      </div>

      {/* Store list */}
      <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden store-list shadow-sm">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <p className="text-slate-400 text-sm font-medium">No stores found matching your search.</p>
            <button
              onClick={() => { setSearch(""); handleCategoryChange("all"); }}
              className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-semibold"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filtered.map((e) => (
            <StoreRow key={e.storeSlug} entry={e} holidaySlug={holidaySlug} />
          ))
        )}
      </div>
    </div>
  );
}
