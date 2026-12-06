"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/language-context";
import { scrollToSection } from "@/lib/utils";
import {
  CornerFillOverlay,
  DartingArrow,
  HoverMotionScope,
} from "./MotionButtons";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-heading", {
        y: 56,
        opacity: 0,
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top 86%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".about-para", {
        y: 44,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-para",
          start: "top 86%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".about-cta", {
        scale: 0.9,
        y: 36,
        opacity: 0,
        duration: 1.15,
        stagger: 0.16,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-cta",
          start: "top 90%",
          end: "bottom 10%",
          toggleActions: "play reverse play reverse",
        },
      });

      const metaTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-meta-card",
          start: "top 86%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
        },
      });

      metaTl
        .from(".about-meta-card", {
          y: 56,
          scale: 0.94,
          opacity: 0,
          duration: 1.2,
          ease: "power2.out",
        })
        .from(
          ".about-meta-row",
          {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=0.65"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-theme="dark"
      className="relative z-20 bg-[#08070C] text-white py-20 sm:py-24 px-6 sm:px-10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute right-[-10%] top-[18%] w-[540px] h-[540px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.18) 0%, rgba(8,7,12,0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1180px] mx-auto">
        <h2 className="about-heading font-display font-bold text-[36px] sm:text-[54px] md:text-[64px] leading-[1.15] tracking-[-0.03em] max-w-[920px]">
          <span>{t("about.h1")} </span>
          <span className="italic bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6] bg-clip-text text-transparent inline-block py-1.5 -my-1.5 pr-2">
            {t("about.h2").trim()}
          </span>
        </h2>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5 text-[15px] sm:text-[16px] leading-[1.7] text-[#A1A1AA]">
            <p className="about-para">{t("about.p1")}</p>
            <p className="about-para">{t("about.p2")}</p>

            <HoverMotionScope>
              <div className="pt-4 flex flex-wrap items-center gap-3.5">
                <motion.a
                  href="#work"
                  onClick={(e) => scrollToSection("work", e)}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  variants={{
                    rest: { scale: 1 },
                    hover: { y: -2, scale: 1.02 },
                    tap: { y: 0, scale: 0.98 },
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  className="about-cta group relative overflow-hidden inline-flex items-center bg-white text-[#0A0A0A] text-[14px] font-semibold px-7 py-3.5 rounded-full"
                >
                  <CornerFillOverlay colorClass="bg-[#52A8FF]" />
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{t("about.cta1")}</span>
                    <DartingArrow className="w-4 h-4">&rarr;</DartingArrow>
                  </span>
                </motion.a>
                <motion.a
                  href="#contact"
                  onClick={(e) => scrollToSection("contact", e)}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  variants={{
                    rest: { scale: 1 },
                    hover: { y: -2, scale: 1.02 },
                    tap: { y: 0, scale: 0.98 },
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  className="about-cta group relative overflow-hidden inline-flex items-center bg-transparent text-white text-[14px] font-medium px-7 py-3.5 rounded-full border border-white/20"
                >
                  <CornerFillOverlay colorClass="bg-white" />
                  <span className="relative z-10 group-hover:text-[#0A0A0A] transition-colors duration-300">
                    {t("about.cta2")}
                  </span>
                </motion.a>
              </div>
            </HoverMotionScope>
          </div>

          <div className="lg:col-span-6">
            <div className="about-meta-card bg-[#0C0B10]/90 border border-white/[0.08] rounded-3xl p-7 sm:p-9 backdrop-blur-md">
              <div className="divide-y divide-white/[0.07]">
                <div className="about-meta-row py-3.5 first:pt-0 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-500">
                    {t("meta.roleL")}
                  </span>
                  <span className="text-[14px] font-medium text-white text-right">
                    Fullstack &amp; ML Engineer
                  </span>
                </div>
                <div className="about-meta-row py-3.5 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-500">
                    {t("meta.eduL")}
                  </span>
                  <span className="text-[14px] font-medium text-white text-right">
                    {t("meta.eduV")}
                  </span>
                </div>
                <div className="about-meta-row py-3.5 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-500">
                    {t("meta.locL")}
                  </span>
                  <span className="text-[14px] font-medium text-white text-right">
                    Surabaya, Indonesia
                  </span>
                </div>
                <div className="about-meta-row py-3.5 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-500">
                    {t("meta.statL")}
                  </span>
                  <span className="text-[14px] font-medium text-white text-right">
                    {t("meta.statV")}
                  </span>
                </div>
                <div className="about-meta-row py-3.5 last:pb-0 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-500">
                    {t("meta.focL")}
                  </span>
                  <span className="text-[14px] font-medium text-white text-right">
                    {t("meta.focV")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
