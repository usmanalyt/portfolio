import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--body-color)] px-5">
      <div className="kai-card max-w-md space-y-4 rounded-2xl p-6 text-center">
        <p className="font-mono text-xs font-semibold text-[var(--first-color)]">
          404
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--title-color)]">
          Page not found
        </h1>
        <p className="text-sm text-[var(--text-color)]">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="kai-button px-5 py-2.5 text-sm">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
