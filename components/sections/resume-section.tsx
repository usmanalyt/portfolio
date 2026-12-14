"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, MapPin, Trophy } from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/lib/portfolio-data";
import { ExperienceTimelineCard } from "@/components/js/ExperienceTimelineCard";
import { ResumeDownloadButton } from "@/components/js/ResumeDownloadButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="kai-section"
    >
      <div className="kai-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="kai-section-header"
        >
          <p className="kai-section-eyebrow">Qualifications</p>
          <h2 id="resume-heading" className="kai-section-title">
            My Resume
          </h2>
          <div className="mt-5 flex justify-center">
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

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Work Experience */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--first-color-soft)] text-[var(--first-color)]">
                <Briefcase className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold text-[var(--title-color)]">
                Work Experience
              </h3>
            </div>

            <div className="kai-timeline space-y-5">
              {WORK_EXPERIENCE.map((item, idx) => (
                <ExperienceTimelineCard
                  key={item.id}
                  item={item}
                  isLatest={idx === 0}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Column: Education + Awards & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="space-y-8 lg:col-span-5"
          >
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--first-color-soft)] text-[var(--first-color)]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-[var(--title-color)]">
                  Education
                </h3>
              </div>

              <div className="kai-card kai-card-hover rounded-2xl p-5">
                <span className="kai-chip kai-chip--accent">
                  {EDUCATION.expectedGraduation}
                </span>
                <h4 className="font-display mt-3 text-sm font-semibold leading-snug text-[var(--title-color)] sm:text-base">
                  {EDUCATION.degree}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-color)]">
                  {EDUCATION.institution}
                </p>
                <p className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--text-color-light)]">
                  <MapPin className="h-3 w-3 text-[var(--first-color)]" />
                  {EDUCATION.location}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--first-color-soft)] text-[var(--first-color)]">
                  <Award className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-[var(--title-color)]">
                  Awards &amp; Certifications
                </h3>
              </div>

              <div className="kai-timeline space-y-4">
                {CREDENTIALS.map((cred, index) => (
                  <div
                    key={`${cred.title}-${cred.issuer}`}
                    className="kai-card kai-card-hover relative rounded-2xl p-4"
                  >
                    <span
                      aria-hidden="true"
                      className={
                        index === 0
                          ? "kai-timeline-node kai-timeline-node--active"
                          : "kai-timeline-node"
                      }
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--title-color)]">
                        {index === 0 && (
                          <Trophy className="h-3.5 w-3.5 text-[var(--first-color)]" />
                        )}
                        {cred.title}
                      </h4>
                      {cred.date && (
                        <span className="font-mono text-[11px] text-[var(--first-color)]">
                          {cred.date}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-[var(--text-color)]">
                      {cred.issuer}
                    </p>
                    {cred.note && (
                      <p className="mt-1 text-[11px] text-[var(--text-color-light)]">
                        {cred.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
