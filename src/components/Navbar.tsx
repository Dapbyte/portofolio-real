"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight, Globe } from "lucide-react";
import { MDA_SVG_PATH } from "./IntroSplash";
import { CornerFillOverlay, HoverMotionScope } from "./MotionButtons";
import { useLanguage } from "@/context/language-context";
import { scrollToSection } from "@/lib/utils";
import type { I18nKey } from "@/data/portfolio";

interface NavbarProps {
  activeSection: string;
  introDone: boolean;
}

const NAV_ITEMS: { id: string; key: I18nKey }[] = [
  { id: "hero", key: "nav.home" },
  { id: "about", key: "nav.about" },
  { id: "skill", key: "nav.skills" },
  { id: "work", key: "nav.projects" },
  { id: "gallery", key: "nav.gallery" },
  { id: "experience", key: "nav.experience" },
];

export function Navbar({ activeSection, introDone }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const brandRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updateIndicator = useCallback((sectionId: string) => {
    const target = linkRefs.current[sectionId];
    const indicator = indicatorRef.current;
    if (target && indicator) {
      indicator.style.width = `${target.offsetWidth}px`;
      indicator.style.transform = `translateX(${target.offsetLeft - 4}px)`;
    }
  }, []);

  useEffect(() => {
    updateIndicator(activeSection);
  }, [activeSection, lang, updateIndicator]);

  useEffect(() => {
    const onResize = () => updateIndicator(activeSection);
    window.addEventListener("resize", onResize);
    const timer = setTimeout(() => updateIndicator(activeSection), 120);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
    };
  }, [activeSection, updateIndicator]);

  useEffect(() => {
    if (brandRef.current) gsap.set(brandRef.current, { opacity: 0 });
    if (navRef.current) gsap.set(navRef.current, { y: -80, opacity: 0 });
    if (actionsRef.current) gsap.set(actionsRef.current, { y: -80, opacity: 0 });
  }, []);

  useEffect(() => {
    if (!introDone) return;

    const ctx = gsap.context(() => {
      if (brandRef.current) {
        gsap.to(brandRef.current, {
          opacity: 1,
          duration: 0.18,
          ease: "power2.out",
        });
      }
      if (navRef.current) {
        gsap.fromTo(
          navRef.current,
          { y: -80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.25,
            delay: 0.05,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
      if (actionsRef.current) {
        gsap.fromTo(
          actionsRef.current,
          { y: -80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.25,
            delay: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    });

    return () => ctx.revert();
  }, [introDone]);

  return (
    <header
      id="main-header"
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none"
    >
      <div className="max-w-[1380px] mx-auto grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <a
          href="#hero"
          id="brand-logo"
          ref={brandRef}
          title="Back to top"
          onClick={(e) => scrollToSection("hero", e)}
          className="justify-self-start pointer-events-auto h-10 px-3.5 rounded-full bg-[#0A0A0A] border border-white/15 flex items-center justify-center shadow-lg hover:scale-105 transition-transform shrink-0"
        >
          <svg
            viewBox="0 0 1024 501"
            className="h-[18px] w-auto"
            aria-label="MDA"
          >
            <path d={MDA_SVG_PATH} fill="#FFFFFF" fillRule="evenodd" />
          </svg>
        </a>

        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="justify-self-center pointer-events-auto relative hidden md:flex items-center bg-[#18181B]/95 backdrop-blur-md p-1 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.18)] border border-white/10"
        >
          <div id="nav-indicator" ref={indicatorRef} />
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                data-section={item.id}
                onClick={(e) => scrollToSection(item.id, e)}
                className={`nav-link px-4 py-1.5 text-[13px] font-medium whitespace-nowrap ${
                  isActive
                    ? "text-[#0A0A0A]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {t(item.key)}
              </a>
            );
          })}
        </nav>

        <div
          ref={actionsRef}
          className="justify-self-end col-start-3 pointer-events-auto flex items-center gap-2 shrink-0"
        >
          <HoverMotionScope>
            <div className="flex items-center bg-[#18181B]/95 backdrop-blur-md p-1 rounded-full border border-white/10 shadow-lg text-[11px] font-semibold">
              <motion.button
                type="button"
                id="lang-en"
                onClick={() => setLang("en")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 450, damping: 26 }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors ${
                  lang === "en"
                    ? "bg-white text-[#0A0A0A]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                <Globe className="w-3 h-3" />
                EN
              </motion.button>
              <motion.button
                type="button"
                id="lang-id"
                onClick={() => setLang("id")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 450, damping: 26 }}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  lang === "id"
                    ? "bg-white text-[#0A0A0A]"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                ID
              </motion.button>
            </div>

            <motion.a
              href="#contact"
              onClick={(e) => scrollToSection("contact", e)}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              variants={{
                rest: { scale: 1 },
                hover: { scale: 1.03, y: -1.5 },
                tap: { scale: 0.97, y: 0 },
              }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="group relative overflow-hidden flex items-center whitespace-nowrap bg-[#18181B]/95 text-white text-[12px] sm:text-[13px] font-medium px-4 py-2 rounded-full border border-white/15 shadow-lg"
            >
              <CornerFillOverlay colorClass="bg-white" />
              <span className="relative z-10 inline-flex items-center gap-1.5 group-hover:text-[#0A0A0A] transition-colors duration-300">
                <span>{t("nav.contact")}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </span>
            </motion.a>
          </HoverMotionScope>
        </div>
      </div>
    </header>
  );
}
