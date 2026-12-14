"use client";

import React from "react";
import { MapPin } from "lucide-react";

/**
 * React.js (.jsx) Experience Timeline Card used inside the Kai Resume section.
 */
export function ExperienceTimelineCard({ item, isLatest = false }) {
  return (
    <article className="kai-card kai-card-hover relative rounded-2xl p-5">
      <span
        aria-hidden="true"
        className={
          isLatest
            ? "kai-timeline-node kai-timeline-node--active"
            : "kai-timeline-node"
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="kai-chip kai-chip--accent">{item.period}</span>
        {item.location && (
          <span className="inline-flex items-center gap-1 text-xs text-[var(--text-color-light)]">
            <MapPin className="h-3 w-3" />
            {item.location}
          </span>
        )}
      </div>

      <h4 className="font-display mt-3 text-sm font-semibold text-[var(--title-color)] sm:text-base">
        {item.role}
      </h4>
      <p className="mt-0.5 text-xs font-semibold text-[var(--text-color)]">
        {item.organization}
      </p>

      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-color)] sm:text-[13px]">
        {item.highlights.map((bullet) => (
          <li key={bullet} className="flex gap-2">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--first-color)]"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
