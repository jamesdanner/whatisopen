"use client";

import { useState } from "react";
import CorrectionForm from "./CorrectionForm";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function FeedbackButton({
  storeSlug,
  holidaySlug,
}: {
  storeSlug: string;
  holidaySlug: string;
}) {
  const [voted, setVoted] = useState<"up" | "down" | null>(null);
  const [showCorrection, setShowCorrection] = useState(false);

  const handleUpvote = () => {
    setVoted("up");
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "feedback", {
        store: storeSlug,
        holiday: holidaySlug,
        direction: "up",
      });
    }
  };

  const handleDownvote = () => {
    setVoted("down");
    setShowCorrection(true);
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "feedback", {
        store: storeSlug,
        holiday: holidaySlug,
        direction: "down",
      });
    }
  };

  if (voted === "up") {
    return <span className="text-xs text-slate-400 font-semibold">Thanks!</span>;
  }

  if (showCorrection) {
    return (
      <CorrectionForm
        storeSlug={storeSlug}
        holidaySlug={holidaySlug}
        onClose={() => setShowCorrection(false)}
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
      <span className="font-medium hidden sm:inline">Accurate?</span>
      <button
        onClick={handleUpvote}
        className="p-1.5 rounded-md hover:bg-green-50 active:bg-green-100 hover:text-green-600 transition-colors"
        aria-label="Yes, accurate"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </button>
      <button
        onClick={handleDownvote}
        className="p-1.5 rounded-md hover:bg-red-50 active:bg-red-100 hover:text-red-600 transition-colors"
        aria-label="No, inaccurate"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}
