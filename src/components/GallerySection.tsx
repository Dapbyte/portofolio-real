"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { useLanguage } from "@/context/language-context";
import type { GalleryItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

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
    gl_FragColor = vec4(r, g, b, alpha * uOpacity);
  }
`;

export function GallerySection({ items }: { items: GalleryItem[] }) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const catRef = useRef<HTMLParagraphElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);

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
    const counterEl = counterRef.current;

    if (!gallerySection || !viewport || !canvas || items.length === 0) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    renderer.setClearColor(0xffffff, 0);

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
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

    const meshes: {
      mesh: THREE.Mesh;
      geom: THREE.PlaneGeometry;
      mat: THREE.ShaderMaterial;
      tex: THREE.Texture;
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
      };
      baseCenter: number;
    }[] = [];

    const loader = new THREE.TextureLoader();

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
      };
      const tex = loader.load(
        item.img,
        (loaded) => {
          loaded.minFilter = THREE.LinearMipmapLinearFilter;
          loaded.magFilter = THREE.LinearFilter;
          loaded.generateMipmaps = true;
          loaded.anisotropy = maxAnisotropy;
          loaded.needsUpdate = true;
          if (loaded.image) {
            uniforms.uImgSize.value.set(
              loaded.image.width || 400,
              loaded.image.height || 300
            );
          }
        },
        undefined,
        () => {
          mesh.visible = false;
        }
      );
      uniforms.uTexture.value = tex;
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
      scene.add(mesh);
      meshes.push({ mesh, geom, mat, tex, uniforms, baseCenter: centers[idx] });
    });

    const cardsCtx = gsap.context(() => {
      const cardsTl = gsap.timeline({ paused: true });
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
        onLeave: () => cardsTl.pause(0),
        onLeaveBack: () => cardsTl.pause(0),
      });

      const rect = gallerySection.getBoundingClientRect();
      if (
        rect.top <= window.innerHeight * 0.62 &&
        rect.bottom >= window.innerHeight * 0.22
      ) {
        cardsTl.restart(true);
      }
    }, gallerySection);
    ScrollTrigger.refresh();

    let halfWorldW = 5.5;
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
    };
    resize();
    window.addEventListener("resize", resize);

    const maxCenter = centers[centers.length - 1];
    let scrollX = 0;
    let targetX = 0;
    let prevScrollX = 0;
    let isDown = false;
    let startClientX = 0;
    let startScrollY = 0;

    const getGalleryScrollMetrics = () => {
      const rect = gallerySection.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = Math.max(
        gallerySection.offsetHeight - window.innerHeight,
        1
      );
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      return { sectionTop, scrollable, progress };
    };

    const onPointerDown = (e: PointerEvent) => {
      isDown = true;
      startClientX = e.clientX;
      startScrollY = window.scrollY;
      viewport.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDown) return;
      const { sectionTop, scrollable } = getGalleryScrollMetrics();
      const dx = startClientX - e.clientX;
      window.scrollTo({
        top: Math.max(
          sectionTop,
          Math.min(sectionTop + scrollable, startScrollY + dx * 2.1)
        ),
        behavior: "instant" as ScrollBehavior,
      });
    };
    const onPointerUp = () => {
      isDown = false;
    };

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);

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

    let rafId = 0;
    const renderLoop = () => {
      const { progress } = getGalleryScrollMetrics();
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
        if (counterEl) {
          counterEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(
            items.length
          ).padStart(2, "0")}`;
        }
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cardsCtx.revert();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);
      meshes.forEach((m) => {
        m.geom.dispose();
        m.mat.dispose();
        m.tex.dispose();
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
          <canvas id="gallery-webgl" ref={canvasRef} />
        </div>

        <div className="gallery-caption mt-3 text-center px-6">
          <h3
            id="gal-title"
            ref={titleRef}
            className="font-display font-semibold text-[16px] text-[#0A0A0A]"
          >
            {items[0]?.title ?? "Gallery"}
          </h3>
          <p id="gal-cat" ref={catRef} className="text-[13px] text-zinc-400 mt-0.5">
            {items[0]?.cat ?? "Visual Documentation"}
          </p>
          {/* <p
            id="gal-counter"
            ref={counterRef}
            className="font-mono text-[11px] text-zinc-400 tracking-widest mt-1.5 tabular-nums"
          >
            01 / {String(items.length).padStart(2, "0")}
          </p> */}
        </div>
      </div>
    </section>
  );
}
