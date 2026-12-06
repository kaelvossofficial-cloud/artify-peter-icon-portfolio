"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { IconProject, ProjectCategory, PROJECTS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CollectionGalleryProps {
  onSelectProject: (project: IconProject) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Messaging & Social",
  "Productivity & AI",
  "Sports & Logistics",
  "Consumer & Games",
];

// 6x4 diagonal pixel grid blocks (motionsites.ai Pixel Grid Hover inspiration)
const PIXEL_BLOCKS = Array.from({ length: 24 }, (_, idx) => {
  const row = Math.floor(idx / 6);
  const col = idx % 6;
  return {
    key: idx,
    delayIn: `${(row + col) * 18}ms`,
    delayOut: `${(3 - row + (5 - col)) * 12}ms`,
  };
});

export function CollectionGallery({ onSelectProject }: CollectionGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const galleryRef = useRef<HTMLElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gallery-card", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: galleryRef }
  );

  return (
    <section
      id="collection"
      ref={galleryRef}
      className="border-b border-hairline bg-paper py-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              02 · Shipped Studio Collection
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em] text-ink">
              SELECTED{" "}
              <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
                Collection
              </em>
            </h2>
          </div>

          <p className="max-w-[42ch] text-sm leading-[1.6] text-ink-muted sm:text-base">
            Every icon concept rendered as a tactile studio object—click any plate to switch to the real iPhone home-screen proof and test optical scale down to 28px.
          </p>
        </div>

        {/* Shelf Hero Rectangular Hairline Index Filter (Horizontally scrollable on narrow mobile) */}
        <div className="mt-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter icons by category"
            className="no-scrollbar -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0"
          >
            <div className="inline-flex shrink-0 border border-ink/20 bg-paper">
              {CATEGORIES.map((category, idx) => {
                const isActive = activeCategory === category;
                const count =
                  category === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[44px] shrink-0 cursor-pointer px-4 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent ${
                      idx > 0 ? "border-l border-ink/15" : ""
                    } ${
                      isActive
                        ? "bg-ink text-paper"
                        : "bg-paper text-ink-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {category} ({String(count).padStart(2, "0")})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
            <span>
              Showing {String(filteredProjects.length).padStart(2, "0")} of{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1 text-accent md:hidden">
              <span>Swipe cards</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Mobile Horizontal Snap Rail + Desktop Asymmetric Notched Grid with Pixel-Grid Hover */}
        <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isHeroWide = activeCategory === "All" && idx === 0;
            return (
              <article
                key={project.id}
                className={`gallery-card group w-[80vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none ${
                  isHeroWide ? "md:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <div
                    className={`relative w-full overflow-hidden border border-hairline bg-[#0E1117] ${
                      isHeroWide ? "aspect-[4/3] md:aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={project.primaryImage}
                      alt={project.title}
                      width={isHeroWide ? 1200 : 800}
                      height={isHeroWide ? 896 : 600}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />

                    {/* Diagonal Pixel-Grid Dissolve Overlay on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 hidden grid-cols-6 grid-rows-4 md:grid"
                    >
                      {PIXEL_BLOCKS.map((b) => (
                        <span
                          key={b.key}
                          style={
                            {
                              "--d-in": b.delayIn,
                              "--d-out": b.delayOut,
                            } as React.CSSProperties
                          }
                          className="pixel-cell bg-ink"
                        />
                      ))}
                    </div>

                    {/* Flush Bottom-Left Editorial Cutout Notch */}
                    <div className="absolute bottom-0 left-0 z-10 flex items-end justify-between gap-4 bg-paper pb-2 pl-0 pr-5 pt-3 transition-colors duration-200 group-hover:bg-surface">
                      <div className="pr-1">
                        <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
                          {project.index} · {project.category}
                        </span>
                        <h3 className="mt-0.5 font-display text-lg font-black uppercase leading-tight tracking-[-0.02em] text-ink sm:text-xl">
                          {project.appName}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="mb-1 h-4 w-4 shrink-0 text-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Clean Editorial Line Under Plate */}
                  <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                    <p className="line-clamp-1 text-sm text-ink-muted">
                      {project.title}
                    </p>
                    <span className="shrink-0 font-mono text-xs text-ink-muted">
                      {project.tools.join(" / ")}
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Full 10-Icon Editorial Contact Plate */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 border border-hairline bg-surface p-5 sm:p-8 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-hairline bg-[#0E1117]">
              <img
                src="/assets/work/showcase-10-icons.webp"
                alt="Artify Peter 10 recent app icons shown side-by-side on native iOS docks"
                width={861}
                height={712}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent">
              Home-Screen Proof Grid
            </p>
            <h3 className="mt-3 font-display text-2xl font-black uppercase leading-[0.96] tracking-[-0.03em] text-ink sm:text-3xl">
              &ldquo;APP ICONS THAT EARN THE TAP.&rdquo;
            </h3>
            <p className="mt-4 text-sm leading-[1.6] text-ink-muted sm:text-base">
              Every icon is proven next to Apple Calendar, Safari, and Mail before it ever ships. No isolated artboard tricks—only shapes that command attention inside real iOS glass docks.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 font-mono text-xs uppercase tracking-[0.06em] text-ink">
              <span className="border border-ink/20 bg-paper px-3 py-1.5">
                Cycling Mascot
              </span>
              <span className="border border-ink/20 bg-paper px-3 py-1.5">
                Hex AI Matrix
              </span>
              <span className="border border-ink/20 bg-paper px-3 py-1.5">
                Voxel Sports
              </span>
              <span className="border border-ink/20 bg-paper px-3 py-1.5">
                Paper Origami
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
