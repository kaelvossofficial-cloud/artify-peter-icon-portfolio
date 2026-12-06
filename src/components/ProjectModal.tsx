"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from "lucide-react";
import { IconProject } from "@/data/portfolio";

interface ProjectModalProps {
  project: IconProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSimilar: (project: IconProject) => void;
}

const SCALE_SIZES = [
  { px: 96, label: "App Store" },
  { px: 60, label: "Home Screen" },
  { px: 40, label: "Spotlight" },
  { px: 28, label: "Settings" },
];

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onRequestSimilar,
}: ProjectModalProps) {
  const [activeView, setActiveView] = useState<"primary" | "secondary">("primary");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveView("primary");
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      prevActive?.focus();
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const shownImage =
    activeView === "secondary" && project.secondaryImage
      ? project.secondaryImage
      : project.primaryImage;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1117]/80 p-3 backdrop-blur-sm sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-hairline bg-paper text-ink shadow-2xl"
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hairline bg-paper/95 px-5 py-3.5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
            <span className="font-medium text-ink">{project.index}</span>
            <span>{project.category}</span>
            <span className="hidden sm:inline">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous icon project"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-hairline bg-paper text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next icon project"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-hairline bg-paper text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="ml-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-ink text-paper transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Column */}
          <div className="flex flex-col justify-between border-b border-hairline bg-[#0B0D11] lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
              <img
                src={shownImage}
                alt={`${project.title} — ${
                  activeView === "secondary"
                    ? project.secondaryLabel
                    : project.primaryLabel
                }`}
                className="max-h-[460px] w-full object-contain"
              />
            </div>

            {/* Plate Switcher */}
            {project.secondaryImage && (
              <div className="flex border-t border-white/10 bg-[#0E1117] px-5 py-3">
                <div className="inline-flex border border-white/20">
                  <button
                    type="button"
                    onClick={() => setActiveView("primary")}
                    className={`min-h-[38px] cursor-pointer px-4 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                      activeView === "primary"
                        ? "bg-paper text-ink"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {project.primaryLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView("secondary")}
                    className={`min-h-[38px] cursor-pointer border-l border-white/20 px-4 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                      activeView === "secondary"
                        ? "bg-paper text-ink"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {project.secondaryLabel}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Editorial Details */}
          <div className="flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <h2
                id="modal-project-title"
                className="font-display text-2xl font-black uppercase leading-[0.95] tracking-[-0.03em] text-ink sm:text-3xl"
              >
                {project.title}
              </h2>

              <p className="mt-3 text-sm leading-[1.6] text-ink-muted">
                {project.summary}
              </p>

              <div className="mt-4 border-l-2 border-accent pl-3.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Optical Craft Note
                </p>
                <p className="mt-1 text-sm leading-[1.5] text-ink">
                  {project.craftNote}
                </p>
              </div>

              {/* Optical Scale Stress Test */}
              <div className="mt-4 border-t border-hairline pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Real Scale Legibility Check
                </p>
                <div className="mt-2.5 flex flex-wrap items-end gap-4">
                  {SCALE_SIZES.map((s) => (
                    <div key={s.px} className="flex flex-col items-center gap-1">
                      <img
                        src={project.iconSquare}
                        alt={`${project.appName} at ${s.px}px`}
                        width={s.px}
                        height={s.px}
                        style={{ width: s.px, height: s.px }}
                        className="object-contain drop-shadow-sm"
                      />
                      <span className="font-mono text-[10px] text-ink-muted">
                        {s.px}px · {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables / Highlights */}
              <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-sm text-ink">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 border-t border-hairline pt-4">
              <button
                type="button"
                onClick={() => onRequestSimilar(project)}
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span>Request an Icon Like {project.appName}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 border border-hairline px-5 py-2 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
              >
                <span>View Original Post ({project.tools.join(" · ")})</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
