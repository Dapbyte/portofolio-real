"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { useLanguage } from "@/context/language-context";
import type { GalleryItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const PRELOAD_ROOT_MARGIN = "450px 0px";

const VERTEX_SHADER = `
  uniform float uCylinderRadius;
  uniform float uHalfWidth;
  uniform float uVelocity;
  varying vec2 vUv;
  varying float vXNorm;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float radius = max(uCylinderRadius, 1.0);
    float angle = clamp(worldPos.x / radius, -1.35, 1.35);
    worldPos.x = sin(angle) * radius;
    worldPos.z += (1.0 - cos(angle)) * radius;
    float velBend = -uVelocity * 0.045 * cos(uv.y * 3.14159 - 1.5708);
    worldPos.x += velBend;
    vXNorm = clamp(worldPos.x / max(uHalfWidth, 1.0), -1.6, 1.6);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform vec2 uPlaneSize;
  uniform vec2 uImgSize;
  uniform float uRadius;
  uniform float uParallaxX;
  uniform float uOpacity;
  uniform float uReveal;
  varying vec2 vUv;
  varying float vXNorm;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    float planeAspect = uPlaneSize.x / uPlaneSize.y;
    float imgAspect = uImgSize.x / max(uImgSize.y, 1.0);
    vec2 ratio = vec2(min(planeAspect / imgAspect, 1.0), min(imgAspect / planeAspect, 1.0));
    vec2 uv = vec2(vUv.x * ratio.x + (1.0 - ratio.x) * 0.5, vUv.y * ratio.y + (1.0 - ratio.y) * 0.5);
    uv.x = clamp(uv.x - uParallaxX * 0.055, 0.002, 0.998);

    float edgeMask = smoothstep(0.65, 1.25, abs(vXNorm));
    float caOffset = edgeMask * 0.009 * sign(vXNorm);
    float r = texture2D(uTexture, vec2(clamp(uv.x + caOffset, 0.002, 0.998), uv.y)).r;
    float g = texture2D(uTexture, uv).g;
    float b = texture2D(uTexture, vec2(clamp(uv.x - caOffset, 0.002, 0.998), uv.y)).b;

    vec2 p = (vUv - 0.5) * uPlaneSize;
    float d = sdRoundedBox(p, uPlaneSize * 0.5, uRadius);
    float alpha = 1.0 - smoothstep(-0.015, 0.015, d);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(r, g, b, alpha * uOpacity * uReveal);
  }
`;

export function GallerySection({ items }: { items: GalleryItem[] }) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const catRef = useRef<HTMLParagraphElement>(null);
  const [firstCardReady, setFirstCardReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".gallery-heading", {
        y: 48,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(".gallery-caption", {
        y: 30,
        opacity: 0,
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "bottom 20%",
          toggleActions: "play reverse play reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const gallerySection = sectionRef.current;
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    const titleEl = titleRef.current;
    const catEl = catRef.current;

    if (!gallerySection || !viewport || !canvas || items.length === 0) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        powerPreference: "default",
      });
    } catch (err) {
      console.error("WebGL initialization failed in GallerySection:", err);
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0xffffff, 0);

    const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 4.9;

    const cardGap = 0.48;
    const centers: number[] = [];
    let cursorX = 0;
    items.forEach((item, idx) => {
      if (idx === 0) centers.push(0);
      else {
        cursorX += items[idx - 1].w * 0.5 + cardGap + item.w * 0.5;
        centers.push(cursorX);
      }
    });

    type TexState = "idle" | "loading" | "queued" | "ready" | "error";

    const meshes: {
      mesh: THREE.Mesh;
      geom: THREE.PlaneGeometry;
      mat: THREE.ShaderMaterial;
      tex: THREE.Texture | null;
      texState: TexState;
      uniforms: {
        uTexture: { value: THREE.Texture | null };
        uCylinderRadius: { value: number };
        uHalfWidth: { value: number };
        uVelocity: { value: number };
        uPlaneSize: { value: THREE.Vector2 };
        uImgSize: { value: THREE.Vector2 };
        uRadius: { value: number };
        uParallaxX: { value: number };
        uOpacity: { value: number };
        uReveal: { value: number };
      };
      baseCenter: number;
    }[] = [];

    items.forEach((item, idx) => {
      const geom = new THREE.PlaneGeometry(item.w, item.h, 32, 32);
      const uniforms = {
        uTexture: { value: null as THREE.Texture | null },
        uCylinderRadius: { value: 11.0 },
        uHalfWidth: { value: 5.5 },
        uVelocity: { value: 0 },
        uPlaneSize: { value: new THREE.Vector2(item.w, item.h) },
        uImgSize: { value: new THREE.Vector2(400, 300) },
        uRadius: { value: 0.16 },
        uParallaxX: { value: 0 },
        uOpacity: { value: 0 },
        uReveal: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        transparent: true,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.x = centers[idx];
      mesh.position.y = -1.1;
      mesh.scale.set(0.84, 0.84, 1);
      mesh.visible = false;
      scene.add(mesh);
      meshes.push({
        mesh,
        geom,
        mat,
        tex: null,
        texState: "idle",
        uniforms,
        baseCenter: centers[idx],
      });
    });

    let disposed = false;
    let halfWorldW = 5.5;
    let cachedSectionTop = 0;
    let cachedScrollable = 1;

    const measureSection = () => {
      const rect = gallerySection.getBoundingClientRect();
      cachedSectionTop = window.scrollY + rect.top;
      cachedScrollable = Math.max(
        gallerySection.offsetHeight - window.innerHeight,
        1
      );
    };

    const getScrollProgress = () => {
      const scrolled = window.scrollY - cachedSectionTop;
      return Math.max(0, Math.min(1, scrolled / cachedScrollable));
    };

    const maxCenter = centers[centers.length - 1] ?? 0;
    let scrollX = 0;
    let targetX = 0;
    let prevScrollX = 0;
    let isDown = false;
    let startClientX = 0;
    let startScrollY = 0;
    let isVisible = false;
    let preloadActive = false;
    let rafId = 0;
    let isEntranceActive = false;
    let activeReveals = 0;
    let hasNotifiedReady = false;

    const uploadQueue: { idx: number; img: HTMLImageElement }[] = [];

    const requestRender = () => {
      if (disposed || rafId || !isVisible || document.hidden) return;
      rafId = requestAnimationFrame(renderLoop);
    };

    const loadCardTexture = (idx: number) => {
      const card = meshes[idx];
      if (!card || card.texState !== "idle") return;
      card.texState = "loading";

      const img = new Image();
      img.decoding = "async";
      img.src = items[idx].img;

      const onReady = async () => {
        if (disposed || card.texState !== "loading") return;
        try {
          if (typeof img.decode === "function") {
            await img.decode();
          }
        } catch {
          // decode may reject on some formats even when image loaded; continue
        }
        if (disposed || card.texState !== "loading") return;
        card.texState = "queued";
        uploadQueue.push({ idx, img });
        requestRender();
      };

      img.onload = () => {
        void onReady();
      };
      img.onerror = () => {
        card.texState = "error";
        card.mesh.visible = false;
      };

      if (img.complete && img.naturalWidth > 0) {
        void onReady();
      }
    };

    const loadAllSectionTextures = () => {
      if (!preloadActive || disposed) return;
      for (let i = 0; i < meshes.length; i++) {
        if (meshes[i].texState === "idle") {
          loadCardTexture(i);
        }
      }
    };

    const resize = () => {
      const w = viewport.clientWidth || 960;
      const h = viewport.clientHeight || 420;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const vFovRad = (camera.fov * Math.PI) / 180;
      const visH = 2 * Math.tan(vFovRad / 2) * camera.position.z;
      halfWorldW = visH * camera.aspect * 0.5;
      const cylRadius = Math.max(10.5, Math.min(12.0, halfWorldW * 2.1));
      meshes.forEach((m) => {
        m.uniforms.uHalfWidth.value = halfWorldW;
        m.uniforms.uCylinderRadius.value = cylRadius;
      });
      measureSection();
      requestRender();
    };
    resize();
    window.addEventListener("resize", resize);
    ScrollTrigger.addEventListener("refresh", measureSection);

    const cardsCtx = gsap.context(() => {
      const cardsTl = gsap.timeline({
        paused: true,
        onStart: () => {
          isEntranceActive = true;
          requestRender();
        },
        onUpdate: () => {
          requestRender();
        },
        onComplete: () => {
          isEntranceActive = false;
        },
        onReverseComplete: () => {
          isEntranceActive = false;
        },
      });
      cardsTl
        .to(
          meshes.map((m) => m.mesh.position),
          {
            y: 0,
            duration: 1.0,
            stagger: 0.09,
            ease: "power3.out",
          },
          0
        )
        .to(
          meshes.map((m) => m.mesh.scale),
          {
            x: 1,
            y: 1,
            duration: 1.0,
            stagger: 0.09,
            ease: "power3.out",
          },
          0
        )
        .to(
          meshes.map((m) => m.uniforms.uOpacity),
          {
            value: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: "power2.out",
          },
          0
        );

      ScrollTrigger.create({
        trigger: gallerySection,
        start: "top 62%",
        end: "bottom 22%",
        onEnter: () => cardsTl.restart(true),
        onEnterBack: () => cardsTl.restart(true),
        onLeave: () => {
          cardsTl.pause(0);
          requestRender();
        },
        onLeaveBack: () => {
          cardsTl.pause(0);
          requestRender();
        },
      });

      const rect = gallerySection.getBoundingClientRect();
      if (
        rect.top <= window.innerHeight * 0.62 &&
        rect.bottom >= window.innerHeight * 0.22
      ) {
        cardsTl.restart(true);
      }
    }, gallerySection);

    const getClosestIdx = (xPos: number) => {
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i < centers.length; i++) {
        const d = Math.abs(centers[i] - xPos);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      return best;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDown = true;
      startClientX = e.clientX;
      startScrollY = window.scrollY;
      viewport.setPointerCapture(e.pointerId);
      requestRender();
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDown) return;
      const dx = startClientX - e.clientX;
      window.scrollTo({
        top: Math.max(
          cachedSectionTop,
          Math.min(cachedSectionTop + cachedScrollable, startScrollY + dx * 2.1)
        ),
        behavior: "instant" as ScrollBehavior,
      });
      requestRender();
    };
    const onPointerUp = () => {
      isDown = false;
    };

    const onScroll = () => {
      if (isVisible) requestRender();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (isVisible) {
        requestRender();
      }
    };

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadActive = true;
          loadAllSectionTextures();
          preloadObserver.disconnect();
        }
      },
      { rootMargin: PRELOAD_ROOT_MARGIN }
    );
    preloadObserver.observe(gallerySection);

    const visObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries.some((e) => e.isIntersecting);
        isVisible = nextVisible;
        if (nextVisible) {
          if (!preloadActive) {
            preloadActive = true;
            loadAllSectionTextures();
            preloadObserver.disconnect();
          }
          requestRender();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "150px 0px" }
    );
    visObserver.observe(gallerySection);

    function renderLoop() {
      rafId = 0;
      if (disposed || !isVisible || document.hidden) return;

      // Upload at most 1 decoded texture per frame to avoid GPU hitch
      if (uploadQueue.length > 0) {
        const nextUpload = uploadQueue.shift();
        if (nextUpload) {
          const card = meshes[nextUpload.idx];
          if (card && card.texState === "queued") {
            const tex = new THREE.Texture(nextUpload.img);
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.generateMipmaps = true;
            tex.anisotropy = maxAnisotropy;
            tex.needsUpdate = true;

            card.tex = tex;
            card.uniforms.uTexture.value = tex;
            card.uniforms.uImgSize.value.set(
              nextUpload.img.naturalWidth || 400,
              nextUpload.img.naturalHeight || 300
            );
            renderer.initTexture(tex);
            card.mesh.visible = true;
            card.texState = "ready";

            if (!hasNotifiedReady) {
              hasNotifiedReady = true;
              setFirstCardReady(true);
            }

            activeReveals += 1;
            gsap.to(card.uniforms.uReveal, {
              value: 1,
              duration: 0.45,
              ease: "power2.out",
              onUpdate: requestRender,
              onComplete: () => {
                activeReveals = Math.max(0, activeReveals - 1);
              },
            });
          }
        }
      }

      const progress = getScrollProgress();
      targetX = progress * maxCenter;
      scrollX += (targetX - scrollX) * 0.075;
      const vel = Math.max(-2.5, Math.min(2.5, (scrollX - prevScrollX) * 8.5));
      prevScrollX = scrollX;

      meshes.forEach((m) => {
        const wx = m.baseCenter - scrollX;
        m.mesh.position.x = wx;
        m.uniforms.uVelocity.value = vel;
        m.uniforms.uParallaxX.value = Math.max(
          -1.4,
          Math.min(1.4, wx / Math.max(halfWorldW, 1))
        );
      });

      const idx = getClosestIdx(scrollX);
      const active = items[idx];
      if (active) {
        if (titleEl && titleEl.textContent !== active.title) {
          titleEl.textContent = active.title;
        }
        if (catEl && catEl.textContent !== active.cat) {
          catEl.textContent = active.cat;
        }
      }

      renderer.render(scene, camera);

      const settled =
        Math.abs(targetX - scrollX) < 0.0005 &&
        Math.abs(vel) < 0.001 &&
        !isDown &&
        !isEntranceActive &&
        activeReveals === 0 &&
        uploadQueue.length === 0;

      if (!settled) {
        rafId = requestAnimationFrame(renderLoop);
      }
    }

    return () => {
      disposed = true;
      preloadObserver.disconnect();
      visObserver.disconnect();
      cardsCtx.revert();
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      ScrollTrigger.removeEventListener("refresh", measureSection);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);
      meshes.forEach((m) => {
        gsap.killTweensOf(m.uniforms.uReveal);
        m.geom.dispose();
        m.mat.dispose();
        if (m.tex) m.tex.dispose();
      });
      renderer.dispose();
    };
  }, [items]);

  const galleryHeightVh = 100 + Math.max(items.length - 1, 0) * 32;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      data-theme="light"
      style={{ height: `${galleryHeightVh}vh` }}
      className="relative z-20 bg-[#FFFFFF] text-[#0A0A0A]"
    >
      <div id="gallery-sticky" className="pt-14 pb-6">
        <div className="max-w-[1180px] w-full mx-auto px-6 sm:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="gallery-heading max-w-[560px]">
            <h2 className="font-display font-bold text-[38px] sm:text-[52px] leading-[1.15] tracking-[-0.03em]">
              <span>{t("gal.h1")} </span>
              <span className="italic bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent inline-block py-1.5 -my-1.5 pr-2">
                {t("gal.h2").trim()}
              </span>
            </h2>
            {/* <p className="mt-2.5 text-[14px] sm:text-[15px] text-zinc-500 leading-relaxed">
              {t("gal.sub")}
            </p> */}
          </div>
        </div>

        <div id="gallery-viewport" ref={viewportRef} className="mt-5">
          {webglFailed ? (
            <ul className="h-full flex items-center gap-6 overflow-x-auto px-6 sm:px-10 snap-x snap-mandatory">
              {items.map((item) => (
                <li
                  key={item.img}
                  className="snap-center shrink-0 h-[82%] aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-100 border border-black/5"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <>
              <canvas id="gallery-webgl" ref={canvasRef} />
              {!firstCardReady && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center gap-6 px-8"
                >
                  <div className="hidden sm:block w-[220px] h-[300px] rounded-2xl bg-zinc-200/65 animate-pulse" />
                  <div className="w-[260px] sm:w-[320px] h-[340px] sm:h-[380px] rounded-2xl bg-zinc-200/80 animate-pulse" />
                  <div className="hidden sm:block w-[220px] h-[300px] rounded-2xl bg-zinc-200/65 animate-pulse" />
                </div>
              )}
            </>
          )}
        </div>

        <div className="gallery-caption mt-3 text-center px-6">
          <h3
            id="gal-title"
            ref={titleRef}
            className="font-display font-semibold text-[16px] text-[#0A0A0A]"
          >
            {items[0]?.title ?? "Gallery"}
          </h3>
          <p id="gal-cat" ref={catRef} className="text-[13px] text-zinc-500 mt-0.5">
            {items[0]?.cat ?? "Visual Documentation"}
          </p>
        </div>
      </div>
    </section>
  );
}
