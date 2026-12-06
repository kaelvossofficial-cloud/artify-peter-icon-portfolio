"use client";

import React from "react";
import { PROCESS_STEPS } from "@/data/portfolio";

export function ProcessSection() {
  return (
    <section className="border-b border-hairline bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              06 · Zero-Friction Async Workflow
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              BRIEF TODAY. SHIP THIS WEEK.
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
            Zero Discovery Calls · Direct Designer Execution
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/15">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.num}
              className={
                idx === 0
                  ? "md:pr-8 lg:pr-10"
                  : idx === 1
                  ? "md:px-8 lg:px-10"
                  : "md:pl-8 lg:pl-10"
              }
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-6xl font-black leading-none tracking-[-0.04em] text-ink/15">
                  {step.num}
                </span>
                <span className="border border-ink/20 bg-paper px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink">
                  {step.timing}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-[1.6] text-ink-muted">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
