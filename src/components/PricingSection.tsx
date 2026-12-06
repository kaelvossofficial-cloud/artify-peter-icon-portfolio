"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { OFFER_TIERS, OfferTier } from "@/data/portfolio";

interface PricingSectionProps {
  onSelectTier: (tier: OfferTier) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  const [mobileTierId, setMobileTierId] = useState<string>("flagship");

  const activeMobileTier =
    OFFER_TIERS.find((t) => t.id === mobileTierId) ?? OFFER_TIERS[1];

  const renderCard = (tier: OfferTier) => {
    const isFeatured = Boolean(tier.featured);
    return (
      <article
        key={tier.id}
        className={`flex flex-col justify-between border p-6 sm:p-8 ${
          isFeatured
            ? "border-ink bg-obsidian text-white"
            : "border-ink/20 bg-surface text-ink"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-current/15 pb-4">
            <span
              className={`font-mono text-xs font-medium uppercase tracking-[0.08em] ${
                isFeatured ? "text-accent" : "text-ink-muted"
              }`}
            >
              {tier.index} · {tier.turnaround}
            </span>
            {isFeatured && (
              <span className="border border-white/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white">
                Most Chosen
              </span>
            )}
          </div>

          <h3 className="mt-5 font-display text-2xl font-black uppercase tracking-[-0.02em]">
            {tier.name}
          </h3>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-5xl font-black tracking-[-0.03em]">
              {tier.price}
            </span>
            <span
              className={`font-mono text-xs ${
                isFeatured ? "text-white/70" : "text-ink-muted"
              }`}
            >
              USD fixed
            </span>
          </div>

          <p
            className={`mt-1.5 font-mono text-xs ${
              isFeatured ? "text-white/75" : "text-ink-muted"
            }`}
          >
            {tier.splitNote}
          </p>

          <p
            className={`mt-5 border-l-2 border-accent pl-3.5 text-sm leading-[1.55] ${
              isFeatured ? "text-white/85" : "text-ink"
            }`}
          >
            <strong className="font-semibold">Best for:</strong> {tier.bestFor}
          </p>

          <ul className="mt-6 space-y-3 border-t border-current/15 pt-6 text-sm">
            {tier.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className={isFeatured ? "text-white/90" : "text-ink-muted"}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => onSelectTier(tier)}
          className={`mt-8 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.07em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            isFeatured
              ? "bg-accent text-white hover:bg-accent-hover"
              : "bg-ink text-paper hover:bg-accent"
          }`}
        >
          <span>{tier.ctaLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </article>
    );
  };

  return (
    <section
      id="packages"
      className="border-b border-hairline bg-paper py-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 border-b border-ink/15 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              05 · Clear Fixed-Scope Packages
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-black uppercase leading-[0.94] tracking-[-0.035em] text-ink">
              PICK YOUR{" "}
              <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
                Icon
              </em>{" "}
              PACKAGE. ZERO RETAINER BLOAT.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-base leading-[1.6] text-ink-muted">
              Fixed scope, transparent pricing, and 50/50 payment protection. You hold the second half until the finished icon passes inspection on your own device.
            </p>
          </div>
        </div>

        {/* Mobile Interactive Tabbed Tier Switcher (Prevents endless vertical stacking) */}
        <div className="mt-8 lg:hidden">
          <div
            role="tablist"
            aria-label="Compare icon packages"
            className="grid grid-cols-3 border border-ink/20 bg-paper"
          >
            {OFFER_TIERS.map((tier, idx) => {
              const active = tier.id === mobileTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTierId(tier.id)}
                  className={`flex min-h-[54px] cursor-pointer flex-col items-center justify-center px-2 py-2 text-center transition-colors ${
                    idx > 0 ? "border-l border-ink/15" : ""
                  } ${
                    active ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em]">
                    {tier.id === "sprint"
                      ? "Sprint"
                      : tier.id === "flagship"
                      ? "Flagship"
                      : "Brand Kit"}
                  </span>
                  <span className="mt-0.5 font-display text-base font-black">
                    {tier.price}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4">{renderCard(activeMobileTier)}</div>
        </div>

        {/* Desktop 3-Column Offer Stack */}
        <div className="mt-12 hidden grid-cols-3 gap-6 lg:grid">
          {OFFER_TIERS.map((tier) => renderCard(tier))}
        </div>
      </div>
    </section>
  );
}
