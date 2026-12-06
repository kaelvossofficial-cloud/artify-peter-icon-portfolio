"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Lock, Menu, X } from "lucide-react";
import { PeterMark } from "./PeterMark";

interface NavbarProps {
  onOpenBrief: () => void;
}

const NAV_LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Live Test", href: "#live-lab" },
  { label: "Craft", href: "#craft" },
  { label: "Packages", href: "#packages" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onOpenBrief }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-hairline bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          aria-label="Artify Peter home"
        >
          <PeterMark
            size={30}
            className="shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-base font-black uppercase tracking-[-0.03em] text-ink sm:text-lg">
            Artify Peter
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-ink transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}

          <Link
            href="/crm"
            className="group relative inline-flex items-center gap-1.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>CRM</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out group-hover:scale-x-100"
            />
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/crm"
            aria-label="Open Studio CRM"
            className="inline-flex min-h-[42px] items-center gap-1.5 border border-hairline px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:border-ink md:hidden"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>CRM</span>
          </Link>

          <button
            type="button"
            onClick={onOpenBrief}
            className="hidden min-h-[42px] cursor-pointer items-center gap-2.5 bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-paper transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:inline-flex"
          >
            <span>Book an Icon</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-hairline bg-paper text-ink transition-colors hover:border-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-b border-hairline bg-paper px-5 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-hairline">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-ink"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </a>
            ))}
            <Link
              href="/crm"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-between font-mono text-sm uppercase tracking-[0.06em] text-ink"
            >
              <span className="inline-flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Studio CRM
              </span>
              <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            </Link>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBrief();
            }}
            className="mt-4 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover"
          >
            <span>Book Your Icon Slot</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
