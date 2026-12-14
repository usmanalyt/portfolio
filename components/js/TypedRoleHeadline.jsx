"use client";

import React, { useEffect, useState } from "react";
import { resolveArticle } from "@/lib/js/portfolio-helpers";

/**
 * React.js (.jsx) Animated Typing Profession Headline
 * Recreates Bedimcode Kai's Typed.js rotating role banner with grammatical
 * article matching ("a" vs "an") and reduced-motion awareness.
 */
export function TypedRoleHeadline({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayed(roles[0] ?? "");
      return undefined;
    }

    const current = roles[roleIndex] ?? "";
    let delay = deleting ? 36 : 68;

    if (!deleting && displayed === current) {
      delay = 1900;
    } else if (deleting && displayed === "") {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1));
        } else {
          setDeleting(true);
        }
      } else if (displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayed, deleting, roleIndex, roles]);

  const activeWord = displayed || roles[roleIndex] || "";
  const article = resolveArticle(activeWord);

  return (
    <div
      aria-live="polite"
      className="flex min-h-[32px] items-center gap-1.5 text-lg font-semibold text-[var(--title-color)] sm:text-xl"
    >
      <span className="text-[var(--text-color)]">I&apos;m {article}</span>
      <span className="text-[var(--first-color)]">{displayed}</span>
      <span
        aria-hidden="true"
        className="inline-block h-5 w-[2.5px] bg-[var(--first-color)] animate-caret"
      />
    </div>
  );
}
