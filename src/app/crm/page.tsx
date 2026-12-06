"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  CRM_PASSCODE,
  CRM_STORAGE_KEY,
  CRMLead,
  INITIAL_CRM_LEADS,
  LeadStage,
  OFFER_TIERS,
} from "@/data/portfolio";
import { PeterMark } from "@/components/PeterMark";

const STAGES: LeadStage[] = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Won",
  "Lost",
];

const SESSION_UNLOCK_KEY = "artify_peter_crm_unlocked_v1";

export default function CrmPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState("");

  const [leads, setLeads] = useState<CRMLead[]>(INITIAL_CRM_LEADS);
  const [searchQuery, setSearchQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<"All" | LeadStage>("All");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New lead form state
  const [newName, setNewName] = useState("");
  const [newContact, setNewContact] = useState("");
  const [newApp, setNewApp] = useState("");
  const [newTierId, setNewTierId] = useState("flagship");
  const [newNotes, setNewNotes] = useState("");

  useEffect(() => {
    try {
      const savedUnlock = window.sessionStorage.getItem(SESSION_UNLOCK_KEY);
      if (savedUnlock === "true") {
        setUnlocked(true);
      }
      const raw = window.localStorage.getItem(CRM_STORAGE_KEY);
      if (raw) {
        setLeads(JSON.parse(raw));
      } else {
        window.localStorage.setItem(
          CRM_STORAGE_KEY,
          JSON.stringify(INITIAL_CRM_LEADS)
        );
      }
    } catch {
      // fallback to initial state
    }
    setHydrated(true);
  }, []);

  const persistLeads = (next: CRMLead[]) => {
    setLeads(next);
    try {
      window.localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim().toUpperCase() === CRM_PASSCODE) {
      setAuthError("");
      setUnlocked(true);
      try {
        window.sessionStorage.setItem(SESSION_UNLOCK_KEY, "true");
      } catch {
        // ignore
      }
    } else {
      setAuthError("Incorrect passcode. Check the hint below.");
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPasscode("");
    try {
      window.sessionStorage.removeItem(SESSION_UNLOCK_KEY);
    } catch {
      // ignore
    }
  };

  const handleStageChange = (id: string, stage: LeadStage) => {
    persistLeads(leads.map((l) => (l.id === id ? { ...l, stage } : l)));
  };

  const handleNotesChange = (id: string, notes: string) => {
    persistLeads(leads.map((l) => (l.id === id ? { ...l, notes } : l)));
  };

  const handleDeleteLead = (id: string) => {
    persistLeads(leads.filter((l) => l.id !== id));
    if (selectedLeadId === id) setSelectedLeadId(null);
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newApp.trim()) return;
    const tier = OFFER_TIERS.find((t) => t.id === newTierId) ?? OFFER_TIERS[1];
    const lead: CRMLead = {
      id: `lead-${Date.now()}`,
      name: newName.trim(),
      contact: newContact.trim() || "@direct",
      appName: newApp.trim(),
      tierId: tier.id,
      tierName: tier.name,
      valueUsd: tier.priceNum,
      platforms: ["iOS"],
      stage: "New",
      notes: newNotes.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      source: "Manual Entry",
    };
    persistLeads([lead, ...leads]);
    setNewName("");
    setNewContact("");
    setNewApp("");
    setNewNotes("");
    setShowAddModal(false);
  };

  const handleExportCsv = () => {
    const header = [
      "Name",
      "Contact",
      "App",
      "Package",
      "ValueUSD",
      "Stage",
      "Source",
      "Date",
      "Notes",
    ];
    const rows = leads.map((l) =>
      [
        l.name,
        l.contact,
        l.appName,
        l.tierName,
        String(l.valueUsd),
        l.stage,
        l.source,
        l.createdAt,
        l.notes.replace(/"/g, '""'),
      ]
        .map((cell) => `"${cell}"`)
        .join(",")
    );
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `artify-peter-crm-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      const matchesStage = stageFilter === "All" || l.stage === stageFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.appName.toLowerCase().includes(q) ||
        l.contact.toLowerCase().includes(q);
      return matchesStage && matchesQuery;
    });
  }, [leads, stageFilter, searchQuery]);

  const metrics = useMemo(() => {
    const won = leads
      .filter((l) => l.stage === "Won")
      .reduce((acc, l) => acc + l.valueUsd, 0);
    const active = leads
      .filter((l) => l.stage !== "Won" && l.stage !== "Lost")
      .reduce((acc, l) => acc + l.valueUsd, 0);
    return {
      total: leads.length,
      won,
      active,
      wonCount: leads.filter((l) => l.stage === "Won").length,
    };
  }, [leads]);

  const selectedLead = leads.find((l) => l.id === selectedLeadId) ?? null;

  if (!hydrated) {
    return <div className="min-h-screen bg-paper" />;
  }

  if (!unlocked) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-paper px-5 py-8 text-ink sm:px-8">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
            Artify Peter Studio
          </span>
        </div>

        <main className="mx-auto my-auto w-full max-w-md border border-ink/20 bg-surface-bright p-7 sm:p-10">
          <div className="flex items-center gap-3 border-b border-hairline pb-5">
            <PeterMark size={34} />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                Protected Workspace
              </p>
              <h1 className="font-display text-2xl font-black uppercase tracking-[-0.02em] text-ink">
                STUDIO LEAD CRM
              </h1>
            </div>
          </div>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="crm-passcode"
                className="block font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink"
              >
                Enter Studio Passcode
              </label>
              <div className="relative mt-2">
                <input
                  id="crm-passcode"
                  type={showPasscode ? "text" : "password"}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode"
                  autoFocus
                  className="min-h-[48px] w-full border border-ink/25 bg-paper px-3.5 pr-11 font-mono text-sm text-ink focus:border-ink focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((prev) => !prev)}
                  aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-ink-muted hover:text-ink"
                >
                  {showPasscode ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {authError && (
                <p role="alert" className="mt-2 text-xs font-medium text-accent">
                  {authError}
                </p>
              )}
            </div>

            <div className="border-l-2 border-accent bg-paper px-3.5 py-2.5">
              <p className="font-mono text-xs text-ink-muted">
                <strong className="font-semibold text-ink">Passcode Hint:</strong>{" "}
                <span className="text-ink">{CRM_PASSCODE}</span>
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.07em] text-paper transition-colors hover:bg-accent"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Unlock Studio CRM</span>
            </button>
          </form>
        </main>

        <p className="text-center font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
          Brief submissions from the homepage sync automatically into this pipeline.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* CRM Header */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-2 border border-hairline px-3 py-1.5 font-mono text-xs uppercase tracking-[0.05em] text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Portfolio</span>
            </Link>
            <div className="flex items-center gap-2.5">
              <PeterMark size={26} />
              <span className="font-display text-base font-black uppercase tracking-[-0.02em]">
                Studio CRM
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportCsv}
              className="hidden min-h-[40px] cursor-pointer items-center gap-2 border border-hairline bg-paper px-3.5 py-2 font-mono text-xs uppercase tracking-[0.05em] text-ink transition-colors hover:border-ink sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CSV</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 bg-accent px-3.5 py-2 font-mono text-xs font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Lead</span>
            </button>
            <button
              type="button"
              onClick={handleLock}
              aria-label="Lock CRM"
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-ink/20 px-3 py-2 font-mono text-xs uppercase tracking-[0.05em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        {/* KPI Strip */}
        <dl className="grid grid-cols-2 divide-x divide-y divide-hairline border border-hairline bg-surface-bright md:grid-cols-4 md:divide-y-0">
          <div className="p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Total Leads
            </dt>
            <dd className="mt-2 font-display text-3xl font-black text-ink sm:text-4xl">
              {metrics.total}
            </dd>
          </div>
          <div className="p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Active Pipeline
            </dt>
            <dd className="mt-2 font-display text-3xl font-black text-ink sm:text-4xl">
              ${metrics.active.toLocaleString()}
            </dd>
          </div>
          <div className="p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
              Closed Won
            </dt>
            <dd className="mt-2 font-display text-3xl font-black text-ink sm:text-4xl">
              ${metrics.won.toLocaleString()}
            </dd>
          </div>
          <div className="p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Won Projects
            </dt>
            <dd className="mt-2 font-display text-3xl font-black text-ink sm:text-4xl">
              {metrics.wonCount}
            </dd>
          </div>
        </dl>

        {/* Search + Stage Filter Strip */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search founder, @handle, or app..."
              aria-label="Search CRM leads"
              className="min-h-[44px] w-full border border-ink/20 bg-surface-bright pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
            />
          </div>

          <div className="no-scrollbar -mx-5 flex overflow-x-auto px-5 lg:mx-0 lg:px-0">
            <div className="inline-flex shrink-0 border border-ink/20 bg-paper">
              {(["All", ...STAGES] as const).map((stage, idx) => {
                const active = stageFilter === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setStageFilter(stage)}
                    className={`min-h-[42px] shrink-0 cursor-pointer px-3.5 py-2 font-mono text-xs uppercase tracking-[0.05em] transition-colors ${
                      idx > 0 ? "border-l border-ink/15" : ""
                    } ${
                      active
                        ? "bg-ink text-paper"
                        : "text-ink-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Table + Mobile Card Stack */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className={selectedLead ? "lg:col-span-8" : "lg:col-span-12"}>
            {/* Mobile Cards */}
            <div className="space-y-3 md:hidden">
              {filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="border border-hairline bg-surface-bright p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="cursor-pointer text-left"
                    >
                      <p className="font-display text-lg font-black uppercase text-ink">
                        {lead.appName}
                      </p>
                      <p className="font-mono text-xs text-ink-muted">
                        {lead.name} · {lead.contact}
                      </p>
                    </button>
                    <span className="font-mono text-sm font-semibold text-ink">
                      ${lead.valueUsd}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3 border-t border-hairline pt-3">
                    <select
                      aria-label={`Change stage for ${lead.appName}`}
                      value={lead.stage}
                      onChange={(e) =>
                        handleStageChange(lead.id, e.target.value as LeadStage)
                      }
                      className="min-h-[38px] border border-ink/20 bg-paper px-2.5 font-mono text-xs uppercase text-ink"
                    >
                      {STAGES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="font-mono text-xs uppercase tracking-[0.05em] text-accent underline underline-offset-4"
                    >
                      Notes
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto border border-hairline bg-surface-bright md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-surface font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    <th className="px-4 py-3.5">Founder / App</th>
                    <th className="px-4 py-3.5">Contact</th>
                    <th className="px-4 py-3.5">Package</th>
                    <th className="px-4 py-3.5">Value</th>
                    <th className="px-4 py-3.5">Stage</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {filteredLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className={`transition-colors hover:bg-paper/70 ${
                        selectedLeadId === lead.id ? "bg-surface/60" : ""
                      }`}
                    >
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setSelectedLeadId(lead.id)}
                          className="cursor-pointer text-left"
                        >
                          <span className="block font-semibold text-ink">
                            {lead.appName}
                          </span>
                          <span className="block text-xs text-ink-muted">
                            {lead.name} · {lead.source}
                          </span>
                        </button>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">
                        {lead.contact}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink">
                        {lead.tierName}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-ink">
                        ${lead.valueUsd}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          aria-label={`Stage for ${lead.appName}`}
                          value={lead.stage}
                          onChange={(e) =>
                            handleStageChange(
                              lead.id,
                              e.target.value as LeadStage
                            )
                          }
                          className={`min-h-[34px] cursor-pointer border px-2.5 font-mono text-[11px] uppercase tracking-[0.05em] ${
                            lead.stage === "Won"
                              ? "border-ink bg-ink text-paper"
                              : lead.stage === "New"
                              ? "border-accent bg-accent/10 text-accent"
                              : "border-ink/20 bg-paper text-ink"
                          }`}
                        >
                          {STAGES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedLeadId(lead.id)}
                            className="cursor-pointer font-mono text-xs uppercase text-ink underline underline-offset-4 hover:text-accent"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            aria-label={`Delete ${lead.appName}`}
                            className="cursor-pointer p-1.5 text-ink-muted hover:text-accent"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredLeads.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-10 text-center font-mono text-xs uppercase text-ink-muted"
                      >
                        No leads match this filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Detail & Notes Drawer */}
          {selectedLead && (
            <aside className="border border-ink/20 bg-surface-bright p-6 lg:col-span-4">
              <div className="flex items-start justify-between border-b border-hairline pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                    {selectedLead.createdAt} · {selectedLead.source}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-black uppercase text-ink">
                    {selectedLead.appName}
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    {selectedLead.name} ({selectedLead.contact})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLeadId(null)}
                  aria-label="Close lead notes"
                  className="cursor-pointer p-1.5 text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                    Package & Platforms
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {selectedLead.tierName} (${selectedLead.valueUsd}) ·{" "}
                    {selectedLead.platforms.join(", ")}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="crm-lead-notes"
                    className="block font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted"
                  >
                    Studio Notes
                  </label>
                  <textarea
                    id="crm-lead-notes"
                    rows={5}
                    value={selectedLead.notes}
                    onChange={(e) =>
                      handleNotesChange(selectedLead.id, e.target.value)
                    }
                    className="mt-2 w-full border border-ink/20 bg-paper p-3 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-sm"
          onClick={() => setShowAddModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md border border-hairline bg-paper p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <h2 className="font-display text-xl font-black uppercase text-ink">
                Add Pipeline Lead
              </h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="cursor-pointer p-1 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="mt-5 space-y-4">
              <div>
                <label className="block font-mono text-xs uppercase text-ink">
                  Founder Name *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full border border-ink/25 bg-surface-bright px-3 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase text-ink">
                  Email or @Handle
                </label>
                <input
                  type="text"
                  value={newContact}
                  onChange={(e) => setNewContact(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full border border-ink/25 bg-surface-bright px-3 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase text-ink">
                  App Name *
                </label>
                <input
                  type="text"
                  required
                  value={newApp}
                  onChange={(e) => setNewApp(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full border border-ink/25 bg-surface-bright px-3 text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase text-ink">
                  Package
                </label>
                <select
                  value={newTierId}
                  onChange={(e) => setNewTierId(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full border border-ink/25 bg-surface-bright px-3 text-sm"
                >
                  {OFFER_TIERS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.price})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs uppercase text-ink">
                  Notes
                </label>
                <textarea
                  rows={3}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="mt-1.5 w-full border border-ink/25 bg-surface-bright p-3 text-sm"
                />
              </div>
              <button
                type="submit"
                className="min-h-[48px] w-full cursor-pointer bg-accent px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-white hover:bg-accent-hover"
              >
                Save Lead to CRM
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
