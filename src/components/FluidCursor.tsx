"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

interface FluidCursorProps {
  activeThemeRef: MutableRefObject<"light" | "dark">;
}

const SIM_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const SIM_FRAGMENT = `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uTexelSize;
  uniform vec2 uDropPos;
  uniform float uDropRadius;
  uniform float uDropStrength;
  uniform float uDamping;
  varying vec2 vUv;

  void main() {
    vec4 info = texture2D(uTexture, vUv);
    float current = info.r;
    float previous = info.g;

    float left = texture2D(uTexture, vUv - vec2(uTexelSize.x, 0.0)).r;
    float right = texture2D(uTexture, vUv + vec2(uTexelSize.x, 0.0)).r;
    float up = texture2D(uTexture, vUv + vec2(0.0, uTexelSize.y)).r;
    float down = texture2D(uTexture, vUv - vec2(0.0, uTexelSize.y)).r;

    float average = (left + right + up + down) * 0.25;
    float next = (average * 2.0 - previous) * uDamping;

    if (uDropStrength > 0.0001) {
      float dist = distance(vUv, uDropPos);
      float drop = max(0.0, 1.0 - dist / max(uDropRadius, 0.001));
      drop = 0.5 - cos(drop * 3.14159265) * 0.5;
      next += drop * uDropStrength;
    }

    next = clamp(next, -1.0, 1.0);
    gl_FragColor = vec4(next, current, 0.0, 1.0);
  }
`;

const DISPLAY_FRAGMENT = `
  precision highp float;
  uniform sampler2D uHeightMap;
  uniform vec2 uTexelSize;
  uniform float uIsDark;
  varying vec2 vUv;

  void main() {
    float hL = texture2D(uHeightMap, vUv - vec2(uTexelSize.x, 0.0)).r;
    float hR = texture2D(uHeightMap, vUv + vec2(uTexelSize.x, 0.0)).r;
    float hD = texture2D(uHeightMap, vUv - vec2(0.0, uTexelSize.y)).r;
    float hU = texture2D(uHeightMap, vUv + vec2(0.0, uTexelSize.y)).r;

    vec2 grad = vec2(hR - hL, hU - hD);
    float slope = length(grad);

    if (slope < 0.0045) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec3 normal = normalize(vec3(-grad.x * 3.5, -grad.y * 3.5, 1.0));
    vec3 lightDir = normalize(vec3(-0.38, 0.58, 0.72));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);

    float spec = pow(max(dot(normal, halfVec), 0.0), 56.0);
    float fresnel = clamp(slope * 1.9, 0.0, 1.0);

    vec3 lightTint = mix(vec3(0.24, 0.58, 0.88), vec3(1.0, 1.0, 1.0), clamp(spec * 1.2, 0.0, 1.0));
    vec3 darkTint = mix(vec3(0.28, 0.76, 0.98), vec3(0.92, 0.98, 1.0), clamp(spec * 1.3, 0.0, 1.0));
    vec3 color = mix(lightTint, darkTint, uIsDark);

    float alpha = clamp(fresnel * (uIsDark > 0.5 ? 0.20 : 0.14) + spec * 0.24, 0.0, 0.34);
    gl_FragColor = vec4(color, alpha);
  }
`;

export function FluidCursor({ activeThemeRef }: FluidCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);

    const simSize = 256;
    const rtOptions: THREE.RenderTargetOptions = {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    };

    let rtRead = new THREE.WebGLRenderTarget(simSize, simSize, rtOptions);
    let rtWrite = new THREE.WebGLRenderTarget(simSize, simSize, rtOptions);

    const simScene = new THREE.Scene();
    const dispScene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeom = new THREE.PlaneGeometry(2, 2);

    const simUniforms = {
      uTexture: { value: rtRead.texture },
      uTexelSize: { value: new THREE.Vector2(1 / simSize, 1 / simSize) },
      uDropPos: { value: new THREE.Vector2(-10, -10) },
      uDropRadius: { value: 0.017 },
      uDropStrength: { value: 0.0 },
      uDamping: { value: 0.962 },
    };

    const dispUniforms = {
      uHeightMap: { value: rtRead.texture },
      uTexelSize: { value: new THREE.Vector2(1 / simSize, 1 / simSize) },
      uIsDark: { value: 0.0 },
    };

    const simMat = new THREE.ShaderMaterial({
      vertexShader: SIM_VERTEX,
      fragmentShader: SIM_FRAGMENT,
      uniforms: simUniforms,
      depthTest: false,
      depthWrite: false,
    });

    const dispMat = new THREE.ShaderMaterial({
      vertexShader: SIM_VERTEX,
      fragmentShader: DISPLAY_FRAGMENT,
      uniforms: dispUniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    simScene.add(new THREE.Mesh(quadGeom, simMat));
    dispScene.add(new THREE.Mesh(quadGeom, dispMat));

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
    };
    resize();
    window.addEventListener("resize", resize);

    let pendingDrop = false;
    let dropX = 0.5;
    let dropY = 0.5;
    let dropStrength = 0;
    let dropRadius = 0.028;

    const STEP_MS = 1000 / 60;
    const MAX_STEPS_PER_FRAME = 3;
    const SETTLE_STEPS = 240;

    let rafId = 0;
    let lastTime = 0;
    let accumulator = 0;
    let stepsSinceInput = SETTLE_STEPS;

    const clearAll = () => {
      renderer.setRenderTarget(rtRead);
      renderer.clear();
      renderer.setRenderTarget(rtWrite);
      renderer.clear();
      renderer.setRenderTarget(null);
      renderer.clear();
    };

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden) return;

      if (lastTime === 0) lastTime = now;
      const dt = Math.min(now - lastTime, STEP_MS * MAX_STEPS_PER_FRAME);
      lastTime = now;
      accumulator += dt;

      let stepped = false;
      let stepsThisFrame = 0;
      while (accumulator >= STEP_MS && stepsThisFrame < MAX_STEPS_PER_FRAME) {
        if (pendingDrop) {
          simUniforms.uDropPos.value.set(dropX, dropY);
          simUniforms.uDropStrength.value = dropStrength;
          simUniforms.uDropRadius.value = dropRadius;
          pendingDrop = false;
          dropStrength = 0;
          stepsSinceInput = 0;
        } else {
          simUniforms.uDropStrength.value = 0;
          stepsSinceInput += 1;
        }

        simUniforms.uTexture.value = rtRead.texture;
        renderer.setRenderTarget(rtWrite);
        renderer.render(simScene, camera);

        const temp = rtRead;
        rtRead = rtWrite;
        rtWrite = temp;

        accumulator -= STEP_MS;
        stepsThisFrame += 1;
        stepped = true;
      }

      if (stepsSinceInput >= SETTLE_STEPS) {
        clearAll();
        accumulator = 0;
        lastTime = 0;
        return;
      }

      if (stepped) {
        dispUniforms.uHeightMap.value = rtRead.texture;
        dispUniforms.uIsDark.value = activeThemeRef.current === "dark" ? 1.0 : 0.0;
        renderer.setRenderTarget(null);
        renderer.render(dispScene, camera);
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const queueDrop = (clientX: number, clientY: number, strength: number, radius: number) => {
      dropX = clientX / Math.max(window.innerWidth, 1);
      dropY = 1.0 - clientY / Math.max(window.innerHeight, 1);
      dropStrength = Math.max(dropStrength, strength);
      dropRadius = radius;
      pendingDrop = true;
      stepsSinceInput = 0;
      startLoop();
    };

    const isSuppressedTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest('#work, [data-slot="dialog-content"], [data-slot="dialog-overlay"]')
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isSuppressedTarget(e.target)) return;
      queueDrop(e.clientX, e.clientY, 0.085, 0.017);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isSuppressedTarget(e.target)) return;
      queueDrop(e.clientX, e.clientY, 0.28, 0.028);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        clearAll();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      rtRead.dispose();
      rtWrite.dispose();
      quadGeom.dispose();
      simMat.dispose();
      dispMat.dispose();
      renderer.dispose();
    };
  }, [activeThemeRef]);

  return <canvas id="fluid-canvas" ref={canvasRef} aria-hidden="true" />;
}
