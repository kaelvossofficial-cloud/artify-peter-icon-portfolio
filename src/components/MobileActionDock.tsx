"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Smartphone } from "lucide-react";

interface MobileActionDockProps {
  onOpenBrief: () => void;
}

export function MobileActionDock({ onOpenBrief }: MobileActionDockProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-30 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border border-white/15 bg-[#111318]/95 p-2 text-paper shadow-2xl backdrop-blur-md">
        <a
          href="#live-lab"
          className="inline-flex min-h-[44px] items-center gap-2 border border-white/20 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-paper"
        >
          <Smartphone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Live Test</span>
        </a>

        <button
          type="button"
          onClick={onOpenBrief}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover"
        >
          <span>Book Icon · $390+</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
