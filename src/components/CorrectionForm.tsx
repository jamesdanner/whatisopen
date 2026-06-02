"use client";

import { useState } from "react";
import { HoursStatus } from "@/lib/types";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function CorrectionForm({
  storeSlug,
  holidaySlug,
  onClose,
}: {
  storeSlug: string;
  holidaySlug: string;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<HoursStatus>("open");
  const [hours, setHours] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/corrections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeSlug,
          holidaySlug,
          year: 2026,
          correctStatus: status,
          correctHours: hours || undefined,
          comment: comment || undefined,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to submit correction");
      }

      setSubmitted(true);
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "correction_submitted", {
          store: storeSlug,
          holiday: holidaySlug,
          status,
        });
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-3 text-center">
        <p className="text-sm text-emerald-600 font-semibold">
          Thank you! We&apos;ll review your correction within 48 hours.
        </p>
        <button
          onClick={onClose}
          className="mt-2 text-xs text-slate-400 hover:text-slate-500 font-medium"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="py-2 space-y-3">
      <div className="flex items-center gap-2">
        <label className="text-xs text-slate-500 font-medium">Correct status:</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as HoursStatus)}
          className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:border-blue-400"
        >
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="reduced">Reduced Hours</option>
        </select>
      </div>

      <input
        type="text"
        placeholder="Correct hours (e.g. 9:00 AM - 6:00 PM)"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        className="w-full text-xs border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:border-blue-400"
      />

      <input
        type="text"
        placeholder="Optional comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full text-xs border border-slate-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:border-blue-400"
      />

      {error && <p className="text-xs text-red-500">{error}</p>}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="text-xs font-semibold bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 transition-colors"
        >
          {submitting ? "Submitting..." : "Submit correction"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-slate-400 hover:text-slate-500 font-medium"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
