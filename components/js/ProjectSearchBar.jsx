"use client";

import React from "react";
import { Search, X } from "lucide-react";

/**
 * Interactive React.js (.jsx) live search and category filter bar
 * for Usman's Selected Engineering Projects section.
 */
export function ProjectSearchBar({
  categories,
  activeCategory,
  onCategoryChange,
  query,
  onQueryChange,
  resultCount,
  totalCount,
}) {
  return (
    <div className="mt-7 flex flex-col items-center gap-4">
      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="inline-flex flex-wrap justify-center gap-2"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
              className={
                isActive
                  ? "rounded-xl bg-[var(--first-color)] px-4 py-2 text-xs font-semibold text-white shadow-md transition-all cursor-pointer"
                  : "rounded-xl border border-[var(--border-color)] bg-[var(--container-color)] px-4 py-2 text-xs font-semibold text-[var(--text-color)] transition-all hover:border-[var(--first-color)] hover:text-[var(--first-color)] cursor-pointer"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Live Keyword / Tech Search Input */}
      <div className="relative w-full max-w-md">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-color-light)]"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search projects by tech (TypeScript, LangChain, Java, IoT...)"
          aria-label="Search projects by technology or keyword"
          className="kai-input py-2.5 pl-10 pr-20 text-xs sm:text-sm"
        />
        <div className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="Clear project search"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[var(--text-color-light)] transition-colors hover:bg-[var(--container-elevated)] hover:text-[var(--title-color)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <span className="rounded-md bg-[var(--first-color-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--first-color)]">
            {resultCount}/{totalCount}
          </span>
        </div>
      </div>
    </div>
  );
}
