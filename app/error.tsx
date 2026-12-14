"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--body-color)] px-5">
      <div className="kai-card max-w-md space-y-4 rounded-2xl p-6 text-center">
        <h1 className="font-display text-lg font-semibold text-[var(--title-color)]">
          Something went wrong
        </h1>
        <p className="text-sm text-[var(--text-color)]">
          {error.message || "An unexpected error occurred while rendering this page."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="kai-button px-5 py-2.5 text-sm cursor-pointer"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
