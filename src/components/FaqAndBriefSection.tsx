"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, ExternalLink, Lock, Plus } from "lucide-react";
import {
  CRM_STORAGE_KEY,
  CRMLead,
  FAQS,
  INITIAL_CRM_LEADS,
  OFFER_TIERS,
  SOCIAL_LINKS,
} from "@/data/portfolio";

interface FaqAndBriefSectionProps {
  selectedTierId: string;
  prefillNote: string;
}

const PLATFORMS = ["iOS", "Android", "macOS", "App Logo + Brand"];

interface FormErrors {
  name?: string;
  contact?: string;
  appName?: string;
  platforms?: string;
  notes?: string;
}

export function FaqAndBriefSection({
  selectedTierId,
  prefillNote,
}: FaqAndBriefSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [appName, setAppName] = useState("");
  const [tierId, setTierId] = useState(selectedTierId || "flagship");
  const [platforms, setPlatforms] = useState<string[]>(["iOS"]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedTierId) {
      setTierId(selectedTierId);
    }
  }, [selectedTierId]);

  useEffect(() => {
    if (prefillNote) {
      setNotes(prefillNote);
    }
  }, [prefillNote]);

  const togglePlatform = (p: string) => {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const selectedTier =
    OFFER_TIERS.find((t) => t.id === tierId) ?? OFFER_TIERS[1];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    const c = contact.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);
    const looksLikeHandle = /^@[A-Za-z0-9_.]{2,}$/.test(c);
    if (!c) {
      next.contact = "Enter your email or @Threads / @X handle.";
    } else if (!looksLikeEmail && !looksLikeHandle) {
      next.contact = "Enter a valid email (you@app.com) or @handle.";
    }
    if (!appName.trim()) {
      next.appName = "Share your app name or category.";
    }
    if (platforms.length === 0) {
      next.platforms = "Select at least one target platform.";
    }
    if (notes.trim().length < 12) {
      next.notes = "Add at least a quick sentence on your app and style goal.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const foundErrors = validate();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length === 0) {
      try {
        const raw = window.localStorage.getItem(CRM_STORAGE_KEY);
        const existing: CRMLead[] = raw ? JSON.parse(raw) : INITIAL_CRM_LEADS;
        const newLead: CRMLead = {
          id: `lead-${Date.now()}`,
          name: name.trim(),
          contact: contact.trim(),
          appName: appName.trim(),
          tierId: selectedTier.id,
          tierName: selectedTier.name,
          valueUsd: selectedTier.priceNum,
          platforms: [...platforms],
          stage: "New",
          notes: notes.trim(),
          createdAt: new Date().toISOString().slice(0, 10),
          source: "Portfolio Brief",
        };
        window.localStorage.setItem(
          CRM_STORAGE_KEY,
          JSON.stringify([newLead, ...existing])
        );
      } catch {
        // Ignore storage quota errors
      }
      setSubmitted(true);
    }
  };

  const briefSummaryText = [
    `Artify Peter — Icon Brief`,
    `Name: ${name.trim()}`,
    `Contact: ${contact.trim()}`,
    `App / Category: ${appName.trim()}`,
    `Package: ${selectedTier.name} (${selectedTier.price})`,
    `Platforms: ${platforms.join(", ")}`,
    `Notes: ${notes.trim()}`,
  ].join("\n");

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="faq" className="border-b border-hairline bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Left: Objection-Crushing FAQ Accordion */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
            07 · Direct Answers
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-black uppercase leading-[0.96] tracking-[-0.03em] text-ink">
            NO GUESSWORK.
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-ink-muted">
            Straight answers on timelines, vector files, and how projects run without discovery calls.
          </p>

          <div className="mt-8 divide-y divide-hairline border-y border-ink/20">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                    className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-semibold text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                  >
                    <span>{item.question}</span>
                    <Plus
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-accent" : "text-ink-muted"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    hidden={!isOpen}
                    className="pb-5 pr-6 text-sm leading-[1.65] text-ink-muted sm:text-base"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Validated Async Project Brief Form */}
        <div id="brief" className="lg:col-span-7">
          <div className="border border-ink/20 bg-surface-bright p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                  08 · Start Your Project
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-black uppercase tracking-[-0.03em] text-ink">
                  ASYNC ICON BRIEF
                </h2>
              </div>
              <p className="border border-hairline bg-paper px-3 py-1.5 font-mono text-xs uppercase tracking-[0.06em] text-ink">
                3 Slots Open · Replies &lt; 12h
              </p>
            </div>

            {submitted ? (
              <div className="mt-6 space-y-6" role="status" aria-live="polite">
                <div className="border-l-2 border-accent bg-paper p-5">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Brief Ready to Send</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-black uppercase text-ink">
                    Your brief for {appName} is formatted.
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-ink-muted">
                    Copy your brief packet below and drop it directly into a Threads DM or Contra inquiry to lock your {selectedTier.name} slot with Peter—zero extra back-and-forth needed.
                  </p>
                </div>

                <pre className="overflow-x-auto border border-hairline bg-paper p-4 font-mono text-xs leading-relaxed text-ink">
                  {briefSummaryText}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-paper transition-colors hover:bg-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Brief to Clipboard</span>
                      </>
                    )}
                  </button>

                  <a
                    href={SOCIAL_LINKS.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-accent px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover"
                  >
                    <span>Send DM on Threads</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4 text-xs font-mono text-ink-muted">
                  <div className="flex gap-5">
                    <a
                      href={SOCIAL_LINKS.contra}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-ink"
                    >
                      Book via Contra
                    </a>
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-ink"
                    >
                      DM on Instagram
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer underline underline-offset-4 hover:text-ink"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink"
                    >
                      Your Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 min-h-[46px] w-full border border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-accent">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-contact"
                      className="block font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink"
                    >
                      Email or @Handle *
                    </label>
                    <input
                      id="brief-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="founder@yourapp.io or @handle"
                      aria-invalid={Boolean(errors.contact)}
                      className="mt-2 min-h-[46px] w-full border border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                    {errors.contact && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-accent">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brief-app"
                      className="block font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink"
                    >
                      App Name & Category *
                    </label>
                    <input
                      id="brief-app"
                      type="text"
                      value={appName}
                      onChange={(e) => setAppName(e.target.value)}
                      placeholder="Kite — Daily Habit Tracker"
                      aria-invalid={Boolean(errors.appName)}
                      className="mt-2 min-h-[46px] w-full border border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                    {errors.appName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-accent">
                        {errors.appName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="brief-tier"
                      className="block font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink"
                    >
                      Package Tier
                    </label>
                    <select
                      id="brief-tier"
                      value={tierId}
                      onChange={(e) => setTierId(e.target.value)}
                      className="mt-2 min-h-[46px] w-full border border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                    >
                      {OFFER_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} — {tier.price} ({tier.turnaround})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink">
                    Target Platforms *
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PLATFORMS.map((platform) => {
                      const active = platforms.includes(platform);
                      return (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => togglePlatform(platform)}
                          aria-pressed={active}
                          className={`min-h-[40px] cursor-pointer border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.05em] transition-colors ${
                            active
                              ? "border-ink bg-ink text-paper"
                              : "border-ink/25 bg-paper text-ink-muted hover:border-ink hover:text-ink"
                          }`}
                        >
                          {platform}
                        </button>
                      );
                    })}
                  </div>
                  {errors.platforms && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-accent">
                      {errors.platforms}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brief-notes"
                    className="block font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink"
                  >
                    Visual Direction & Launch Window *
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share what your app does, 1–2 icons you admire (e.g. Dova or unomu), and when you plan to ship."
                    aria-invalid={Boolean(errors.notes)}
                    className="mt-2 w-full border border-ink/25 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                  />
                  {errors.notes && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-accent">
                      {errors.notes}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-3 bg-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>Prepare & Lock Project Brief</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <p className="text-center font-mono text-[11px] text-ink-muted">
                  Also available directly on{" "}
                  <a
                    href={SOCIAL_LINKS.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-4 hover:text-accent"
                  >
                    Threads
                  </a>
                  ,{" "}
                  <a
                    href={SOCIAL_LINKS.contra}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-4 hover:text-accent"
                  >
                    Contra
                  </a>
                  , and{" "}
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-4 hover:text-accent"
                  >
                    Instagram
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
