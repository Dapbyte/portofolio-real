"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LanguageProvider } from "@/context/language-context";
import type { GalleryItem, ProjectItem } from "@/data/portfolio";
import { IntroSplash } from "./IntroSplash";
import { FluidCursor } from "./FluidCursor";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { GallerySection } from "./GallerySection";
import { ExperienceSection } from "./ExperienceSection";
import { FooterSection } from "./FooterSection";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function PortfolioClient({
  galleryItems,
  projectItems,
}: {
  galleryItems: GalleryItem[];
  projectItems: ProjectItem[];
}) {
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const activeThemeRef = useRef<"light" | "dark">("light");

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    const homeTrack = document.getElementById("hero");
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id], footer[id]")
    );

    const updateSectionAndTheme = () => {
      if (!homeTrack) return;
      const trackRect = homeTrack.getBoundingClientRect();
      const scrollable = Math.max(homeTrack.offsetHeight - window.innerHeight, 1);
      const targetHeroP = clamp01(-trackRect.top / scrollable);
      const mid = window.innerHeight * 0.42;

      let currentSec = "hero";
      if (targetHeroP < 0.72 && trackRect.bottom > mid) {
        currentSec = "hero";
        activeThemeRef.current = targetHeroP > 0.22 ? "dark" : "light";
      } else {
        for (const sec of sections) {
          if (sec.id === "hero") continue;
          const rect = sec.getBoundingClientRect();
          if (rect.top <= mid && rect.bottom >= mid) {
            currentSec = sec.id;
            activeThemeRef.current =
              sec.dataset.theme === "dark" ? "dark" : "light";
            break;
          }
        }
      }

      if (currentSec !== "contact") {
        setActiveSection((prev) => (prev === currentSec ? prev : currentSec));
      }
    };

    window.addEventListener("scroll", updateSectionAndTheme, { passive: true });
    window.addEventListener("resize", updateSectionAndTheme);
    updateSectionAndTheme();

    return () => {
      window.removeEventListener("scroll", updateSectionAndTheme);
      window.removeEventListener("resize", updateSectionAndTheme);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <LanguageProvider>
        {!introDone && <IntroSplash onComplete={handleIntroComplete} />}
        <FluidCursor activeThemeRef={activeThemeRef} />
        <Navbar activeSection={activeSection} introDone={introDone} />
        <main>
          <HeroSection introDone={introDone} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection items={projectItems} />
          <GallerySection items={galleryItems} />
          <ExperienceSection />
        </main>
        <FooterSection />
      </LanguageProvider>
    </MotionConfig>
  );
}
