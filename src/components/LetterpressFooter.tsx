"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { PeterMark } from "./PeterMark";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LetterpressFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".footer-wordmark-anim",
          { yPercent: 25, scale: 0.96 },
          {
            yPercent: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 88%",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-clay pb-16 text-[#3E2A1C] md:pb-0"
    >
      {/* Tactile Paper Grain Overlay */}
      <div
        aria-hidden="true"
        className="grain-layer pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-multiply"
      />
      {/* Central 1px Cupboard Seam Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1px] bg-[#3E2A1C]/12 md:block"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Left Studio Ethos */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <PeterMark size={34} />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#3E2A1C]">
                @artify_peter · Est. New Delhi
              </span>
            </div>

            <p className="mt-6 max-w-[30ch] font-serif text-2xl leading-snug text-[#2E1F14] sm:text-3xl">
              Drawn on grids.
              <br />
              Built to earn the tap.
            </p>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.06em] text-[#5C4433]">
              © 2026 Artify Peter · App Icon & Visual Identity Studio
            </p>
          </div>

          {/* Right 3-Column Editorial Links (Paper Cupboard Style) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6">
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#6B503D]">
                Index
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                <li>
                  <a
                    href="#collection"
                    className="transition-colors hover:text-accent"
                  >
                    Collection
                  </a>
                </li>
                <li>
                  <a
                    href="#live-lab"
                    className="transition-colors hover:text-accent"
                  >
                    Live Home Test
                  </a>
                </li>
                <li>
                  <a
                    href="#craft"
                    className="transition-colors hover:text-accent"
                  >
                    Optical Craft
                  </a>
                </li>
                <li>
                  <a
                    href="#packages"
                    className="transition-colors hover:text-accent"
                  >
                    Packages
                  </a>
                </li>
                <li>
                  <Link
                    href="/crm"
                    className="transition-colors hover:text-accent"
                  >
                    Studio CRM
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#6B503D]">
                Channels
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                <li>
                  <a
                    href={SOCIAL_LINKS.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    Threads (@artify_peter)
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.contra}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    Contra Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    YouTube Shorts
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#6B503D]">
                Availability
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4D3728]">
                <li>30+ Startup Clients</li>
                <li>Async Worldwide</li>
                <li>Figma & Illustrator</li>
                <li>5–8 Day Turnaround</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Blind-Embossed Giant Edge-to-Edge Wordmark */}
      <div className="relative z-10 mt-14 w-full overflow-hidden px-2 pb-2 sm:mt-20">
        <p
          aria-hidden="true"
          className="footer-wordmark-anim letterpress-wordmark whitespace-nowrap text-center font-display text-[clamp(3.3rem,13.6vw,13.5rem)] font-black uppercase leading-[0.82] tracking-[-0.045em]"
        >
          ARTIFY PETER
        </p>
      </div>
    </footer>
  );
}
