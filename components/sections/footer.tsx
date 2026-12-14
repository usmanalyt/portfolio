import React from "react";
import { NAV_ITEMS, PROFILE } from "@/lib/portfolio-data";
import { ScrollUpButton } from "@/components/js/ScrollUpButton";
import { SocialLinksRow } from "@/components/js/SocialLinksRow";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="kai-footer">
        <div className="kai-container flex flex-col items-center gap-6 py-12 text-center">
          <a
            href="#home"
            className="font-display text-2xl font-bold tracking-tight text-[var(--title-color)]"
          >
            Usman<span className="text-[var(--first-color)]">.</span>
          </a>

          <ul className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[var(--text-color)]">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-[var(--first-color)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <SocialLinksRow
            githubUrl={PROFILE.githubUrl}
            linkedinUrl={PROFILE.linkedinUrl}
            email={PROFILE.email}
            label=""
            showPhone={false}
          />

          <p className="text-xs text-[var(--text-color-light)]">
            © {year} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>
      </footer>

      <ScrollUpButton />
    </>
  );
}
