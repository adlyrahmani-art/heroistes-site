"use client";

import { useEffect, useRef } from "react";
import styles from "./Listing.module.css";
import { softwareGL } from "@/lib/idle";

const vertex = `attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

// Une particule par cellule : elle est visible quand la densité du nuage dépasse son seuil. Le nuage
// ondule lentement et chaque seuil oscille un peu : les grains apparaissent et s'effacent en douceur.
const fragment = `
  precision highp float;
  uniform vec2 uRes;     // taille de l'écran (px physiques)
  uniform vec2 uSection; // défilement dans la section, hauteur de la section
  uniform float uCell;
  uniform float uTime;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y + uSection.x);
    vec2 cell = floor(px / uCell);
    vec2 p = px / max(uRes.x, 900.0 * uCell); // même dessin du nuage sur mobile, sans le tasser

    // Colonne de poussière qui serpente vers le bas de la page
    float axis = 0.5 * uRes.x / max(uRes.x, 900.0 * uCell) + 0.14 * sin(p.y * 2.3 + 2.6 + uTime * 0.05);
    float d = (p.x - axis) / 0.3;
    float cloud = exp(-d * d);
    cloud *= 0.2 + 1.5 * noise(p * vec2(3.2, 2.2) + vec2(uTime * 0.08, -uTime * 0.14));
    cloud += 0.6 * (noise(p * 8.0 + vec2(-uTime * 0.14, -uTime * 0.24)) - 0.5) * cloud;
    cloud *= smoothstep(uSection.y, uSection.y - uRes.y * 0.8, px.y);

    float seed = hash(cell);
    float shimmer = 0.24 * sin(uTime * (0.7 + seed) + seed * 120.0);
    float on = smoothstep(0.0, 0.06, cloud * 0.62 + 0.02 - hash(cell + 71.7) - shimmer * cloud);
    float light = on * mix(0.035, 0.085, seed);

    // Quelques grains plus clairs, en suspension, qui montent doucement
    vec2 drift = floor(px / uCell + vec2(uTime * 3.0, uTime * 9.0));
    float s = hash(drift + 13.1);
    light += step(s, 0.014 * cloud) * 0.13 * (0.5 + 0.5 * sin(uTime * 0.9 + s * 90000.0));
    gl_FragColor = vec4(vec3(0.059 + light), 1.0);
  }
`;

/**
 * Fond de la liste : poussière fine en mouvement très lent. La toile a la taille de l'écran et reste
 * collée pendant le défilement ; les grains, eux, suivent la page. Sans WebGL : fond uni.
 */
export default function Dust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.parentElement!;
    if (softwareGL()) return; // sans carte graphique : pas de poussière animée
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
    if (!gl) return;

    const program = gl.createProgram()!;
    const shaders = ([[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const).map(([type, source]) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      gl.attachShader(program, s);
      return s;
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const [uRes, uSection, uCell, uTime] = ["uRes", "uSection", "uCell", "uTime"].map(at);

    let dpr = 1;
    let dirty = true;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uCell, Math.max(1, Math.round(dpr)));
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(section);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let drawn = 0;
    let scroll = NaN;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const box = section.getBoundingClientRect();
      const y = Math.round((canvas.getBoundingClientRect().top - box.top) * dpr);
      // 30 images par seconde suffisent à l'arrêt ; au défilement, chaque image compte
      if (!dirty && y === scroll && (still || now - drawn < 32)) return;
      dirty = false;
      scroll = y;
      drawn = now;
      gl.uniform2f(uSection, y, box.height * dpr);
      gl.uniform1f(uTime, still ? 0 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return <canvas ref={ref} className={styles.dust} aria-hidden="true" />;
}
