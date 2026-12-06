"use client";

import dynamic from "next/dynamic";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LanguageProvider } from "@/context/language-context";
import type { GalleryItem, ProjectItem } from "@/data/portfolio";
import { IntroSplash } from "./IntroSplash";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { SkillsSection } from "./SkillsSection";
import { ProjectsSection } from "./ProjectsSection";
import { GallerySection } from "./GallerySection";
import { ExperienceSection } from "./ExperienceSection";
import { FooterSection } from "./FooterSection";

gsap.registerPlugin(ScrollTrigger);

const FluidCursor = dynamic(
  () => import("./FluidCursor").then((mod) => mod.FluidCursor),
  { ssr: false }
);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const PageSections = memo(function PageSections({
  introDone,
  galleryItems,
  projectItems,
}: {
  introDone: boolean;
  galleryItems: GalleryItem[];
  projectItems: ProjectItem[];
}) {
  return (
    <>
      <main>
        <HeroSection introDone={introDone} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection items={projectItems} />
        <GallerySection items={galleryItems} />
        <ExperienceSection />
      </main>
      <FooterSection />
    </>
  );
});

export function PortfolioClient({
  galleryItems,
  projectItems,
}: {
  galleryItems: GalleryItem[];
  projectItems: ProjectItem[];
}) {
  const [introDone, setIntroDone] = useState(false);
  const [cursorReady, setCursorReady] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const activeThemeRef = useRef<"light" | "dark">("light");

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    void import("./FluidCursor");
  }, []);

  useEffect(() => {
    if (!introDone) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setCursorReady(true), {
        timeout: 600,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(() => setCursorReady(true), 400);
    return () => window.clearTimeout(id);
  }, [introDone]);

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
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

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateSectionAndTheme();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateSectionAndTheme();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <LanguageProvider>
        {!introDone && <IntroSplash onComplete={handleIntroComplete} />}
        {cursorReady && <FluidCursor activeThemeRef={activeThemeRef} />}
        <Navbar activeSection={activeSection} introDone={introDone} />
        <PageSections
          introDone={introDone}
          galleryItems={galleryItems}
          projectItems={projectItems}
        />
      </LanguageProvider>
    </MotionConfig>
  );
}
