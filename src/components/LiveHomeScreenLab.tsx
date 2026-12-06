"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Sun, Moon, Contrast } from "lucide-react";
import {
  LIVE_LAB_ICONS,
  VERIFIED_TESTIMONIALS,
  SOCIAL_LINKS,
} from "@/data/portfolio";

type IosMode = "light" | "dark" | "tinted";
type WallpaperMood = "obsidian" | "limestone" | "navy";

const WALLPAPER_CLASSES: Record<WallpaperMood, string> = {
  obsidian: "bg-gradient-to-b from-[#0E1117] via-[#171C26] to-[#0B0D11]",
  limestone: "bg-gradient-to-b from-[#DCD6C8] via-[#C9C1B0] to-[#B0A896]",
  navy: "bg-gradient-to-b from-[#071A38] via-[#0B2A5B] to-[#041024]",
};

export function LiveHomeScreenLab() {
  const [selectedId, setSelectedId] = useState<string>("dova");
  const [iosMode, setIosMode] = useState<IosMode>("light");
  const [wallpaper, setWallpaper] = useState<WallpaperMood>("navy");
  const [showGenericBefore, setShowGenericBefore] = useState<boolean>(false);

  useEffect(() => {
    const urls = new Set<string>();
    LIVE_LAB_ICONS.forEach((item) => {
      urls.add(item.lightIcon);
      urls.add(item.darkIcon);
    });
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  const activeIcon =
    LIVE_LAB_ICONS.find((item) => item.id === selectedId) ?? LIVE_LAB_ICONS[0];

  const iconSrc =
    iosMode === "dark" ? activeIcon.darkIcon : activeIcon.lightIcon;

  const isLightWallpaper = wallpaper === "limestone" && iosMode !== "dark";

  return (
    <section
      id="live-lab"
      className="border-b border-hairline bg-surface py-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-ink/15 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
              03 · Interactive Live Test & Verified Results
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.8vw,4.1rem)] font-black uppercase leading-[0.94] tracking-[-0.035em] text-ink">
              TEST HIS ICONS ON AN{" "}
              <em className="font-serif font-normal italic normal-case tracking-[-0.02em] text-accent">
                actual
              </em>{" "}
              HOME SCREEN.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-base leading-[1.6] text-ink-muted">
              Swap between Artify Peter&apos;s real shipped marks, switch iOS Light, Dark, and Tinted modes, and toggle the generic template comparison before commissioning your own.
            </p>
          </div>
        </div>

        {/* Interactive Stage + Controls + Verified Chart Proof */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Controls — On mobile, compact thumb bar sits right above the phone */}
          <div className="space-y-6 lg:col-span-5 lg:space-y-8">
            {/* Step A: Pick Real Icon */}
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                01 · Choose Shipped Mark
              </p>
              <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0 lg:pb-0">
                {LIVE_LAB_ICONS.map((icon) => {
                  const selected = icon.id === activeIcon.id;
                  return (
                    <button
                      key={icon.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(icon.id);
                        setShowGenericBefore(false);
                      }}
                      className={`flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2.5 border px-3 py-2 text-left transition-colors ${
                        selected
                          ? "border-ink bg-ink text-paper"
                          : "border-ink/20 bg-paper text-ink hover:border-ink"
                      }`}
                    >
                      <img
                        src={icon.lightIcon}
                        alt={icon.label}
                        width={26}
                        height={26}
                        className="h-6 w-6 shrink-0 object-contain"
                      />
                      <span className="whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.04em]">
                        {icon.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step B: iOS Appearance & Wallpaper */}
            <div className="grid grid-cols-1 gap-5 border-t border-ink/15 pt-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                  02 · iOS Mode
                </p>
                <div className="mt-2.5 flex border border-ink/20 bg-paper">
                  {(
                    [
                      { id: "light", label: "Light", Icon: Sun },
                      { id: "dark", label: "Dark", Icon: Moon },
                      { id: "tinted", label: "Tinted", Icon: Contrast },
                    ] as const
                  ).map(({ id, label, Icon }, i) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setIosMode(id)}
                      className={`flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 px-2 font-mono text-xs uppercase tracking-[0.05em] transition-colors ${
                        i > 0 ? "border-l border-ink/15" : ""
                      } ${
                        iosMode === id
                          ? "bg-ink text-paper"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                  03 · Wallpaper
                </p>
                <div className="mt-2.5 flex border border-ink/20 bg-paper">
                  {(
                    [
                      { id: "navy", label: "Navy" },
                      { id: "obsidian", label: "Black" },
                      { id: "limestone", label: "Stone" },
                    ] as const
                  ).map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setWallpaper(item.id)}
                      className={`flex min-h-[44px] flex-1 cursor-pointer items-center justify-center px-2 font-mono text-xs uppercase tracking-[0.05em] transition-colors ${
                        i > 0 ? "border-l border-ink/15" : ""
                      } ${
                        wallpaper === item.id
                          ? "bg-ink text-paper"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step C: Before vs After Generic Template Toggle */}
            <div className="border-t border-ink/15 pt-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                    04 · Contrast Check
                  </p>
                  <p className="mt-1 text-sm text-ink">
                    Compare against a flat stock template icon.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowGenericBefore((prev) => !prev)}
                  aria-pressed={showGenericBefore}
                  className={`min-h-[44px] shrink-0 cursor-pointer border px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.06em] transition-colors ${
                    showGenericBefore
                      ? "border-accent bg-accent text-white"
                      : "border-ink bg-paper text-ink hover:bg-ink hover:text-paper"
                  }`}
                >
                  {showGenericBefore ? "Viewing: Generic Before" : "Show Generic Before"}
                </button>
              </div>
            </div>

            {/* Active Note (Desktop) */}
            <div className="hidden border-l-2 border-accent bg-paper/70 p-4 lg:block">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                {activeIcon.appName} · {activeIcon.categoryLabel}
              </p>
              <p className="mt-1.5 text-sm leading-[1.6] text-ink">
                {activeIcon.note}
              </p>
            </div>
          </div>

          {/* Center Interactive iPhone 16 Pro Frame */}
          <div className="flex justify-center lg:col-span-4">
            <div className="w-full max-w-[318px] rounded-[46px] border-[6px] border-[#1A1D24] bg-[#090B0F] p-2.5 shadow-2xl">
              <div
                className={`relative overflow-hidden rounded-[36px] px-5 pb-6 pt-4 transition-colors duration-300 ${WALLPAPER_CLASSES[wallpaper]}`}
              >
                <div className="flex items-center justify-between px-1">
                  <span
                    className={`font-sans text-xs font-semibold tracking-tight ${
                      isLightWallpaper ? "text-ink" : "text-white"
                    }`}
                  >
                    11:11
                  </span>
                  <div
                    className="h-5 w-24 rounded-full bg-black"
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-[10px] ${
                      isLightWallpaper ? "text-ink" : "text-white/85"
                    }`}
                  >
                    5G
                  </span>
                </div>

                {/* App Grid */}
                <div className="mt-8 grid grid-cols-4 gap-x-3.5 gap-y-5">
                  <div className="relative flex flex-col items-center">
                    <div className="relative h-14 w-14">
                      {showGenericBefore ? (
                        <div
                          style={{ backgroundColor: activeIcon.genericColor }}
                          className="flex h-14 w-14 items-center justify-center rounded-[13px] border border-white/15 shadow-md"
                        >
                          <div className="h-6 w-6 rounded-md border-2 border-white/75 opacity-60" />
                        </div>
                      ) : (
                        <img
                          src={iconSrc}
                          alt={`${activeIcon.appName} app icon preview`}
                          width={56}
                          height={56}
                          className={`h-14 w-14 object-contain shadow-md transition-all duration-300 ${
                            iosMode === "tinted"
                              ? "grayscale contrast-125 sepia-[.25] hue-rotate-[330deg] brightness-95"
                              : ""
                          }`}
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF3B30] font-sans text-[11px] font-bold text-white shadow"
                      >
                        1
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 max-w-full truncate font-sans text-[11px] font-medium ${
                        isLightWallpaper ? "text-ink" : "text-white"
                      }`}
                    >
                      {showGenericBefore
                        ? activeIcon.genericLabel
                        : activeIcon.appName}
                    </span>
                  </div>

                  {/* Native Calendar Tile */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-14 w-14 flex-col items-center justify-center rounded-[13px] shadow-md transition-colors ${
                        iosMode === "dark"
                          ? "bg-[#1C1C1E] text-white"
                          : iosMode === "tinted"
                          ? "bg-[#2C2826] text-[#F5D0C5]"
                          : "bg-white text-[#111318]"
                      }`}
                    >
                      <span className="font-sans text-[10px] font-bold uppercase text-[#FF3B30]">
                        Tue
                      </span>
                      <span className="font-sans text-xl font-bold leading-none">
                        1
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 font-sans text-[11px] font-medium ${
                        isLightWallpaper ? "text-ink" : "text-white"
                      }`}
                    >
                      Calendar
                    </span>
                  </div>

                  {/* Native Notes Tile */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-14 w-14 flex-col overflow-hidden rounded-[13px] shadow-md ${
                        iosMode === "dark"
                          ? "bg-[#1C1C1E]"
                          : iosMode === "tinted"
                          ? "bg-[#2C2826]"
                          : "bg-white"
                      }`}
                    >
                      <div
                        className={`h-4 w-full ${
                          iosMode === "tinted" ? "bg-[#9E6B58]" : "bg-[#FFCC00]"
                        }`}
                      />
                      <div className="flex-1 space-y-1.5 p-2">
                        <div className="h-[1px] w-full bg-black/15" />
                        <div className="h-[1px] w-full bg-black/15" />
                      </div>
                    </div>
                    <span
                      className={`mt-1.5 font-sans text-[11px] font-medium ${
                        isLightWallpaper ? "text-ink" : "text-white"
                      }`}
                    >
                      Notes
                    </span>
                  </div>

                  {/* Native Clock Tile */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-[13px] shadow-md ${
                        iosMode === "dark" ? "bg-[#111318]" : "bg-[#1C1C1E]"
                      }`}
                    >
                      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white">
                        <div className="h-3 w-0.5 origin-bottom -translate-y-1.5 bg-[#111318]" />
                        <div className="absolute h-0.5 w-2.5 translate-x-1 bg-[#FF3B30]" />
                      </div>
                    </div>
                    <span
                      className={`mt-1.5 font-sans text-[11px] font-medium ${
                        isLightWallpaper ? "text-ink" : "text-white"
                      }`}
                    >
                      Clock
                    </span>
                  </div>
                </div>

                {/* App Store Preview Card */}
                <div
                  className={`mt-7 rounded-2xl border p-3.5 backdrop-blur-md transition-colors ${
                    iosMode === "dark"
                      ? "border-white/15 bg-black/55 text-white"
                      : "border-white/25 bg-white/15 text-white"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] opacity-80">
                    <span>App Store Preview</span>
                    <span>{showGenericBefore ? "Generic" : "Artify Peter"}</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    {showGenericBefore ? (
                      <div
                        style={{ backgroundColor: activeIcon.genericColor }}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px]"
                      >
                        <div className="h-5 w-5 rounded border-2 border-white/75 opacity-60" />
                      </div>
                    ) : (
                      <img
                        src={iconSrc}
                        alt=""
                        width={44}
                        height={44}
                        className="h-11 w-11 shrink-0 object-contain"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-sans text-xs font-bold">
                        {showGenericBefore
                          ? `Generic ${activeIcon.categoryLabel}`
                          : activeIcon.appName}
                      </p>
                      <p className="truncate font-sans text-[10px] opacity-75">
                        {showGenericBefore
                          ? "Blends into search shelf"
                          : "Built for instant recognition"}
                      </p>
                    </div>
                    <span className="rounded-full bg-white/20 px-2.5 py-1 font-sans text-[10px] font-bold">
                      GET
                    </span>
                  </div>
                </div>

                {/* Glass Dock */}
                <div
                  className={`mt-7 flex items-center justify-around rounded-[24px] p-2.5 backdrop-blur-md ${
                    iosMode === "dark" ? "bg-white/10" : "bg-white/25"
                  }`}
                >
                  <img
                    src="/assets/icons/icon-unomu.webp"
                    alt="unomu dock icon"
                    width={46}
                    height={46}
                    className="h-11 w-11 object-contain"
                  />
                  <img
                    src={iconSrc}
                    alt=""
                    width={46}
                    height={46}
                    className="h-11 w-11 object-contain"
                  />
                  <img
                    src="/assets/icons/icon-fubo.webp"
                    alt="Fubo dock icon"
                    width={46}
                    height={46}
                    className="h-11 w-11 object-contain"
                  />
                  <img
                    src="/assets/icons/icon-productivity.webp"
                    alt="Productivity dock icon"
                    width={46}
                    height={46}
                    className="h-11 w-11 object-contain"
                  />
                </div>

                <div
                  className="mx-auto mt-4 h-1 w-28 rounded-full bg-white/60"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Right Verified Proof Column */}
          <div className="space-y-5 lg:col-span-3">
            <div className="border border-ink/15 bg-paper p-4">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/work/brazil-chart-short.webp"
                  alt="Artify Peter #1 in Brazil Top Charts Lifestyle milestone"
                  width={90}
                  height={138}
                  className="h-32 w-20 shrink-0 border border-hairline object-cover"
                />
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
                    Chart Milestone
                  </p>
                  <p className="mt-1 font-display text-lg font-black uppercase leading-tight text-ink">
                    #1 in Brazil · Lifestyle
                  </p>
                  <p className="mt-1.5 text-xs leading-[1.5] text-ink-muted">
                    Client productivity app powered by Artify Peter&apos;s botanical leaf icon.
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-hairline border border-ink/15 bg-paper">
              <div className="px-4 py-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Verified Threads & Contra Notes
                </p>
              </div>
              {VERIFIED_TESTIMONIALS.map((item) => (
                <blockquote key={item.author} className="p-4">
                  <p className="font-serif text-xl italic leading-snug text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-2 flex items-center justify-between font-mono text-[11px] text-ink-muted">
                    <span className="font-medium text-ink">{item.author}</span>
                    <span>{item.platform}</span>
                  </footer>
                </blockquote>
              ))}
            </div>

            <a
              href={SOCIAL_LINKS.threads}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-between border border-ink bg-paper px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <span>Follow @artify_peter on Threads</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
