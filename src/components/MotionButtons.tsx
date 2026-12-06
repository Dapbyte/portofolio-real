"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

export function HoverMotionScope({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="never">{children}</MotionConfig>;
}

export function CornerFillOverlay({
  colorClass = "bg-white",
}: {
  colorClass?: string;
}) {
  return (
    <motion.span
      aria-hidden="true"
      variants={{
        rest: { clipPath: "circle(0% at 0% 0%)" },
        hover: { clipPath: "circle(175% at 0% 0%)" },
      }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-0 rounded-full pointer-events-none ${colorClass}`}
    />
  );
}

export function DartingArrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden ${className}`}
    >
      <motion.span
        variants={{
          rest: { x: 0, opacity: 1 },
          hover: { x: 18, opacity: 0 },
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center justify-center"
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        variants={{
          rest: { x: -18, opacity: 0 },
          hover: { x: 0, opacity: 1 },
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 inline-flex items-center justify-center"
      >
        {children}
      </motion.span>
    </span>
  );
}
