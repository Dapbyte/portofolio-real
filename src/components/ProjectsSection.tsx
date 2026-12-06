"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/context/language-context";
import { CONTACT_INFO, type ProjectItem } from "@/data/portfolio";
import {
  CornerFillOverlay,
  DartingArrow,
  HoverMotionScope,
} from "./MotionButtons";
import {
  getProjectGallery,
  isImageDecoded,
  markImageDecoded,
} from "@/lib/image-warmup";

gsap.registerPlugin(ScrollTrigger);

function TechLogo({ id }: { id: string }) {
  switch (id) {
    case "laravel":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#FF2D20" />
          <path fill="#FFF" d="M12.2 9.5h3v10.2h5.2v2.8h-8.2V9.5z" />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0">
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
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none">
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
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="800"
            fontFamily="Inter,sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#18181B"
            fontSize="11"
            fontWeight="800"
            fontFamily="Inter,sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <path
            fill="#06B6D4"
            d="M16 8.5c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.4-3zM9 17c-3.7 0-6 1.8-7 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.4 3 3.7 0 6-1.8 7-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.4-3z"
          />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none">
          <ellipse cx="16" cy="9" rx="10" ry="4" stroke="#38BDF8" strokeWidth="2" fill="#0C4A6E" />
          <path d="M6 9v14c0 2.2 4.5 4 10 4s10-1.8 10-4V9" stroke="#38BDF8" strokeWidth="2" />
          <path d="M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#0DB7ED" />
          <path
            fill="#FFFFFF"
            d="M9 14h3v3H9v-3zm4 0h3v3h-3v-3zm4 0h3v3h-3v-3zm-4-4h3v3h-3v-3zm-4 8h13c-.5 3-3 5-6.5 5S9.5 21 9 18z"
          />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <path fill="#FFA000" d="M7 24L11 6l5 9z" />
          <path fill="#FFCA28" d="M7 24l14-14 4 14-9 5z" />
        </svg>
      );
    case "sheets":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="6" y="4" width="20" height="24" rx="3" fill="#0F9D58" />
          <path stroke="#FFF" strokeWidth="1.8" d="M10 13h12M10 18h12M15 10v12" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <path
            fill="#3776AB"
            d="M15.8 4C11.5 4 11.8 5.9 11.8 5.9v2.8h4.2v.9H9.9S7 9.3 7 13.7s2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.3V6.3S20.3 4 15.8 4z"
          />
          <path
            fill="#FFD43B"
            d="M16.2 28c4.3 0 4-1.9 4-1.9v-2.8H16v-.9h6.1s2.9.3 2.9-4.1-2.5-4.2-2.5-4.2H21v2.1s.1 2.5-2.4 2.5h-4.2s-2.3 0-2.3 2.3v4.7S11.7 28 16.2 28z"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#00599C" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontWeight="800"
            fontFamily="Inter,sans-serif"
          >
            C++
          </text>
        </svg>
      );
    case "pytorch":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <circle cx="16" cy="17" r="9" fill="none" stroke="#EE4C2C" strokeWidth="3" />
          <circle cx="20" cy="9" r="2.2" fill="#EE4C2C" />
        </svg>
      );
    case "opencv":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <circle cx="16" cy="9" r="4.5" fill="none" stroke="#FF3B30" strokeWidth="2.8" />
          <circle cx="9.5" cy="21" r="4.5" fill="none" stroke="#34C759" strokeWidth="2.8" />
          <circle cx="22.5" cy="21" r="4.5" fill="none" stroke="#007AFF" strokeWidth="2.8" />
        </svg>
      );
    case "roboflow":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#6706CE" />
          <rect x="10" y="10" width="12" height="12" rx="2" fill="none" stroke="#FFF" strokeWidth="2" />
        </svg>
      );
    case "ros2":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#22314E" />
          <circle cx="10.5" cy="11" r="2.2" fill="#38BDF8" />
          <circle cx="16" cy="11" r="2.2" fill="#38BDF8" />
          <circle cx="21.5" cy="11" r="2.2" fill="#38BDF8" />
          <circle cx="10.5" cy="16.5" r="2.2" fill="#FFFFFF" />
          <circle cx="16" cy="16.5" r="2.2" fill="#FFFFFF" />
          <circle cx="21.5" cy="16.5" r="2.2" fill="#FFFFFF" />
          <circle cx="10.5" cy="22" r="2.2" fill="#38BDF8" />
          <circle cx="16" cy="22" r="2.2" fill="#38BDF8" />
          <circle cx="21.5" cy="22" r="2.2" fill="#38BDF8" />
        </svg>
      );
    case "gazebo":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <polygon points="16,4 27,10 27,22 16,28 5,22 5,10" fill="#F58220" />
          <path d="M16 4v12l11-6M16 16L5 10M16 16v12" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#339933" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8"
            fontWeight="800"
            fontFamily="Inter,sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "puppeteer":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#01D8A2" />
          <circle cx="16" cy="15" r="5.5" fill="none" stroke="#0B1F1A" strokeWidth="2.2" />
          <path d="M11 22h10" stroke="#0B1F1A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "mcp":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#18181B" />
          <path
            d="M10 21V11l4 5 4-5v10M22 12v8"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tidb":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <polygon points="16,4 27,10 27,22 16,28 5,22 5,10" fill="#E30C34" />
          <path d="M11 12h10M16 12v10" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "vitest":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#729B1B" />
          <path d="M10 11l6 11 6-11" fill="none" stroke="#FCC72B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#0A0A0A" />
          <polygon points="16,9 24,22 8,22" fill="#FFFFFF" />
        </svg>
      );
    case "render":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#000000" />
          <circle cx="13" cy="14" r="4" fill="#46E3B7" />
          <path d="M13 18h6a4 4 0 0 1 0 8h-6z" fill="#46E3B7" />
        </svg>
      );
    case "jetson":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#76B900" />
          <path fill="#FFF" d="M10 10h12v12H10z" opacity="0.25" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="Inter,sans-serif"
          >
            NV
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#27272A" />
          <path d="M12 12l-3 4 3 4M20 12l3 4-3 4M17 10l-2 12" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

const CARD_IMAGE_SIZES = "(max-width: 768px) 92vw, 540px";
const MODAL_IMAGE_SIZES = "(max-width: 768px) 92vw, 480px";

function FadeImage({
  src,
  alt,
  className,
  sizes = CARD_IMAGE_SIZES,
  quality = 75,
  skeletonClassName = "bg-zinc-200/85",
  draggable,
  priority = false,
  progressiveThumb = false,
  onDimensions,
}: {
  src: string;
  alt: string;
  className: string;
  sizes?: string;
  quality?: number;
  skeletonClassName?: string;
  draggable?: boolean;
  priority?: boolean;
  progressiveThumb?: boolean;
  onDimensions?: (w: number, h: number) => void;
}) {
  const isSvg = src.toLowerCase().endsWith(".svg");
  const cacheKey = `${src}|${quality}`;
  const [loaded, setLoaded] = useState(() => isImageDecoded(cacheKey));
  const onDimRef = useRef(onDimensions);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    onDimRef.current = onDimensions;
  }, [onDimensions]);

  const revealNode = useCallback(
    (node: HTMLImageElement, instant = false) => {
      if (node.naturalWidth > 0 && node.naturalHeight > 0) {
        onDimRef.current?.(node.naturalWidth, node.naturalHeight);
      }
      markImageDecoded(cacheKey);
      if (instant || typeof node.decode !== "function") {
        if (mountedRef.current) setLoaded(true);
        return;
      }
      node
        .decode()
        .catch(() => {})
        .finally(() => {
          if (mountedRef.current) setLoaded(true);
        });
    },
    [cacheKey]
  );

  const imgRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (node && node.complete && node.naturalWidth > 0) {
        revealNode(node, true);
      }
    },
    [revealNode]
  );

  return (
    <>
      {!loaded && !progressiveThumb && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${skeletonClassName}`}
        />
      )}
      {progressiveThumb && !loaded && (
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          fill
          sizes={CARD_IMAGE_SIZES}
          quality={70}
          unoptimized={isSvg}
          draggable={false}
          className={`${className} blur-[2px] scale-[1.01]`}
        />
      )}
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        unoptimized={isSvg}
        priority={priority}
        decoding="async"
        draggable={draggable}
        onLoad={(e) => revealNode(e.currentTarget)}
        onError={() => {
          if (mountedRef.current) setLoaded(true);
        }}
        className={`${className} transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

function ProjectCardMedia({
  images,
  title,
  active,
}: {
  images: string[];
  title: string;
  active: boolean;
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!active || images.length <= 1) {
      if (idx !== 0) {
        const resetTimer = window.setTimeout(() => setIdx(0), 0);
        return () => window.clearTimeout(resetTimer);
      }
      return;
    }
    const delay = idx === 0 ? 120 : 2400;
    const timer = window.setTimeout(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [active, idx, images.length]);

  const renderedImages = active ? images : images.slice(0, 1);
  const safeIdx =
    active && renderedImages.length > 1 ? idx % renderedImages.length : 0;

  return (
    <div className="project-card-media relative rounded-[18px] overflow-hidden aspect-[16/10] bg-zinc-200">
      <div
        className="flex w-full h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${safeIdx * 100}%)` }}
      >
        {renderedImages.map((src, i) => (
          <div key={`${src}-${i}`} className="relative w-full h-full shrink-0">
            <FadeImage
              src={src}
              alt={`${title} ${i + 1}`}
              sizes={CARD_IMAGE_SIZES}
              quality={70}
              className="project-img object-cover"
            />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65">
          {images.map((_, dotIdx) => (
            <span
              key={dotIdx}
              className={`h-1 rounded-full transition-all duration-300 ${
                dotIdx === safeIdx ? "w-4 bg-white" : "w-1 bg-white/45"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const ProjectCard = memo(function ProjectCard({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}) {
  const [active, setActive] = useState(false);
  const hoverTimerRef = useRef<number | null>(null);
  const gallery = getProjectGallery(project);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearHoverTimer, [clearHoverTimer]);

  return (
    <article
      onClick={() => onOpen(project)}
      onMouseEnter={() => {
        if (gallery.length <= 1) return;
        clearHoverTimer();
        hoverTimerRef.current = window.setTimeout(() => {
          setActive(true);
          hoverTimerRef.current = null;
        }, 250);
      }}
      onMouseLeave={() => {
        clearHoverTimer();
        setActive(false);
      }}
      onFocus={() => {
        if (gallery.length > 1) setActive(true);
      }}
      onBlur={() => {
        clearHoverTimer();
        setActive(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      role="button"
      tabIndex={0}
      className="project-card rounded-[28px] p-5 sm:p-6 flex flex-col justify-between cursor-pointer text-left"
    >
      <ProjectCardMedia images={gallery} title={project.title} active={active} />
      <div className="mt-4 px-1">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            {project.period}
          </span>
          <span className="text-[12px] font-medium text-zinc-500">
            {project.role}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech.name}
              title={tech.name}
              aria-label={tech.name}
              className="w-9 h-9 rounded-xl bg-white border border-black/[0.06] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            >
              <TechLogo id={tech.id} />
            </span>
          ))}
        </div>
        <div className="mt-3.5 flex items-end justify-between gap-4">
          <h3 className="font-display font-bold text-[19px] sm:text-[21px] leading-snug text-[#0A0A0A] max-w-[85%]">
            {project.title}
          </h3>
          <span
            className="project-arrow shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm"
            aria-hidden="true"
          >
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </article>
  );
});

const ProjectModalBody = memo(function ProjectModalBody({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [trackIdx, setTrackIdx] = useState(() =>
    project.images.length > 1 ? 1 : 0
  );
  const [skipTransition, setSkipTransition] = useState(false);
  const [isModalMediaHovered, setIsModalMediaHovered] = useState(false);
  const [landscapeMap, setLandscapeMap] = useState<Record<string, boolean>>({});
  const swipeStartX = useRef<number | null>(null);

  const galleryImages = getProjectGallery(project);
  const total = galleryImages.length;
  const trackSlides =
    total > 1
      ? [galleryImages[total - 1], ...galleryImages, galleryImages[0]]
      : galleryImages;
  const safeIdx = total > 1 ? (trackIdx - 1 + total) % total : 0;

  const handleSlide = useCallback(
    (dir: -1 | 1) => {
      if (total <= 1) return;
      setSkipTransition(false);
      setTrackIdx((prev) => {
        if (prev <= 0 && dir < 0) return total - 1;
        if (prev >= total + 1 && dir > 0) return 2;
        return prev + dir;
      });
    },
    [total]
  );

  useEffect(() => {
    if (total <= 1 || isModalMediaHovered) return;
    const timer = window.setTimeout(() => {
      handleSlide(1);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [total, trackIdx, isModalMediaHovered, handleSlide]);

  useEffect(() => {
    if (total <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handleSlide(-1);
      } else if (e.key === "ArrowRight") {
        handleSlide(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [total, handleSlide]);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 md:grid-cols-12 h-[88vh] md:h-[580px] max-h-[88vh] bg-[#08070C] border border-white/10 rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
    >
      {/* Left Group: Horizontal Slide Track (same feel as card hover) */}
      <div
        onMouseEnter={() => setIsModalMediaHovered(true)}
        onMouseLeave={() => setIsModalMediaHovered(false)}
        onPointerDown={(e) => {
          swipeStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipeStartX.current === null) return;
          const deltaX = e.clientX - swipeStartX.current;
          swipeStartX.current = null;
          if (Math.abs(deltaX) > 40) {
            handleSlide(deltaX < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          swipeStartX.current = null;
        }}
        className="md:col-span-6 relative bg-[#040306] border-b md:border-b-0 md:border-r border-white/[0.08] h-[250px] md:h-full overflow-hidden touch-pan-y select-none"
      >
        <div className="relative w-full h-full overflow-hidden">
          <div
            onTransitionEnd={(e) => {
              if (e.target !== e.currentTarget || total <= 1) return;
              if (trackIdx === 0) {
                setSkipTransition(true);
                setTrackIdx(total);
              } else if (trackIdx === total + 1) {
                setSkipTransition(true);
                setTrackIdx(1);
              }
            }}
            className={`flex w-full h-full ${
              skipTransition
                ? "transition-none"
                : "transition-transform duration-700 ease-out"
            }`}
            style={{ transform: `translateX(-${trackIdx * 100}%)` }}
          >
            {trackSlides.map((src, i) => {
              const isLandscape = landscapeMap[src] ?? true;
              const logicalIdx = total > 1 ? (i - 1 + total) % total : 0;
              return (
                <div
                  key={`${src}-${i}`}
                  className="relative w-full h-full shrink-0 flex items-center justify-center overflow-hidden"
                >
                  <FadeImage
                    src={src}
                    alt={`${project.title} preview ${logicalIdx + 1}`}
                    sizes={MODAL_IMAGE_SIZES}
                    quality={85}
                    progressiveThumb={logicalIdx === 0}
                    skeletonClassName="bg-white/[0.06]"
                    draggable={false}
                    priority={logicalIdx <= 1}
                    onDimensions={(naturalWidth, naturalHeight) => {
                      const nextLandscape = naturalWidth > naturalHeight;
                      setLandscapeMap((prev) =>
                        prev[src] === nextLandscape
                          ? prev
                          : { ...prev, [src]: nextLandscape }
                      );
                    }}
                    className={
                      isLandscape
                        ? "object-contain pointer-events-none"
                        : "object-cover pointer-events-none"
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>

        <motion.button
          type="button"
          onClick={() => handleSlide(-1)}
          disabled={total <= 1}
          aria-label="Previous image"
          whileHover={
            total > 1 && !prefersReducedMotion ? { scale: 1.08 } : undefined
          }
          whileTap={
            total > 1 && !prefersReducedMotion ? { scale: 0.92 } : undefined
          }
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className={`absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center transition-colors duration-200 ${
            total > 1
              ? "hover:bg-black/85 cursor-pointer"
              : "opacity-35 cursor-not-allowed"
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>
        <motion.button
          type="button"
          onClick={() => handleSlide(1)}
          disabled={total <= 1}
          aria-label="Next image"
          whileHover={
            total > 1 && !prefersReducedMotion ? { scale: 1.08 } : undefined
          }
          whileTap={
            total > 1 && !prefersReducedMotion ? { scale: 0.92 } : undefined
          }
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className={`absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 border border-white/15 text-white flex items-center justify-center transition-colors duration-200 ${
            total > 1
              ? "hover:bg-black/85 cursor-pointer"
              : "opacity-35 cursor-not-allowed"
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 border border-white/10">
          {total > 1 && (
            <div className="flex items-center gap-1.5">
              {galleryImages.map((_, dotIdx) => (
                <motion.button
                  key={dotIdx}
                  type="button"
                  onClick={() => {
                    setSkipTransition(false);
                    setTrackIdx(total > 1 ? dotIdx + 1 : 0);
                  }}
                  aria-label={`Slide ${dotIdx + 1}`}
                  whileHover={!prefersReducedMotion ? { scale: 1.25 } : undefined}
                  whileTap={!prefersReducedMotion ? { scale: 0.9 } : undefined}
                  transition={{ duration: 0.15 }}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    dotIdx === safeIdx
                      ? "w-5 bg-[#52A8FF]"
                      : "w-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          )}
          <span className="font-mono text-[10px] text-zinc-300">
            {safeIdx + 1} / {total}
          </span>
        </div>
      </div>

      {/* Right Group: Info, Scrollable Tabs, & Interactive Actions */}
      <div className="md:col-span-6 bg-[#0C0B10] p-6 sm:p-8 flex flex-col h-full min-h-0 overflow-hidden relative">
        <motion.button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:rotate-90"
        >
          <X className="w-4 h-4" />
        </motion.button>

        <DialogHeader className="pr-10 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
            <span>{project.period}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-[#52A8FF]">{project.role}</span>
          </div>
          <DialogTitle className="font-display font-bold text-[22px] sm:text-[26px] leading-snug text-white text-left">
            {project.title}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {project.desc[lang]}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="background" className="mt-5 flex-1 min-h-0 flex flex-col">
          <div className="shrink-0 self-start">
            <TabsList className="bg-[#040306] border border-white/[0.08] p-1 rounded-full">
              <TabsTrigger
                value="background"
                className="rounded-full px-4 py-1.5 text-[13px] text-zinc-400 hover:text-white data-[state=active]:bg-white data-[state=active]:text-[#0A0A0A] transition-colors"
              >
                {t("proj.tabBg")}
              </TabsTrigger>
              <TabsTrigger
                value="tech"
                className="rounded-full px-4 py-1.5 text-[13px] text-zinc-400 hover:text-white data-[state=active]:bg-white data-[state=active]:text-[#0A0A0A] transition-colors"
              >
                {t("proj.tabTech")}
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="mt-4 flex-1 min-h-0 overflow-y-auto pr-2">
            <TabsContent value="background" className="mt-0 space-y-4">
              <p className="text-[14px] sm:text-[15px] text-zinc-300 leading-relaxed">
                {project.desc[lang]}
              </p>
              <ul className="space-y-2.5 text-[13px] sm:text-[14px] text-zinc-400">
                {project.highlights[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#52A8FF] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="tech" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3 rounded-2xl bg-[#040306] border border-white/[0.08] hover:border-[#52A8FF]/40 p-3.5 transition-colors"
                  >
                    <TechLogo id={tech.id} />
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-white truncate">
                        {tech.name}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate">
                        {tech.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </div>
        </Tabs>

        {(project.repoUrl || project.liveUrl) && (
          <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3 shrink-0">
            {project.repoUrl && (
              <HoverMotionScope>
                <motion.a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  variants={{
                    rest: { scale: 1 },
                    hover: { y: -2, scale: 1.02 },
                    tap: { y: 0, scale: 0.98 },
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  className="group relative overflow-hidden inline-flex items-center px-5 py-2.5 rounded-full bg-[#040306] text-white text-[13px] font-medium border border-white/15"
                >
                  <CornerFillOverlay colorClass="bg-white" />
                  <span className="relative z-10 inline-flex items-center gap-2.5 group-hover:text-[#0A0A0A] transition-colors duration-300">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>{t("proj.repo")}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </motion.a>
              </HoverMotionScope>
            )}
            {project.liveUrl && (
              <HoverMotionScope>
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  variants={{
                    rest: { scale: 1 },
                    hover: { y: -2, scale: 1.02 },
                    tap: { y: 0, scale: 0.98 },
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  className="group relative overflow-hidden inline-flex items-center px-5 py-2.5 rounded-full bg-[#52A8FF] text-[#040306] text-[13px] font-semibold shadow-[0_0_24px_rgba(82,168,255,0.25)] hover:shadow-[0_0_28px_rgba(56,189,248,0.45)]"
                >
                  <CornerFillOverlay colorClass="bg-white" />
                  <span className="relative z-10 inline-flex items-center gap-2.5">
                    <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span>{t("proj.live")}</span>
                  </span>
                </motion.a>
              </HoverMotionScope>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
});

export function ProjectsSection({ items }: { items: ProjectItem[] }) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isVisible, setIsVisible] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const openProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    setIsVisible(true);
    setDialogOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsVisible(false);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".projects-heading", {
        y: 52,
        opacity: 0,
        duration: 1.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "bottom top",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".project-card", {
        y: 64,
        scale: 0.92,
        opacity: 0,
        duration: 1.25,
        stagger: 0.16,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "bottom top",
          toggleActions: "play reverse play reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      data-theme="light"
      className="relative z-20 bg-[#F1F1EE] text-[#0A0A0A] py-16 sm:py-22 px-6 sm:px-10"
    >
      <div className="max-w-[1180px] mx-auto">
        <div className="projects-heading flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <h2 className="font-display font-bold text-[38px] sm:text-[52px] leading-[1.15] tracking-[-0.03em]">
            <span>{t("proj.h1")} </span>
            <span className="italic bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent inline-block py-1.5 -my-1.5 pr-2">
              {t("proj.h2").trim()}
            </span>
          </h2>
          <HoverMotionScope>
            <motion.a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              id="view-all-projects-btn"
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              variants={{
                rest: { scale: 1 },
                hover: { y: -2, scale: 1.02 },
                tap: { y: 0, scale: 0.98 },
              }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="group relative overflow-hidden self-start sm:self-auto inline-flex items-center bg-[#0A0A0A] text-white text-[14px] font-medium pl-6 pr-2.5 py-2.5 rounded-full border border-[#0A0A0A]"
            >
              <CornerFillOverlay colorClass="bg-white" />
              <span className="relative z-10 inline-flex items-center gap-3.5 group-hover:text-[#0A0A0A] transition-colors duration-300">
                <span>{t("proj.all")}</span>
                <span className="w-8 h-8 rounded-full bg-white group-hover:bg-[#0A0A0A] text-[#0A0A0A] group-hover:text-white flex items-center justify-center text-sm transition-colors duration-300">
                  <DartingArrow className="w-4 h-4">
                    <ArrowUpRight className="w-4 h-4" />
                  </DartingArrow>
                </span>
              </span>
            </motion.a>
          </HoverMotionScope>
        </div>

        <div
          id="projects-grid"
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8"
        >
          {items.map((p) => (
            <ProjectCard key={p.title} project={p} onOpen={openProject} />
          ))}
        </div>
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="bg-transparent border-0 text-white rounded-3xl sm:!max-w-[960px] !w-[92vw] !p-0 overflow-visible shadow-none ring-0 data-open:!animate-none data-closed:!animate-none"
        >
          <AnimatePresence
            onExitComplete={() => {
              setDialogOpen(false);
              setSelectedProject(null);
            }}
          >
            {isVisible && selectedProject && (
              <ProjectModalBody
                key={selectedProject.title}
                project={selectedProject}
                onClose={closeModal}
              />
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </section>
  );
}
