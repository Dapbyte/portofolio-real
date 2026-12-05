"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export const MDA_SVG_PATH =
  "M 976 454 L 965 429 L 959 412 L 956 407 L 950 390 L 947 385 L 939 363 L 936 358 L 930 341 L 927 336 L 921 319 L 918 314 L 912 297 L 909 292 L 903 275 L 900 270 L 883 226 L 880 221 L 863 177 L 860 172 L 843 128 L 840 123 L 834 106 L 831 101 L 814 57 L 809 47 L 743 47 L 651 274 L 643 298 L 635 314 L 625 330 L 608 349 L 592 362 L 582 368 L 566 375 L 548 380 L 535 381 L 534 382 L 454 382 L 453 381 L 453 129 L 423 129 L 379 203 L 379 454 L 538 454 L 539 453 L 554 452 L 555 451 L 560 451 L 565 449 L 574 448 L 608 436 L 630 424 L 646 413 L 658 403 L 679 381 L 697 355 L 710 330 L 710 328 L 716 316 L 723 295 L 729 271 L 731 268 L 732 263 L 751 216 L 752 211 L 756 203 L 757 198 L 761 190 L 762 185 L 766 177 L 767 172 L 771 164 L 772 159 L 776 151 L 780 159 L 781 164 L 783 167 L 791 190 L 795 198 L 796 203 L 800 211 L 801 216 L 805 224 L 806 229 L 808 232 L 809 237 L 828 284 L 829 289 L 828 290 L 735 290 L 731 309 L 728 316 L 726 325 L 724 328 L 720 340 L 709 361 L 857 361 L 859 363 L 865 380 L 868 385 L 895 454 Z M 47 454 L 121 454 L 121 187 L 122 186 L 124 188 L 132 203 L 140 215 L 142 220 L 163 254 L 165 259 L 176 276 L 178 281 L 186 293 L 188 298 L 209 332 L 211 337 L 219 349 L 224 359 L 226 361 L 274 361 L 301 315 L 303 313 L 305 308 L 316 291 L 318 286 L 329 269 L 331 264 L 342 247 L 344 242 L 355 225 L 357 220 L 368 203 L 370 198 L 381 181 L 383 176 L 394 159 L 396 154 L 407 137 L 409 132 L 411 130 L 415 122 L 418 119 L 537 119 L 538 120 L 547 120 L 548 121 L 557 122 L 558 123 L 573 126 L 576 128 L 583 130 L 597 137 L 611 146 L 632 166 L 644 183 L 652 199 L 658 216 L 660 226 L 660 224 L 662 221 L 666 209 L 669 204 L 669 202 L 671 199 L 671 197 L 673 194 L 673 192 L 675 189 L 675 187 L 677 184 L 677 182 L 679 179 L 685 162 L 688 157 L 688 155 L 690 152 L 690 150 L 692 147 L 692 145 L 694 142 L 699 128 L 675 102 L 645 80 L 642 79 L 635 74 L 614 64 L 587 55 L 584 55 L 575 52 L 571 52 L 570 51 L 566 51 L 565 50 L 550 49 L 549 48 L 539 48 L 538 47 L 379 47 L 355 88 L 353 90 L 351 95 L 340 112 L 338 117 L 324 139 L 322 144 L 308 166 L 306 171 L 295 188 L 293 193 L 279 215 L 277 220 L 266 237 L 264 242 L 250 264 L 236 242 L 234 237 L 223 220 L 221 215 L 210 198 L 208 193 L 197 176 L 195 171 L 184 154 L 182 149 L 171 132 L 169 127 L 161 115 L 159 110 L 148 93 L 146 88 L 144 86 L 121 47 L 47 47 Z";

interface IntroSplashProps {
  onComplete: () => void;
}

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const flyRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<SVGPathElement>(null);
  const fillPathRef = useRef<SVGPathElement>(null);
  const strokePathRef = useRef<SVGPathElement>(null);
  const sweepClipRectRef = useRef<SVGRectElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const container = containerRef.current;
    const bg = bgRef.current;
    const fly = flyRef.current;
    const ghost = ghostRef.current;
    const fillPath = fillPathRef.current;
    const strokePath = strokePathRef.current;
    const sweepRect = sweepClipRectRef.current;
    if (
      !container ||
      !bg ||
      !fly ||
      !ghost ||
      !fillPath ||
      !strokePath ||
      !sweepRect
    ) {
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const totalLen = strokePath.getTotalLength();

      gsap.set(bg, { opacity: 1 });
      gsap.set(fly, {
        x: 0,
        y: 0,
        scale: 1,
        transformOrigin: "center center",
        backgroundColor: "rgba(10, 10, 10, 0)",
        borderColor: "rgba(255, 255, 255, 0)",
        boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
      });
      gsap.set(ghost, { opacity: 0.22 });
      gsap.set(fillPath, { fill: "#0A0A0A" });
      gsap.set(strokePath, {
        strokeDasharray: totalLen,
        strokeDashoffset: totalLen,
        opacity: 1,
      });
      gsap.set(sweepRect, { attr: { x: -1200, width: 1200 } });

      const getTarget = () => {
        const brandEl = document.getElementById("brand-logo");
        const vw = document.documentElement.clientWidth;
        const vh = document.documentElement.clientHeight;
        if (brandEl) {
          const rect = brandEl.getBoundingClientRect();
          return {
            dx: rect.left + rect.width / 2 - vw / 2,
            dy: rect.top + rect.height / 2 - vh / 2,
            scale: rect.height / 480,
          };
        }
        return {
          dx: -(vw / 2 - 48),
          dy: -(vh / 2 - 40),
          scale: 40 / 480,
        };
      };

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          onCompleteRef.current();
        },
      });

      // Phase 1: Smooth following-line vector outline trace + angled left-to-right fill
      tl.to(
        strokePath,
        {
          strokeDashoffset: 0,
          duration: 1.55,
          ease: "power2.inOut",
        },
        0
      )
        .to(
          sweepRect,
          {
            attr: { x: 0 },
            duration: 1.65,
            ease: "power2.inOut",
          },
          0.28
        )
        // Phase 2: Polished hold at 100%
        .to({}, { duration: 0.28 })
        // Phase 3: Smooth zoom-out & glide into top-left #brand-logo pill
        .to(
          [ghost, strokePath],
          {
            opacity: 0,
            duration: 0.25,
            ease: "power2.out",
          },
          "glide"
        )
        .to(
          fly,
          {
            x: () => getTarget().dx,
            y: () => getTarget().dy,
            scale: () => getTarget().scale,
            backgroundColor: "rgba(10, 10, 10, 1)",
            borderColor: "rgba(255, 255, 255, 0.15)",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
            duration: 1.25,
            ease: "power3.inOut",
          },
          "glide"
        )
        .to(
          fillPath,
          {
            fill: "#FFFFFF",
            duration: 0.65,
            ease: "power2.inOut",
          },
          "glide+=0.2"
        )
        .to(
          bg,
          {
            opacity: 0,
            duration: 0.95,
            ease: "power2.inOut",
          },
          "glide+=0.25"
        );
    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] pointer-events-auto"
      aria-hidden="true"
    >
      <div ref={bgRef} className="absolute inset-0 bg-white" />

      <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
        <div
          ref={flyRef}
          style={{
            backgroundColor: "rgba(10, 10, 10, 0)",
            borderColor: "rgba(255, 255, 255, 0)",
            borderWidth: "12px",
            borderStyle: "solid",
          }}
          className="h-[480px] px-[168px] rounded-full flex items-center justify-center"
        >
        <svg
          viewBox="0 0 1024 501"
          className="h-[216px] w-auto overflow-visible select-none"
          fill="none"
        >
          <defs>
            <clipPath id="mda-follow-clip">
              <rect
                ref={sweepClipRectRef}
                x="-1200"
                y="-40"
                width="1200"
                height="580"
                transform="skewX(-16)"
              />
            </clipPath>
          </defs>

          <path
            ref={ghostRef}
            d={MDA_SVG_PATH}
            fill="#E4E4E7"
            fillRule="evenodd"
            opacity="0.22"
          />

          <path
            ref={strokePathRef}
            d={MDA_SVG_PATH}
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <g clipPath="url(#mda-follow-clip)">
            <path
              ref={fillPathRef}
              d={MDA_SVG_PATH}
              fill="#0A0A0A"
              fillRule="evenodd"
            />
          </g>
        </svg>
        </div>
      </div>
    </div>
  );
}
