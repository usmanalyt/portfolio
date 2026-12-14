"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layout,
  Network,
  ShieldCheck,
} from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/lib/portfolio-data";
import { computeSkillStats } from "@/lib/js/portfolio-helpers";
import { cn } from "@/lib/utils";
import { ResumeDownloadButton } from "@/components/js/ResumeDownloadButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const DOMAIN_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Languages: Code2,
  "Frontend & Mobile": Layout,
  "Backend & Databases": Database,
  "AI, Data & IoT": Cpu,
  "DevOps, Cloud & Security": ShieldCheck,
  "Infrastructure & Systems": Network,
};

export function AboutSection() {
  const [selectedDomain, setSelectedDomain] = useState<string>("All");
  const skillStats = useMemo(() => computeSkillStats(SKILL_GROUPS), []);

  const visibleGroups =
    selectedDomain === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.domain === selectedDomain);

  return (
    <section id="about" aria-labelledby="about-heading" className="kai-section">
      <div className="kai-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="kai-section-header"
        >
          <p className="kai-section-eyebrow">My Intro</p>
          <h2 id="about-heading" className="kai-section-title">
            About Me
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="kai-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-lg font-semibold text-[var(--title-color)]">
              Full-Stack, Applied AI &amp; IoT Engineering
            </h3>

            <div className="mt-4 space-y-4 text-sm leading-[1.8] text-[var(--text-color)] sm:text-[15px]">
              <p>{PROFILE.about}</p>
              <p>{PROFILE.aboutSecondary}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-color)] pt-6">
              <ResumeDownloadButton
                profile={PROFILE}
                experience={WORK_EXPERIENCE}
                projects={PROJECTS}
                education={EDUCATION}
                credentials={CREDENTIALS}
                skillGroups={SKILL_GROUPS}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="kai-card kai-card-hover rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-[var(--first-color)]">
                  24
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--title-color)]">
                  Production Deploys
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-color-light)]">
                  Lab Allocation Engine
                </p>
              </div>
              <div className="kai-card kai-card-hover rounded-2xl p-5">
                <p className="font-display text-2xl font-bold text-[var(--first-color)]">
                  100+
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--title-color)]">
                  Users Supported
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--text-color-light)]">
                  UniSIRAJ &amp; ADSPHCDA
                </p>
              </div>
            </div>

            <div className="kai-card rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--first-color)]">
                <Globe className="h-4 w-4" />
                Languages
              </div>
              <div className="mt-3.5 space-y-2.5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[var(--text-color-light)]">
                    Mother tongue(s)
                  </span>
                  <span className="font-medium text-[var(--title-color)]">
                    {LANGUAGES.native.join(", ")}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] pt-2.5">
                  <span className="text-xs text-[var(--text-color-light)]">
                    Other language(s)
                  </span>
                  <span className="font-medium text-[var(--title-color)]">
                    {LANGUAGES.other
                      .map((l) => `${l.name} (${l.level})`)
                      .join(" · ")}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-14"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <h3 className="font-display text-lg font-semibold text-[var(--title-color)]">
                Technical Skills
              </h3>
              <span className="kai-chip kai-chip--accent">
                {skillStats.totalSkills} tools · {skillStats.domainCount} domains
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["All", ...SKILL_GROUPS.map((g) => g.domain)].map((tab) => {
                const active = selectedDomain === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedDomain(tab)}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      active
                        ? "bg-[var(--first-color)] text-white"
                        : "border border-[var(--border-color)] bg-[var(--container-color)] text-[var(--text-color)] hover:border-[var(--first-color)] hover:text-[var(--first-color)]"
                    )}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleGroups.map((group) => {
              const Icon = DOMAIN_ICONS[group.domain] ?? Code2;
              return (
                <div
                  key={group.domain}
                  className="kai-card kai-card-hover rounded-2xl p-5"
                >
                  <div className="flex items-center gap-2.5 border-b border-[var(--border-color)] pb-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--first-color-soft)] text-[var(--first-color)]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h4 className="text-sm font-semibold text-[var(--title-color)]">
                      {group.domain}
                    </h4>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span key={skill} className="kai-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
