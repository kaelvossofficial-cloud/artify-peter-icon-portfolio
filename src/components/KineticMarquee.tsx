"use client";

import React from "react";

const MARQUEE_ITEMS = [
  "30+ STARTUP CLIENTS",
  "#1 BRAZIL LIFESTYLE TOP CHARTS",
  "APPLE G2 SUPERELLIPSE GRIDS",
  "iOS 18 LIGHT · DARK · TINTED",
  "FIGMA + ILLUSTRATOR MASTERS",
  "50 / 50 STAGING GUARANTEE",
  "5-DAY ASYNC SPRINT",
];

export function KineticMarquee() {
  return (
    <div
      aria-label="Studio credentials ticker"
      className="marquee-wrap relative overflow-hidden border-b border-hairline bg-obsidian py-3.5 text-paper"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="flex items-center font-mono text-xs font-medium uppercase tracking-[0.09em] text-paper/90"
              >
                <span className="px-6">{item}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rotate-45 bg-accent"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
