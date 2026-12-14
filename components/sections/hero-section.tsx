"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Award, MapPin, Send } from "lucide-react";
import { EDUCATION, PROFILE, TYPED_ROLES } from "@/lib/portfolio-data";
import { SocialLinksRow } from "@/components/js/SocialLinksRow";
import { TypedRoleHeadline } from "@/components/js/TypedRoleHeadline";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const [imgAvailable, setImgAvailable] = useState(true);

  return (
    <section id="home" aria-label="Home" className="kai-hero">
      <div className="kai-container grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: home__data */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="space-y-6 lg:col-span-7"
        >
          <div className="space-y-2">
            <div className="kai-availability-pill">
              <span className="h-2 w-2 rounded-full bg-[var(--first-color)] animate-status-dot" />
              Open to Full-Time &amp; Remote Engineering Roles
            </div>

            <p className="pt-2 text-base font-medium text-[var(--title-color)] sm:text-lg">
              Hello, I&apos;m
            </p>

            <h1 className="kai-hero-title">
              Usman{" "}
              <span className="text-[var(--first-color)]">Abubakar</span>
            </h1>
          </div>

          <TypedRoleHeadline roles={TYPED_ROLES} />

          <p className="max-w-xl text-[15px] leading-[1.75] text-[var(--text-color)]">
            {PROFILE.about}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a href="#contact" className="kai-button px-6 py-3 text-sm">
              Contact Me
              <Send className="h-4 w-4" />
            </a>

            <a href="#projects" className="kai-button-ghost px-6 py-3 text-sm">
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div className="pt-4">
            <SocialLinksRow
              githubUrl={PROFILE.githubUrl}
              linkedinUrl={PROFILE.linkedinUrl}
              email={PROFILE.email}
              phone={PROFILE.phone}
            />
          </div>
        </motion.div>

        {/* Right: Sculpted Kai Portrait Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
          className="relative flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[360px]">
            <div className="kai-card kai-portrait-frame">
              <div className="kai-portrait-viewport flex flex-col items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 38%, var(--first-color-soft), transparent 70%)",
                  }}
                />

                {imgAvailable ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/profile.jpg"
                      alt={PROFILE.fullName}
                      onError={() => setImgAvailable(false)}
                      className="relative z-10 h-full w-full scale-[1.06] object-cover object-[50%_22%] transition-transform duration-500 hover:scale-[1.09]"
                    />
                    <div aria-hidden="true" className="kai-portrait-scrim z-10" />
                  </>
                ) : (
                  <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
                    <div
                      className="flex h-28 w-28 items-center justify-center rounded-full border-2 font-display text-3xl font-bold text-[var(--title-color)] shadow-lg"
                      style={{
                        borderColor: "var(--first-color)",
                        background:
                          "linear-gradient(145deg, var(--container-elevated), var(--body-color))",
                      }}
                    >
                      UA
                    </div>
                    <p className="font-display mt-5 text-base font-semibold text-[var(--title-color)]">
                      {PROFILE.fullName}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[var(--first-color)]">
                      {PROFILE.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-color-light)]">
                      {EDUCATION.degree}
                    </p>
                  </div>
                )}

                <div className="kai-portrait-badge-bar">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--title-color)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--first-color)]" />
                    {PROFILE.location}
                  </span>
                  <span className="kai-chip kai-chip--accent px-2 py-0.5 text-[10px]">
                    <Award className="h-3 w-3" />
                    UniSID Gold
                  </span>
                </div>
              </div>

              <div className="kai-stat-strip">
                <div className="px-2">
                  <p className="font-display text-base font-bold text-[var(--title-color)]">
                    24
                  </p>
                  <p className="mt-0.5 text-[10px] text-[var(--text-color-light)]">
                    Deploys
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-display text-base font-bold text-[var(--title-color)]">
                    100+
                  </p>
                  <p className="mt-0.5 text-[10px] text-[var(--text-color-light)]">
                    Users Served
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-display text-base font-bold text-[var(--title-color)]">
                    6+
                  </p>
                  <p className="mt-0.5 text-[10px] text-[var(--text-color-light)]">
                    Projects
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
