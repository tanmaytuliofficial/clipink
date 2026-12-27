"use client";

import React, { useCallback, useState } from "react";
import type { AudienceKey } from "@/config/site";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { EmojiBurstProvider } from "@/components/ui/EmojiBurst";
import { LoaderScreen } from "@/components/ui/LoaderScreen";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { GetClippedModal } from "@/components/ui/GetClippedModal";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { ProblemExplosion } from "@/components/sections/ProblemExplosion";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Services } from "@/components/sections/Services";
import { ClipShowcase } from "@/components/sections/ClipShowcase";
import { ViewsCalculator } from "@/components/sections/ViewsCalculator";
import { JoinClipper } from "@/components/sections/JoinClipper";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FooterCta } from "@/components/sections/FooterCta";

export function LandingPage() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSession, setModalSession] = useState(0);
  const [selectedAudience, setSelectedAudience] =
    useState<AudienceKey>("creators");

  const handleLoaderDone = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const openModal = useCallback((audience: AudienceKey = "creators") => {
    setSelectedAudience(audience);
    setModalSession((n) => n + 1);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <SmoothScrollProvider>
      <EmojiBurstProvider>
        <CustomCursor />
        <LoaderScreen onDone={handleLoaderDone} />

        <Navbar onOpenGetClipped={() => openModal("creators")} />

        <main className="flex-1">
          <Hero
            ready={loaderDone}
            onOpenGetClipped={() => openModal("creators")}
          />
          <Marquee />
          <ProblemExplosion />
          <HowItWorks />
          <Services onSelectAudience={(aud) => openModal(aud)} />
          <ClipShowcase />
          <ViewsCalculator onOpenGetClipped={() => openModal("brands")} />
          <JoinClipper />
          <FaqAccordion />
        </main>

        <FooterCta onOpenGetClipped={() => openModal("creators")} />

        <GetClippedModal
          key={modalSession}
          open={modalOpen}
          defaultAudience={selectedAudience}
          onClose={closeModal}
        />
      </EmojiBurstProvider>
    </SmoothScrollProvider>
  );
}
