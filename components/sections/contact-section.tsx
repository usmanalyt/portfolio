"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";
import { validateContactForm } from "@/lib/js/portfolio-helpers";
import type { ContactPayload } from "@/types/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
  "b4a2e82a-176a-4daa-b152-345025169724";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface Web3FormsResult {
  success?: boolean;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<ContactPayload>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorDetail, setErrorDetail] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { valid, errors: nextErrors, sanitized } = validateContactForm(form);
    setErrors(nextErrors);
    if (!valid) return;

    setStatus("sending");
    setErrorDetail("");

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("subject", `New Portfolio Message from ${sanitized.name}`);
      formData.append("from_name", "Usman Abubakar Portfolio");
      formData.append("name", sanitized.name);
      formData.append("email", sanitized.email);
      formData.append("replyto", sanitized.email);
      formData.append("message", sanitized.message);
      formData.append("botcheck", "");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => ({}))) as Web3FormsResult;

      if (!response.ok || !data.success) {
        setErrorDetail(data.message || "");
        setStatus("error");
        return;
      }

      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-6">
        {/* Centered Kai Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--first-color)]">
            Get In Touch
          </p>
          <h2
            id="contact-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--title-color)] sm:text-4xl"
          >
            Contact Me
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Direct Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="space-y-4 lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-[var(--text-color)]">
              {PROFILE.availability}. Reach out directly or send a message using the form.
            </p>

            <div className="kai-card flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--first-color-soft)] text-[var(--first-color)]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-color-light)]">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-[var(--title-color)] hover:text-[var(--first-color)]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--body-color)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-color)] transition hover:border-[var(--first-color)] hover:text-[var(--first-color)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="kai-card kai-card-hover flex items-center gap-3.5 rounded-2xl p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--first-color-soft)] text-[var(--first-color)]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[var(--text-color-light)]">Phone</p>
                <p className="text-sm font-semibold text-[var(--title-color)]">
                  {PROFILE.phone}
                </p>
              </div>
            </a>

            <div className="kai-card flex items-center gap-3.5 rounded-2xl p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--first-color-soft)] text-[var(--first-color)]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[var(--text-color-light)]">Location</p>
                <p className="text-sm font-semibold text-[var(--title-color)]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kai-button-ghost px-4 py-2 text-xs"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kai-button-ghost px-4 py-2 text-xs"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right: Kai Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            onSubmit={handleSubmit}
            noValidate
            className="kai-card space-y-4 rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[var(--title-color)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name)
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    if (status !== "idle") setStatus("idle");
                  }}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-4 py-3 text-sm text-[var(--title-color)] placeholder:text-[var(--text-color-light)] transition-colors focus:border-[var(--first-color)] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-[var(--title-color)]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    if (status !== "idle") setStatus("idle");
                  }}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-4 py-3 text-sm text-[var(--title-color)] placeholder:text-[var(--text-color-light)] transition-colors focus:border-[var(--first-color)] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[var(--title-color)]"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  if (status !== "idle") setStatus("idle");
                }}
                aria-invalid={Boolean(errors.message)}
                placeholder="Write your message..."
                className="w-full resize-none rounded-xl border border-[var(--border-color)] bg-[var(--body-color)] px-4 py-3 text-sm text-[var(--title-color)] placeholder:text-[var(--text-color-light)] transition-colors focus:border-[var(--first-color)] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="kai-button px-7 py-3 text-sm disabled:opacity-60 cursor-pointer"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {status === "sent" && (
                <p
                  role="status"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500"
                >
                  <Check className="h-4 w-4" />
                  Message sent successfully!
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-xs text-rose-500">
                  {errorDetail || `Could not send right now. Please email ${PROFILE.email}.`}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
