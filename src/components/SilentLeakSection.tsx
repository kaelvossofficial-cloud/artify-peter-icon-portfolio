"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SILENT_LEAKS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SilentLeakSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".leak-item", {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="border-b border-hairline bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              01 · Why Icons Lose Clicks
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,4rem)] font-black uppercase leading-[0.95] tracking-[-0.035em] text-ink">
              YOUR ICON LOSES HALF ITS TAPS{" "}
              <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
                before
              </em>{" "}
              ANYONE READS A WORD.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="max-w-[42ch] text-base leading-[1.6] text-ink-muted">
              Users decide whether an app feels trustworthy in under 200 milliseconds on a crowded search list. Weak silhouettes burn ad spend silently.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-ink/20 pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-hairline">
          {SILENT_LEAKS.map((item, i) => (
            <article
              key={item.num}
              className={`leak-item ${
                i === 0
                  ? "md:pr-8 lg:pr-10"
                  : i === 1
                  ? "md:px-8 lg:px-10"
                  : "md:pl-8 lg:pl-10"
              }`}
            >
              <span className="font-mono text-xs font-medium tracking-[0.08em] text-accent">
                {item.num}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-base leading-[1.65] text-ink-muted">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
