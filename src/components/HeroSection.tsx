"use client";

import React, { useRef } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { IconProject, PROJECTS } from "@/data/portfolio";
import { PeterMark } from "./PeterMark";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  onSelectProject: (project: IconProject) => void;
  onOpenBrief: () => void;
}

type MosaicCell =
  | { kind: "project"; project: IconProject; image: string; label: string }
  | { kind: "studio"; image: string; label: string }
  | { kind: "swatch"; bg: string; fg: string; code: string; caption: string };

export function HeroSection({ onSelectProject, onOpenBrief }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-line-inner", {
          yPercent: 105,
          duration: 0.78,
          stagger: 0.085,
          ease: "power4.out",
          clearProps: "transform",
        });

        gsap.from(".hero-fade-in", {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.16,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.to(".hero-mosaic-parallax", {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    },
    { scope: heroRef }
  );

  const byId = (id: string) => PROJECTS.find((p) => p.id === id)!;

  const col1: MosaicCell[] = [
    {
      kind: "swatch",
      bg: "#D94426",
      fg: "#FFFFFF",
      code: "01",
      caption: "OPTICAL GRID",
    },
    {
      kind: "project",
      project: byId("unomu"),
      image: "/assets/studio-work/unomu-studio.webp",
      label: "unomu Shipping",
    },
    {
      kind: "project",
      project: byId("dova"),
      image: "/assets/studio-work/dova-studio.webp",
      label: "Dova Messaging",
    },
    {
      kind: "studio",
      image: "/assets/studio/editorial-sculpture-tile.webp",
      label: "Material Depth Study",
    },
  ];

  const col2: MosaicCell[] = [
    {
      kind: "project",
      project: byId("fubo"),
      image: "/assets/studio-work/fubo-studio.webp",
      label: "Fubo Arena",
    },
    {
      kind: "swatch",
      bg: "#111318",
      fg: "#F6F4EE",
      code: "1024PX",
      caption: "VECTOR MASTER",
    },
    {
      kind: "project",
      project: byId("ai-wave"),
      image: "/assets/studio-work/ai-studio.webp",
      label: "Synapse AI",
    },
    {
      kind: "project",
      project: byId("productivity"),
      image: "/assets/studio-work/leaf-studio.webp",
      label: "Leaf Focus",
    },
  ];

  const col3: MosaicCell[] = [
    {
      kind: "project",
      project: byId("social-swoosh"),
      image: "/assets/studio-work/zeta-studio.webp",
      label: "Zeta Social",
    },
    {
      kind: "project",
      project: byId("meditation"),
      image: "/assets/studio-work/still-studio.webp",
      label: "Still Meditation",
    },
    {
      kind: "swatch",
      bg: "#ECE9E0",
      fg: "#111318",
      code: "iOS 18",
      caption: "LIGHT + DARK",
    },
    {
      kind: "project",
      project: byId("pluxi"),
      image: "/assets/studio-work/pluxi-studio.webp",
      label: "Pluxi Puzzle",
    },
  ];

  const mobileDeckProjects = [
    byId("dova"),
    byId("unomu"),
    byId("fubo"),
    byId("productivity"),
    byId("ai-wave"),
    byId("social-swoosh"),
  ];

  const renderCell = (cell: MosaicCell, key: string) => {
    if (cell.kind === "swatch") {
      return (
        <div
          key={key}
          style={{ backgroundColor: cell.bg, color: cell.fg }}
          className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border border-ink/10 p-4"
        >
          <div className="grain-layer pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
              {cell.code}
            </span>
            {cell.bg === "#111318" && <PeterMark size={22} inverted />}
          </div>
          <p className="relative font-display text-lg font-extrabold uppercase leading-none tracking-[-0.02em]">
            {cell.caption}
          </p>
        </div>
      );
    }

    if (cell.kind === "studio") {
      return (
        <div
          key={key}
          className="relative aspect-[4/5] w-full overflow-hidden border border-ink/10 bg-surface"
        >
          <img
            src={cell.image}
            alt={cell.label}
            width={400}
            height={500}
            className="h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <button
        key={key}
        type="button"
        onClick={() => onSelectProject(cell.project)}
        aria-label={`Inspect ${cell.label} app icon project`}
        className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden border border-ink/10 bg-[#0E1117] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <img
          src={cell.image}
          alt={cell.label}
          width={400}
          height={500}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <span className="absolute bottom-0 left-0 bg-paper px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink opacity-95 transition-colors group-hover:bg-accent group-hover:text-white">
          {cell.project.appName}
        </span>
      </button>
    );
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative border-b border-hairline bg-paper"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-5 pb-10 pt-7 sm:px-8 lg:min-h-[calc(100svh-64px)] lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-10">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between lg:col-span-6 lg:pr-4">
          <div>
            <p className="hero-fade-in mb-4 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              <span className="inline-block h-[1px] w-7 bg-ink" aria-hidden="true" />
              <span>App Icon & Logo Designer · New Delhi · 30+ Startups</span>
            </p>

            <h1 className="font-display text-[clamp(3.1rem,7vw,6.15rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] text-ink">
              <span className="block overflow-hidden">
                <span className="hero-line-inner block">APP ICONS</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line-inner block">THAT EARN</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line-inner block">
                  THE{" "}
                  <em className="font-serif text-[1.08em] font-normal italic normal-case tracking-[-0.02em] text-accent">
                    Tap.
                  </em>
                </span>
              </span>
            </h1>

            <p className="hero-fade-in mt-5 max-w-[46ch] text-base leading-[1.6] text-ink-muted sm:text-lg">
              Minimal by design, sharp at 60 pixels. Hand-drawn vector icons for iOS, Android, and macOS startups ready to win the split-second glance.
            </p>

            <div className="hero-fade-in mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3 bg-accent px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-auto"
              >
                <span>Book Your Icon Slot</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#collection"
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 border border-ink/25 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.05em] text-ink transition-colors duration-200 hover:border-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-auto"
              >
                <span>Inspect 09 Icons</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Mobile Psychological Trust Strip */}
            <div className="hero-fade-in mt-5 flex items-center gap-3 border-t border-hairline pt-4 lg:hidden">
              <img
                src="/assets/work/avatar-peter.webp"
                alt="Artify Peter avatar"
                width={32}
                height={32}
                className="h-8 w-8 rounded-full border border-ink/20 object-cover"
              />
              <p className="font-mono text-[11px] leading-snug text-ink-muted">
                <strong className="font-semibold text-ink">30+ founders</strong> ·{" "}
                50/50 phone-approval guarantee
              </p>
            </div>
          </div>

          {/* Hairline Ledger Proof Strip */}
          <dl className="hero-fade-in mt-7 grid grid-cols-3 divide-x divide-hairline border-t border-hairline pt-5 lg:mt-9">
            <div className="flex flex-col justify-between pr-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                Clients Served
              </dt>
              <dd className="mt-1 font-display text-2xl font-black tracking-[-0.02em] text-ink sm:text-3xl">
                30+
              </dd>
            </div>
            <div className="flex flex-col justify-between px-3 sm:px-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                Brazil Top Charts
              </dt>
              <dd className="mt-1 font-display text-2xl font-black tracking-[-0.02em] text-ink sm:text-3xl">
                #1
              </dd>
            </div>
            <div className="flex flex-col justify-between pl-3 sm:pl-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                Async Sprint
              </dt>
              <dd className="mt-1 font-display text-2xl font-black tracking-[-0.02em] text-ink sm:text-3xl">
                5 Days
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Atrium-Inspired 3-Column Counter-Scrolling Mosaic */}
        <div className="lg:col-span-6">
          {/* Desktop Vertical Counter-Scrolling Stage */}
          <div
            aria-label="Shipped app icon showcase mosaic"
            className="mosaic-stage relative hidden h-[560px] overflow-hidden border border-hairline bg-surface p-3 lg:block xl:h-[640px]"
          >
            <div className="hero-mosaic-parallax grid h-full grid-cols-3 gap-3">
              <div className="overflow-hidden">
                <div className="mosaic-track-up flex flex-col gap-3">
                  {col1.map((c, idx) => renderCell(c, `c1a-${idx}`))}
                  {col1.map((c, idx) => renderCell(c, `c1b-${idx}`))}
                </div>
              </div>

              <div className="overflow-hidden">
                <div className="mosaic-track-down flex flex-col gap-3">
                  {col2.map((c, idx) => renderCell(c, `c2a-${idx}`))}
                  {col2.map((c, idx) => renderCell(c, `c2b-${idx}`))}
                </div>
              </div>

              <div className="overflow-hidden">
                <div className="mosaic-track-up flex flex-col gap-3">
                  {col3.map((c, idx) => renderCell(c, `c3a-${idx}`))}
                  {col3.map((c, idx) => renderCell(c, `c3b-${idx}`))}
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-surface via-surface/50 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface via-surface/50 to-transparent"
            />
          </div>

          {/* Mobile Redesigned Horizontal Snap-Scroll Icon Deck */}
          <div className="lg:hidden">
            <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              <span>Studio Plates · 01–06</span>
              <span className="inline-flex items-center gap-1 text-accent">
                <span>Swipe to inspect</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>

            <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1">
              {mobileDeckProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.appName} studio icon`}
                  className="group relative w-[64vw] max-w-[250px] shrink-0 snap-start cursor-pointer overflow-hidden border border-hairline bg-[#0E1117] text-left"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={project.primaryImage}
                      alt={project.title}
                      width={400}
                      height={300}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-hairline bg-paper px-3 py-2.5">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-accent">
                        {project.index} · {project.category}
                      </span>
                      <span className="font-display text-sm font-black uppercase text-ink">
                        {project.appName}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
