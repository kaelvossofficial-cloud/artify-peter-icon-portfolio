"use client";

import React, { useRef } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface GuaranteeBandProps {
  onOpenBrief: () => void;
}

export function GuaranteeBand({ onOpenBrief }: GuaranteeBandProps) {
  const bandRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".guarantee-bg-parallax",
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: bandRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: bandRef }
  );

  return (
    <section
      ref={bandRef}
      className="relative overflow-hidden bg-obsidian py-24 text-white lg:py-32"
    >
      {/* Nano Banana Obsidian Architectural Visual + High-Contrast Scrim */}
      <img
        src="/assets/studio/obsidian-guarantee-bg.webp"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        className="guarantee-bg-parallax pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1117]/90 via-[#0E1117]/75 to-[#0E1117]/95"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Staging Lock Guarantee</span>
            </p>

            <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.6rem)] font-black uppercase leading-[0.94] tracking-[-0.035em] text-white">
              TEST IT ON YOUR OWN HOME SCREEN. PAY THE SECOND HALF{" "}
              <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
                only
              </em>{" "}
              WHEN YOU LOVE IT.
            </h2>

            <p className="mt-6 max-w-[56ch] text-base leading-[1.65] text-[#CBD5E1] sm:text-lg">
              You only wire a 50% deposit to reserve your sprint slot. Once concepts are refined and tested side-by-side against your category leaders on your real phone, you release the remaining 50% and unlock all master vector files.
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <button
              type="button"
              onClick={onOpenBrief}
              className="inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-3 bg-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <span>Lock Your Slot Risk-Free</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3 Guarantee Commitments */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/15 pt-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
              50 / 50 Staging Safety
            </p>
            <p className="mt-2 text-sm leading-[1.6] text-[#CBD5E1]">
              Half upfront locks your week. Final half stays in your pocket until the live phone test earns your approval.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
              100% Vector Ownership
            </p>
            <p className="mt-2 text-sm leading-[1.6] text-[#CBD5E1]">
              You own the Figma source, Adobe Illustrator .ai file, SVG masters, and every App Store and Play Store size.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">
              Zero Discovery Calls
            </p>
            <p className="mt-2 text-sm leading-[1.6] text-[#CBD5E1]">
              Direct communication with Peter in New Delhi via clean visual boards—fast cycles without calendar clutter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
