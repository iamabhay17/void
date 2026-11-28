"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Aurora lights rendered by a fragment shader (WebGL1, no dependencies).
 *
 * - Domain-warped fractal noise forms curtains that drift very slowly.
 * - Palette stays in the site's single accent family (emerald → teal).
 * - Renders at reduced resolution (the look is soft anyway) and caps DPR.
 * - Pauses when off-screen or the tab is hidden.
 * - prefers-reduced-motion: draws one still frame.
 * - No WebGL: falls back to a static CSS wash.
 */

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uDark;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform float uIntensity;
uniform float uFalloff;
uniform float uFill;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(uv.x * uRes.x / uRes.y, uv.y);
  float t = uTime * 0.035;

  // Warp field: makes the curtains fold and sway.
  float warp = fbm(vec2(p.x * 0.9 + t, p.y * 0.5 - t * 0.6));

  // Curtains: stretched noise along x, displaced by the warp.
  // Higher fill lowers the threshold so more of the canvas carries light.
  float curtain = fbm(vec2(p.x * 1.8 + warp * 1.6 - t * 1.3, t * 0.4));
  curtain = smoothstep(mix(0.38, 0.2, uFill), 0.82, curtain);

  // Fine vertical rays inside each curtain.
  float rays = fbm(vec2(p.x * 9.0 + warp * 4.0, p.y * 0.35 + t * 0.8));
  rays = 0.55 + 0.45 * rays;

  // uFalloff = 1: strongest at the top, dissolving downward (banner).
  // uFalloff = 0: even coverage (card artwork).
  float falloff = mix(1.0, smoothstep(-0.25, 0.85, uv.y), uFalloff);

  // Ambient body: a slow, broad colour field under the curtains so the
  // canvas never reads as empty white/black. uFill sets how much.
  float ambient = smoothstep(0.15, 0.85, fbm(p * 0.8 + vec2(t * 0.5, -t * 0.3)));
  ambient = 0.35 + 0.65 * ambient;

  float glow = max(curtain * rays, ambient * uFill) * falloff;

  vec3 col = mix(uC1, uC2, smoothstep(0.25, 0.85, warp));
  col = mix(col, uC3, smoothstep(0.55, 1.0, rays) * 0.6);
  // Let the third colour sweep across the ambient body too.
  col = mix(col, uC3, smoothstep(0.45, 0.95, ambient) * 0.35 * uFill);

  // Dark mode: luminous light on black.
  // Light mode: the canvas is multiply-blended (see className), so colour
  // soaks into the white like ink instead of washing out; push saturation
  // and alpha a little higher to compensate.
  vec3 lightCol = mix(vec3(1.0), col, 0.9);
  col = mix(lightCol, col * 1.08, uDark);
  float alpha = glow * mix(0.62, 0.72, uDark) * uIntensity;

  gl_FragColor = vec4(col * alpha, alpha); // premultiplied
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

type RGB = [number, number, number];

const DEFAULT_COLORS: [RGB, RGB, RGB] = [
  [0.02, 0.6, 0.4],
  [0.03, 0.52, 0.56],
  [0.16, 0.7, 0.36],
];

export function AuroraShader({
  className,
  colors = DEFAULT_COLORS,
  intensity = 1,
  falloff = true,
  fill = 0,
}: {
  className?: string;
  /** Three RGB stops (0–1). */
  colors?: [RGB, RGB, RGB];
  /** Overall strength, 0–1+. */
  intensity?: number;
  /** Fade toward the bottom (banner) vs even coverage (artwork). */
  falloff?: boolean;
  /** 0–1: ambient colour body under the curtains (0 = curtains only). */
  fill?: number;
}) {
  const colorKey = JSON.stringify(colors);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [supported, setSupported] = React.useState(true);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      antialias: false,
      alpha: true,
    });
    const vs = gl && compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = gl && compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!gl || !vs || !fs) {
      setSupported(false);
      return;
    }

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // One oversized triangle covers the viewport.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uDark = gl.getUniformLocation(prog, "uDark");
    const [c1, c2, c3] = JSON.parse(colorKey) as [RGB, RGB, RGB];
    gl.uniform3f(gl.getUniformLocation(prog, "uC1"), ...c1);
    gl.uniform3f(gl.getUniformLocation(prog, "uC2"), ...c2);
    gl.uniform3f(gl.getUniformLocation(prog, "uC3"), ...c3);
    gl.uniform1f(gl.getUniformLocation(prog, "uIntensity"), intensity);
    gl.uniform1f(gl.getUniformLocation(prog, "uFalloff"), falloff ? 1 : 0);
    gl.uniform1f(gl.getUniformLocation(prog, "uFill"), fill);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let dark = root.classList.contains("dark") ? 1 : 0;

    const resize = () => {
      // Half resolution, DPR capped at 1.5: aurora is soft, so this is free perf.
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5;
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const start = performance.now();
    const draw = (now: number) => {
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 18 : (now - start) / 1000 + 18);
      gl.uniform1f(uDark, dark);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let raf = 0;
    let visible = true;
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      cancelAnimationFrame(raf);
      if (reduce) draw(performance.now());
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    io.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      dark = root.classList.contains("dark") ? 1 : 0;
      if (reduce) draw(performance.now());
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });

    const onVisibility = () => play();
    document.addEventListener("visibilitychange", onVisibility);
    const ro = new ResizeObserver(() => reduce && draw(performance.now()));
    ro.observe(canvas);

    play();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [colorKey, intensity, falloff, fill]);

  if (!supported) {
    // No WebGL: static wash built from the same palette, so each surface
    // keeps its own colour instead of a generic fallback.
    const rgba = ([r, g, b]: RGB, a: number) =>
      `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;
    const [c1, c2, c3] = colors;
    const a = Math.min(1, 0.32 * intensity);
    return (
      <div
        aria-hidden="true"
        className={className}
        style={{
          background: [
            `radial-gradient(60% 80% at 15% 0%, ${rgba(c1, a)}, transparent 70%)`,
            `radial-gradient(55% 70% at 85% 10%, ${rgba(c3, a)}, transparent 70%)`,
            `radial-gradient(70% 60% at 50% ${falloff ? "0%" : "100%"}, ${rgba(c2, a * 0.8)}, transparent 75%)`,
          ].join(", "),
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block mix-blend-multiply dark:mix-blend-normal", className)}
    />
  );
}
