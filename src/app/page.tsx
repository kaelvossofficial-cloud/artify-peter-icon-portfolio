"use client";

import React, { useCallback, useState } from "react";
import { IconProject, OfferTier, PROJECTS } from "@/data/portfolio";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { KineticMarquee } from "@/components/KineticMarquee";
import { SilentLeakSection } from "@/components/SilentLeakSection";
import { CollectionGallery } from "@/components/CollectionGallery";
import { LiveHomeScreenLab } from "@/components/LiveHomeScreenLab";
import { CraftAnatomySection } from "@/components/CraftAnatomySection";
import { PricingSection } from "@/components/PricingSection";
import { ProcessSection } from "@/components/ProcessSection";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { FaqAndBriefSection } from "@/components/FaqAndBriefSection";
import { LetterpressFooter } from "@/components/LetterpressFooter";
import { ProjectModal } from "@/components/ProjectModal";
import { MobileActionDock } from "@/components/MobileActionDock";

export default function Home() {
  const [activeProject, setActiveProject] = useState<IconProject | null>(null);
  const [selectedTierId, setSelectedTierId] = useState<string>("flagship");
  const [prefillNote, setPrefillNote] = useState<string>("");

  const scrollToBrief = useCallback(() => {
    const el = document.getElementById("brief");
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleSelectTier = useCallback(
    (tier: OfferTier) => {
      setSelectedTierId(tier.id);
      scrollToBrief();
    },
    [scrollToBrief]
  );

  const handleRequestSimilar = useCallback(
    (project: IconProject) => {
      setPrefillNote(
        `Interested in an icon style inspired by "${project.appName}" (${project.category}). Our app is...`
      );
      setActiveProject(null);
      requestAnimationFrame(() => {
        scrollToBrief();
      });
    },
    [scrollToBrief]
  );

  const handleStepProject = useCallback(
    (dir: -1 | 1) => {
      if (!activeProject) return;
      const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
      const nextIdx = (idx + dir + PROJECTS.length) % PROJECTS.length;
      setActiveProject(PROJECTS[nextIdx]);
    },
    [activeProject]
  );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgressBar />
      <Navbar onOpenBrief={scrollToBrief} />

      <main id="main-content">
        <HeroSection
          onSelectProject={setActiveProject}
          onOpenBrief={scrollToBrief}
        />
        <KineticMarquee />
        <SilentLeakSection />
        <CollectionGallery onSelectProject={setActiveProject} />
        <LiveHomeScreenLab />
        <CraftAnatomySection />
        <PricingSection onSelectTier={handleSelectTier} />
        <ProcessSection />
        <GuaranteeBand onOpenBrief={scrollToBrief} />
        <FaqAndBriefSection
          selectedTierId={selectedTierId}
          prefillNote={prefillNote}
        />
      </main>

      <LetterpressFooter />

      <MobileActionDock onOpenBrief={scrollToBrief} />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={() => handleStepProject(-1)}
        onNext={() => handleStepProject(1)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
