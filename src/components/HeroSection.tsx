"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { PortraitEyeTracker } from "./PortraitEyeTracker";

interface HeroSectionProps {
  introDone: boolean;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const LETTERS = ["D", "A", "F", "F", "A"];
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ introDone }: HeroSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const wordmarkBackRef = useRef<HTMLDivElement>(null);
  const wordmarkFrontRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const homeTrack = sectionRef.current;
    const heroSticky = stickyRef.current;
    const heroBio = bioRef.current;
    const heroWordmarkBack = wordmarkBackRef.current;
    const heroWordmark = wordmarkFrontRef.current;
    const portraitStage = stageRef.current;
    if (
      !homeTrack ||
      !heroSticky ||
      !heroBio ||
      !heroWordmark ||
      !portraitStage
    ) {
      return;
    }

    let targetHeroP = 0;
    let smoothHeroP = 0;

    const updateTarget = () => {
      const trackRect = homeTrack.getBoundingClientRect();
      const scrollable = Math.max(homeTrack.offsetHeight - window.innerHeight, 1);
      targetHeroP = clamp01(-trackRect.top / scrollable);
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);
    updateTarget();

    let rafId = 0;
    const loop = () => {
      smoothHeroP += (targetHeroP - smoothHeroP) * 0.085;
      const p = smoothHeroP;

      const bgT = clamp01(p / 0.44);
      heroSticky.style.backgroundColor = `rgb(${Math.round(
        lerp(250, 8, bgT)
      )}, ${Math.round(lerp(250, 7, bgT))}, ${Math.round(lerp(247, 12, bgT))})`;

      if (introDone && p > 0.008) {
        const textFade = 1 - clamp01(p / 0.28);
        heroBio.style.opacity = textFade.toFixed(3);
        heroBio.style.transform = `translate3d(${(-p * 55).toFixed(1)}px, 0, 0)`;

        heroWordmark.style.opacity = textFade.toFixed(3);
        heroWordmark.style.transform = `translate3d(0, ${(p * 85).toFixed(1)}px, 0)`;
        if (heroWordmarkBack) {
          heroWordmarkBack.style.opacity = textFade.toFixed(3);
          heroWordmarkBack.style.transform = `translate3d(0, ${(p * 85).toFixed(1)}px, 0)`;
        }

        const scaleVal = lerp(1.0, 1.12, clamp01(p / 0.45));
        const driftT = clamp01((p - 0.36) / 0.64);
        const { x: tiltX, y: tiltY } = tiltRef.current;
        portraitStage.style.transform = `perspective(900px) translate3d(0, ${(
          -driftT *
          window.innerHeight *
          0.26
        ).toFixed(1)}px, 0) scale(${scaleVal.toFixed(3)}) rotateY(${(
          tiltY *
          (1 - driftT)
        ).toFixed(2)}deg) rotateX(${(tiltX * (1 - driftT)).toFixed(2)}deg)`;
        portraitStage.style.opacity = lerp(1, 0.22, driftT).toFixed(3);
      } else if (introDone) {
        const { x: tiltX, y: tiltY } = tiltRef.current;
        portraitStage.style.transform = `perspective(900px) rotateY(${tiltY.toFixed(
          2
        )}deg) rotateX(${tiltX.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
  }, [introDone]);

  return (
    <section id="hero" ref={sectionRef} data-theme="light">
      <div id="hero-sticky" ref={stickyRef} className="pt-16 pb-0">
        <div className="pointer-events-none md:absolute md:inset-0 z-30">
          <div className="max-w-[1380px] w-full h-full mx-auto relative px-4 sm:px-8 pt-8 md:pt-0">
            <div
              id="hero-bio-wrap"
              ref={bioRef}
              style={{ maxWidth: "340px" }}
              className="pointer-events-auto md:absolute md:left-8 md:top-[16%] w-full will-change-transform"
            >
              <motion.div
                initial={{ opacity: 0, x: -56, y: 40 }}
                animate={
                  introDone
                    ? { opacity: 1, x: 0, y: 0 }
                    : { opacity: 0, x: -56, y: 40 }
                }
                transition={{ duration: 1.25, delay: 0.2, ease: EASE_OUT }}
              >
                <div className="w-8 h-[2px] bg-[#18181B] mb-5" />
                <p className="text-[22px] sm:text-[25px] lg:text-[27px] leading-[1.26] tracking-[-0.025em] font-display">
                  <span className="font-bold text-[#0A0A0A]">{t("hero.b1")}</span>
                  <span className="font-medium text-[#9CA3AF]">{t("hero.m1")}</span>
                  <span className="font-bold text-[#0A0A0A]">{t("hero.b2")}</span>
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="relative w-full flex flex-col items-center justify-end mt-auto pt-2">
          <div
            id="hero-wordmark-back"
            ref={wordmarkBackRef}
            className="pointer-events-none absolute bottom-0 inset-x-0 flex justify-center z-10 overflow-hidden will-change-transform"
          >
            <h1
              className="hero-wordmark text-[#0A0A0A] whitespace-nowrap"
              aria-label="DAFFA"
            >
              {LETTERS.map((char, idx) => (
                <span key={idx} className="letter-mask">
                  <motion.span
                    className="letter-char"
                    initial={{ y: "120%", opacity: 0, scale: 0.75 }}
                    animate={
                      introDone
                        ? { y: "0%", opacity: 1, scale: 1 }
                        : { y: "120%", opacity: 0, scale: 0.75 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 14,
                      mass: 0.9,
                      delay: 0.15 + idx * 0.14,
                    }}
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <motion.div
            className="relative z-20"
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={
              introDone
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 60, scale: 0.92 }
            }
            transition={{ duration: 1.25, delay: 0.05, ease: EASE_OUT }}
          >
            <PortraitEyeTracker tiltRef={tiltRef} stageRef={stageRef} />
          </motion.div>

          <div
            id="hero-wordmark-wrap"
            ref={wordmarkFrontRef}
            className="pointer-events-none absolute bottom-0 inset-x-0 flex justify-center z-30 overflow-hidden will-change-transform"
          >
            <span
              aria-hidden="true"
              className="hero-wordmark wordmark-stroke whitespace-nowrap"
            >
              {LETTERS.map((char, idx) => (
                <span key={idx} className="letter-mask">
                  <motion.span
                    className="letter-char"
                    initial={{ y: "120%", opacity: 0, scale: 0.75 }}
                    animate={
                      introDone
                        ? { y: "0%", opacity: 1, scale: 1 }
                        : { y: "120%", opacity: 0, scale: 0.75 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 14,
                      mass: 0.9,
                      delay: 0.15 + idx * 0.14,
                    }}
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
