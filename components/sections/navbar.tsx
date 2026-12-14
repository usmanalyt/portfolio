"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  Printer,
  Sun,
  X,
} from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from "@/lib/portfolio-data";
import { buildResumeTextExport } from "@/lib/js/portfolio-helpers";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { ThemeAccentPicker } from "@/components/js/ThemeAccentPicker";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [exportedCv, setExportedCv] = useState(false);
  const { theme, toggleTheme, mounted } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.href.replace("#", ""))
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close drawer on Escape & prevent background scroll while open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleExportCv = () => {
    const content = buildResumeTextExport({
      profile: PROFILE,
      experience: WORK_EXPERIENCE,
      projects: PROJECTS,
      education: EDUCATION,
      credentials: CREDENTIALS,
      skillGroups: SKILL_GROUPS,
    });
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Usman_Usman_Abubakar_CV.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setExportedCv(true);
    window.setTimeout(() => setExportedCv(false), 2200);
  };

  const handlePrintResume = () => {
    setMenuOpen(false);
    window.setTimeout(() => window.print(), 220);
  };

  return (
    <>
      <header className={cn("kai-header", scrolled && "kai-header--scrolled")}>
        <div className="kai-container flex h-16 items-center justify-between lg:h-20">
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight text-[var(--title-color)] transition-opacity hover:opacity-85"
          >
            Usman<span className="text-[var(--first-color)]">.</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const active = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-sm font-medium transition-colors duration-200",
                    active
                      ? "text-[var(--first-color)]"
                      : "text-[var(--title-color)]/80 hover:text-[var(--first-color)]"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="kai-nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[var(--first-color)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeAccentPicker
              theme={theme}
              toggleTheme={toggleTheme}
              mounted={mounted}
            />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="portfolio-drawer"
              aria-label={menuOpen ? "Close menu" : "Open quick menu"}
              title="Quick Menu"
              className="kai-icon-btn"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Slide-Over Quick Menu Drawer (Desktop & Mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs"
            />
            <motion.aside
              id="portfolio-drawer"
              aria-label="Quick navigation and actions"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              className="custom-scrollbar fixed bottom-0 right-0 top-0 z-50 flex w-[min(22rem,90vw)] flex-col justify-between overflow-y-auto border-l border-[var(--border-color-strong)] bg-[var(--container-color)] p-6 shadow-2xl"
            >
              <div className="space-y-6">
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
                  <div>
                    <span className="font-display text-base font-bold text-[var(--title-color)]">
                      Usman<span className="text-[var(--first-color)]">.</span>
                    </span>
                    <p className="mt-0.5 text-[11px] text-[var(--text-color-light)]">
                      {PROFILE.title} · {PROFILE.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="kai-icon-btn h-8 w-8"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Section Navigation */}
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-color-light)]">
                    Navigation
                  </p>
                  <nav aria-label="Drawer navigation" className="flex flex-col gap-1">
                    {NAV_ITEMS.map((item) => {
                      const id = item.href.replace("#", "");
                      const active = activeId === id;
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                            active
                              ? "bg-[var(--first-color-soft)] text-[var(--first-color)]"
                              : "text-[var(--title-color)] hover:bg-[var(--container-elevated)]"
                          )}
                        >
                          <span>{item.label}</span>
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--first-color)]" />
                          )}
                        </a>
                      );
                    })}
                  </nav>
                </div>

                {/* Quick Actions */}
                <div>
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-color-light)]">
                    Quick Actions
                  </p>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={handleExportCv}
                      className="kai-button w-full justify-start px-3.5 py-2.5 text-xs"
                    >
                      {exportedCv ? (
                        <>
                          <Check className="h-4 w-4" />
                          CV Downloaded (.txt)
                        </>
                      ) : (
                        <>
                          <Download className="h-4 w-4" />
                          Export CV (.txt)
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handlePrintResume}
                      className="kai-button-ghost w-full justify-start px-3.5 py-2.5 text-xs"
                    >
                      <Printer className="h-4 w-4" />
                      Print Resume
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="kai-button-ghost w-full justify-between px-3.5 py-2.5 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        {copiedEmail ? (
                          <Check className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        <span className="truncate font-mono">
                          {copiedEmail ? "Email Copied!" : PROFILE.email}
                        </span>
                      </span>
                    </button>
                  </div>
                </div>

                {/* Direct Links */}
                <div>
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-color-light)]">
                    Connect
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-3 py-2 text-xs font-medium text-[var(--title-color)] transition hover:border-[var(--first-color)] hover:text-[var(--first-color)]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-3 py-2 text-xs font-medium text-[var(--title-color)] transition hover:border-[var(--first-color)] hover:text-[var(--first-color)]"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Linkedin className="h-3.5 w-3.5" />
                        LinkedIn
                      </span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-3 py-2 text-xs font-medium text-[var(--title-color)] transition hover:border-[var(--first-color)] hover:text-[var(--first-color)]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Email
                    </a>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-3 py-2 text-xs font-medium text-[var(--title-color)] transition hover:border-[var(--first-color)] hover:text-[var(--first-color)]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                  </div>
                </div>
              </div>

              {/* Drawer Footer: Appearance Switch */}
              <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-3.5 py-2 text-xs font-medium text-[var(--title-color)] transition hover:border-[var(--first-color)] cursor-pointer"
                >
                  <span>Appearance</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--first-color)]">
                    {mounted && theme === "light" ? (
                      <>
                        <Sun className="h-3.5 w-3.5" />
                        Light Mode
                      </>
                    ) : (
                      <>
                        <Moon className="h-3.5 w-3.5" />
                        Dark Mode
                      </>
                    )}
                  </span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
