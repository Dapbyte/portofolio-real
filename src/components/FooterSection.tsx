"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/context/language-context";
import { CONTACT_INFO } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";
import {
  CornerFillOverlay,
  DartingArrow,
  HoverMotionScope,
} from "./MotionButtons";

gsap.registerPlugin(ScrollTrigger);

async function copyText(text: string, label: string) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      toast.success(label);
      return;
    }
  } catch {
    // fallback below
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } catch {
    // ignore
  }
  document.body.removeChild(ta);
  toast.success(label);
}

const SOCIAL_LINKS = [
  { name: "GitHub", href: CONTACT_INFO.github },
  { name: "LinkedIn", href: CONTACT_INFO.linkedin },
  { name: "Instagram", href: CONTACT_INFO.instagram },
];

export function FooterSection() {
  const { t } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-cta-block", {
        y: 52,
        scale: 0.94,
        opacity: 0,
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-cta-block",
          start: "top 86%",
          end: "bottom 10%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".footer-col", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.16,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-links-grid",
          start: "top 88%",
          end: "bottom 8%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".footer-wordmark", {
        y: 80,
        opacity: 0,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-wordmark",
          start: "top 95%",
          end: "bottom 5%",
          toggleActions: "play reverse play reverse",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      data-theme="dark"
      className="relative z-20 bg-[#040306] text-white pt-18 sm:pt-24 pb-0 px-6 sm:px-10 overflow-hidden"
    >
      <div className="max-w-[1180px] mx-auto">
        <div className="footer-cta-block">
          <h2 className="font-display font-bold text-[44px] sm:text-[68px] md:text-[82px] leading-[1.08] tracking-[-0.035em]">
            <span className="block">{t("foot.h1")}</span>
            <span className="block italic bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6] bg-clip-text text-transparent py-1.5 -my-1.5 pr-2">
              {t("foot.h2")}
            </span>
          </h2>
          <p className="mt-5 text-[15px] sm:text-[17px] text-zinc-400 max-w-[520px] leading-relaxed">
            {t("foot.sub")}
          </p>

          <HoverMotionScope>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                id="copy-email-btn"
                onClick={() =>
                  copyText(
                    CONTACT_INFO.email,
                    `Email copied: ${CONTACT_INFO.email}`
                  )
                }
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                variants={{
                  rest: { scale: 1 },
                  hover: { y: -2, scale: 1.02 },
                  tap: { y: 0, scale: 0.98 },
                }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="group relative overflow-hidden inline-flex items-center bg-white text-[#0A0A0A] text-[15px] font-semibold pl-7 pr-3 py-3 rounded-full"
              >
                <CornerFillOverlay colorClass="bg-[#52A8FF]" />
                <span className="relative z-10 inline-flex items-center gap-3.5">
                  <span>{CONTACT_INFO.email}</span>
                  <span className="w-8 h-8 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center">
                    <DartingArrow className="w-4 h-4">
                      <ArrowUpRight className="w-4 h-4" />
                    </DartingArrow>
                  </span>
                </span>
              </motion.button>
              <motion.button
                type="button"
                id="back-to-top-outro"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                variants={{
                  rest: { scale: 1 },
                  hover: { y: -2, scale: 1.02 },
                  tap: { y: 0, scale: 0.98 },
                }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="group relative overflow-hidden inline-flex items-center bg-transparent text-white text-[14px] font-medium px-7 py-3.5 rounded-full border border-white/20"
              >
                <CornerFillOverlay colorClass="bg-white" />
                <span className="relative z-10 inline-flex items-center gap-2 group-hover:text-[#0A0A0A] transition-colors duration-300">
                  <span>{t("foot.top")}</span>
                  <motion.span
                    variants={{ rest: { y: 0 }, hover: { y: -3 } }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                    className="inline-block"
                  >
                    &uarr;
                  </motion.span>
                </span>
              </motion.button>
            </div>
          </HoverMotionScope>
        </div>

        <div className="footer-links-grid mt-16 pt-12 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 gap-10 text-[14px]">
          <div className="footer-col">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-4">
              MENU
            </p>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <a
                  href="#hero"
                  onClick={(e) => scrollToSection("hero", e)}
                  className="hover:text-white transition-colors"
                >
                  {t("nav.home")}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollToSection("about", e)}
                  className="hover:text-white transition-colors"
                >
                  {t("nav.about")}
                </a>
              </li>
              <li>
                <a
                  href="#skill"
                  onClick={(e) => scrollToSection("skill", e)}
                  className="hover:text-white transition-colors"
                >
                  {t("nav.skills")}
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => scrollToSection("work", e)}
                  className="hover:text-white transition-colors"
                >
                  {t("nav.projects")}
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => scrollToSection("gallery", e)}
                  className="hover:text-white transition-colors"
                >
                  {t("nav.gallery")}
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  onClick={(e) => scrollToSection("experience", e)}
                  className="hover:text-white transition-colors"
                >
                  {t("nav.experience")}
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-4">
              SOCIAL
            </p>
            <HoverMotionScope>
              <ul className="space-y-2.5 text-zinc-300">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.name}>
                    <motion.a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial="rest"
                      whileHover="hover"
                      whileTap="tap"
                      variants={{
                        rest: { x: 0 },
                        hover: { x: 2 },
                        tap: { scale: 0.98 },
                      }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>{s.name}</span>
                      <motion.span
                        variants={{
                          rest: { rotate: 0, opacity: 0.6 },
                          hover: { rotate: 90, opacity: 1 },
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 22 }}
                        className="inline-flex items-center justify-center"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </motion.span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </HoverMotionScope>
          </div>

          <div className="footer-col col-span-2 sm:col-span-1">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-zinc-500 mb-4">
              CONTACT
            </p>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <button
                  type="button"
                  id="footer-email-link"
                  onClick={() =>
                    copyText(
                      CONTACT_INFO.email,
                      `Email copied: ${CONTACT_INFO.email}`
                    )
                  }
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_INFO.email}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      CONTACT_INFO.phone,
                      `Phone copied: ${CONTACT_INFO.phone}`
                    )
                  }
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_INFO.phone}
                </button>
              </li>
              <li className="text-zinc-400">{CONTACT_INFO.location}</li>
              <li className="flex items-center gap-2 text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#22C55E]" />
                <span>{t("meta.statV")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
          <span>&copy; 2026 DAFFA.DEV &mdash; All rights reserved</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </div>

      <div className="mt-8 w-full flex justify-center overflow-hidden">
        <div className="footer-wordmark whitespace-nowrap translate-y-[10%]">
          DAFFA DEV
        </div>
      </div>
    </footer>
  );
}
