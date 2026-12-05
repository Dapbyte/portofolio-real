"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/language-context";
import { EXPERIENCES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function ExperienceSection() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".exp-heading", {
        y: 52,
        opacity: 0,
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".exp-heading",
          start: "top 86%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.utils.toArray<HTMLElement>(".exp-card-reveal").forEach((el) => {
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 1.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timelineContainer = containerRef.current;
    const timelineFill = fillRef.current;
    if (!timelineContainer || !timelineFill) return;

    const expItems = Array.from(
      timelineContainer.querySelectorAll<HTMLElement>(".exp-item")
    );

    let targetTimelineP = 0.08;
    let currentTimelineP = 0.08;
    let timelineVel = 0;

    const updateTarget = () => {
      const rect = timelineContainer.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.6;
      targetTimelineP = clamp01(
        (triggerY - rect.top) / Math.max(rect.height, 1)
      );
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);
    updateTarget();

    let rafId = 0;
    const loop = () => {
      const force = (targetTimelineP - currentTimelineP) * 0.14;
      timelineVel = (timelineVel + force) * 0.72;
      currentTimelineP += timelineVel;

      const displayP = Math.max(0.03, Math.min(1.02, currentTimelineP));
      timelineFill.style.height = `${(displayP * 100).toFixed(2)}%`;

      expItems.forEach((item, idx) => {
        const threshold = idx / expItems.length;
        if (currentTimelineP >= threshold - 0.04) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-theme="dark"
      className="relative z-20 bg-[#040306] text-white py-20 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-[1180px] mx-auto">
        <div className="exp-heading max-w-[960px]">
          <h2 className="font-display font-bold text-[38px] sm:text-[52px] leading-[1.15] tracking-[-0.03em]">
            <span>{t("exp.h1")} </span>
            <span className="italic bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6] bg-clip-text text-transparent inline-block py-1.5 -my-1.5 pr-2">
              {t("exp.h2").trim()}
            </span>
          </h2>
          <p className="mt-3 text-[15px] text-zinc-400 leading-relaxed max-w-[640px]">
            {t("exp.sub")}
          </p>
        </div>

        <div
          id="timeline-container"
          ref={containerRef}
          className="relative mt-14 sm:mt-18"
        >
          <div className="absolute left-[11px] sm:left-[185px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full">
            <div
              id="timeline-fill"
              ref={fillRef}
              className="relative w-full rounded-full"
              style={{
                height: "10%",
                background: "linear-gradient(180deg, #38BDF8 0%, #FFFFFF 100%)",
                boxShadow: "0 0 14px rgba(56,189,248,0.85)",
              }}
            >
              <span id="timeline-orb" />
            </div>
          </div>

          <div id="experience-list" className="space-y-14 sm:space-y-16">
            {EXPERIENCES.map((e, i) => (
              <div
                key={`${e.period}-${e.role}`}
                className={`exp-item ${
                  i === 0 ? "active" : ""
                } relative grid grid-cols-1 sm:grid-cols-[170px_32px_1fr] gap-3 sm:gap-4 items-start pl-8 sm:pl-0`}
              >
                <div className="exp-card-reveal font-mono text-[11px] tracking-[0.14em] uppercase text-zinc-500 sm:text-right sm:pr-4 pt-1.5">
                  {e.period}
                </div>
                <div className="absolute left-[6px] sm:static flex justify-center pt-1.5">
                  <span className="exp-dot w-3 h-3 rounded-full bg-zinc-700 border-2 border-[#040306] block" />
                </div>
                <div className="exp-card-reveal sm:pl-4">
                  <h3 className="font-display font-bold text-[22px] sm:text-[26px] leading-tight text-white">
                    {e.role[lang]}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-zinc-400">
                    {e.org}
                  </p>
                  <p className="mt-3 text-[14px] sm:text-[15px] text-zinc-400 leading-relaxed max-w-[580px]">
                    {e.desc[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.05] border-white/[0.08] text-zinc-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
