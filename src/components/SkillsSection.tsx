"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/language-context";
import { SKILLS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

function SkillIcon({ id }: { id: string }) {
  switch (id) {
    case "laravel":
      return (
        <svg viewBox="0 0 32 32" className="w-9 h-9">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#FF2D20" />
          <path fill="#FFF" d="M12.2 9.5h3v10.2h5.2v2.8h-8.2V9.5z" />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 32 32" className="w-10 h-10">
          <ellipse cx="16" cy="16" rx="13.5" ry="8.5" fill="#777BB4" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="Inter,sans-serif"
            fontStyle="italic"
          >
            php
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className="w-9 h-9" fill="none">
          <circle cx="16" cy="16" r="2.6" fill="#38BDF8" />
          <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke="#38BDF8" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.7"
            stroke="#38BDF8"
            strokeWidth="1.6"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.7"
            stroke="#38BDF8"
            strokeWidth="1.6"
            transform="rotate(120 16 16)"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className="w-9 h-9">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <path
            fill="#18181B"
            d="M17.3 22.8c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.6-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.7-.9-1-1.6-1-.7 0-1.2.4-1.2 1 0 .7.4 1 1.5 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.7 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.5l2.1-1.3zm-7.8.2c.4.7.7 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.7-3.7 3.7-2 0-3.1-1-3.7-2.2l2-1.3z"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className="w-9 h-9">
          <path
            fill="#06B6D4"
            d="M16 8.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.4-3zM9 17c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.4-3z"
          />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className="w-9 h-9" fill="none">
          <ellipse cx="16" cy="9" rx="10" ry="4" stroke="#0284C7" strokeWidth="2" fill="#E0F2FE" />
          <path d="M6 9v14c0 2.2 4.5 4 10 4s10-1.8 10-4V9" stroke="#0284C7" strokeWidth="2" />
          <path d="M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4" stroke="#0284C7" strokeWidth="2" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className="w-9 h-9">
          <path
            fill="#3776AB"
            d="M15.8 4C11.5 4 11.8 5.9 11.8 5.9v2.8h4.2v.9H9.9S7 9.3 7 13.7s2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.3V6.3S20.3 4 15.8 4zm-2.3 1.4a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
          />
          <path
            fill="#FFD43B"
            d="M16.2 28c4.3 0 4-1.9 4-1.9v-2.8H16v-.9h6.1s2.9.3 2.9-4.1-2.5-4.2-2.5-4.2H21v2.1s.1 2.5-2.4 2.5h-4.2s-2.3 0-2.3 2.3v4.7S11.7 28 16.2 28zm2.3-1.4a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
          />
        </svg>
      );
    case "cpp":
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-9 h-9">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#00599C" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="Inter,sans-serif"
          >
            C++
          </text>
        </svg>
      );
  }
}

export function SkillsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rings = Array.from(
      section.querySelectorAll<SVGCircleElement>(".ring-progress")
    );
    const pctNums = Array.from(
      section.querySelectorAll<HTMLElement>(".skill-pct-num")
    );

    const ctx = gsap.context(() => {
      const animateRings = () => {
        rings.forEach((ring) => {
          ring.style.strokeDashoffset = ring.dataset.target || "0";
        });
        pctNums.forEach((pctEl) => {
          const targetVal = Number(pctEl.dataset.targetPct) || 0;
          const counter = { val: 0 };
          gsap.to(counter, {
            val: targetVal,
            duration: 1.15,
            ease: "power3.out",
            onUpdate: () => {
              pctEl.textContent = `${Math.round(counter.val)}%`;
            },
          });
        });
      };

      const resetRings = () => {
        rings.forEach((ring) => {
          ring.style.strokeDashoffset = String(2 * Math.PI * 34);
        });
      };

      gsap.from(".skills-heading", {
        y: 52,
        opacity: 0,
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".skills-heading",
          start: "top 86%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".skill-card", {
        y: 60,
        scale: 0.9,
        opacity: 0,
        duration: 1.15,
        stagger: 0.11,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#skills-grid",
          start: "top 86%",
          end: "bottom 14%",
          toggleActions: "play reverse play reverse",
          onEnter: animateRings,
          onEnterBack: animateRings,
          onLeave: resetRings,
          onLeaveBack: resetRings,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const r = 34;
  const circ = 2 * Math.PI * r;

  return (
    <section
      id="skill"
      ref={sectionRef}
      data-theme="light"
      className="relative z-20 bg-[#FAFAFA] text-[#0A0A0A] py-16 sm:py-22 px-6 sm:px-10"
    >
      <div className="max-w-[1180px] mx-auto">
        <div className="skills-heading max-w-[620px]">
          <h2 className="font-display font-bold text-[38px] sm:text-[52px] leading-[1.15] tracking-[-0.03em]">
            <span>{t("skills.h1")} </span>
            <span className="italic bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent inline-block py-1.5 -my-1.5 pr-2">
              {t("skills.h2").trim()}
            </span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-zinc-500 leading-relaxed">
            {t("skills.sub")}
          </p>
        </div>

        <div
          id="skills-grid"
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7"
        >
          {SKILLS.map((s) => (
            <div
              key={s.id}
              className="skill-card rounded-3xl p-7 sm:p-9 flex flex-col items-center text-center"
            >
              <div
                className="skill-glow"
                style={{
                  background: `radial-gradient(circle, ${s.glow} 0%, transparent 72%)`,
                }}
              />
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-24 h-24" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r={r}
                    fill="none"
                    stroke="rgba(0,0,0,0.06)"
                    strokeWidth="3.5"
                  />
                  <circle
                    className="ring-progress"
                    cx="40"
                    cy="40"
                    r={r}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={circ}
                    data-target={circ * (1 - s.pct / 100)}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <SkillIcon id={s.id} />
                </div>
              </div>
              <h3 className="mt-5 font-display font-bold text-[18px] text-[#0A0A0A]">
                {s.name}
              </h3>
              <p className="mt-1 text-[13px] text-zinc-400">{s.sub}</p>
              <span
                className="skill-pct-num mt-4 inline-block px-3 py-1 rounded-full text-[12px] font-mono font-medium tabular-nums"
                data-target-pct={s.pct}
                style={{ background: s.pillBg, color: s.pillText }}
              >
                {s.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
