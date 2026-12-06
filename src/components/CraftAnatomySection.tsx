"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ANATOMY_STANDARDS = [
  {
    num: "01",
    title: "Continuous Superellipse Grids",
    body: "Every curve anchors to Apple's G2 continuous corner geometry so symbols sit in harmony inside native squircles—never awkward inner boxes.",
  },
  {
    num: "02",
    title: "20px to 1024px Optical Check",
    body: "Paths are simplified until the core silhouette stays sharp in Spotlight search rows while retaining crisp tactile depth at 1024px.",
  },
  {
    num: "03",
    title: "iOS 18 Light / Dark / Tinted Parity",
    body: "Foreground luminance and inner bevel planes are engineered for automatic light, dark, and tinted icon theming without flat muddiness.",
  },
  {
    num: "04",
    title: "Production-Ready Engineering Handoff",
    body: "Delivered with clean Figma master layers, Adobe Illustrator masters, SVG vectors, and ready-to-drop Xcode and Play Store adaptive assets.",
  },
];

export function CraftAnatomySection() {
  const craftRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".craft-parallax-img",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".craft-parallax-wrap",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: craftRef }
  );

  return (
    <section
      id="craft"
      ref={craftRef}
      className="border-b border-hairline bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Studio Drafting Desk Photo + Real Construction Wireframe Overlay */}
          <div className="lg:col-span-6">
            <div className="craft-parallax-wrap relative aspect-[4/3] overflow-hidden border border-hairline bg-surface">
              <img
                src="/assets/studio/studio-craft-desk.webp"
                alt="Drafting desk with continuous squircle geometric construction grid, brushed compass dividers, and stylus"
                width={1376}
                height={768}
                className="craft-parallax-img h-[112%] w-full object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 border border-hairline bg-surface p-4 sm:grid-cols-12 sm:items-center">
              <div className="overflow-hidden border border-hairline bg-[#0E1117] sm:col-span-5">
                <img
                  src="/assets/work/shoe-grid.webp"
                  alt="Artify Peter red optical superellipse vector construction wireframe"
                  width={300}
                  height={223}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 sm:pl-2">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
                  Real Vector Construction
                </p>
                <p className="mt-1.5 text-sm leading-[1.6] text-ink">
                  Drawn from raw circle intersections and diagonal tangents in Figma and Illustrator—zero auto-traced shortcuts or fuzzy AI renders.
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Breakdown */}
          <div className="lg:col-span-6 lg:pl-8">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              04 · Optical Construction Standard
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-black uppercase leading-[0.94] tracking-[-0.035em] text-ink">
              MINIMAL BY DESIGN.{" "}
              <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
                Meaningful
              </em>{" "}
              IN DETAIL.
            </h2>

            <div className="mt-10 divide-y divide-hairline border-y border-ink/20">
              {ANATOMY_STANDARDS.map((item) => (
                <div
                  key={item.num}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="font-mono text-xs font-medium tracking-[0.08em] text-accent sm:col-span-2 sm:pt-1">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-extrabold uppercase tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.6] text-ink-muted sm:text-base">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
