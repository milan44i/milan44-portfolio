"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Lazy-load the WebGL field so three.js stays out of the critical path (keeps LCP fast).
// The chunk only downloads once <ParticleField> actually renders - see showCanvas below.
const ParticleField = dynamic(
  () => import("./ParticleField").then((m) => m.ParticleField),
  { ssr: false },
);

// The line break is the pause; the headline never used punctuation for it.
const headlineWords = ["I", "build", "fast,", "scalable", "interfaces"];

// Entrance choreography in seconds. Pure CSS (.rise), so the text is in the
// first paint and only fades up; the lede is the mobile LCP element, hence
// the short delays.
const wordDelay = (i: number) => 0.12 + i * 0.06;
const ledeDelay = 0.5;
const ctaDelay = 0.62;

const rise = (delay: number, y?: string): CSSProperties =>
  ({ "--delay": `${delay}s`, ...(y && { "--y": y }) }) as CSSProperties;

const particleCountFor = (viewportWidth: number) =>
  viewportWidth < 1024 ? 3600 : 5200;

// Software-rendered or blocked WebGL would only buy a ~860KB download for a blank canvas.
function canRenderField() {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Hero() {
  const reduce = useReducedMotion();
  // Desktop-only, idle-time WebGL: mobile and reduced-motion users keep the static
  // gradient fallback, and the ~860KB three.js chunk never competes with first paint.
  const [particles, setParticles] = useState<number | null>(null);
  useEffect(() => {
    if (reduce || !window.matchMedia("(min-width: 768px)").matches || !canRenderField()) return;
    const start = () => setParticles(particleCountFor(window.innerWidth));
    if (typeof window.requestIdleCallback !== "function") {
      const t = window.setTimeout(start, 1200);
      return () => window.clearTimeout(t);
    }
    const id = window.requestIdleCallback(start, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }, [reduce]);

  const sectionRef = useRef<HTMLElement>(null);
  const showCanvas = particles !== null && !reduce;

  return (
    <section ref={sectionRef} className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* static atmospheric fallback - always rendered, sits behind the canvas */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 78% 12%, rgba(198,242,78,0.10), transparent 55%), radial-gradient(80% 70% at 12% 95%, rgba(126,240,208,0.06), transparent 60%)",
        }}
      />
      {showCanvas && <ParticleField count={particles} eventSource={sectionRef} />}

      {/* readability vignette over the field */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(75% 60% at 35% 45%, rgba(8,9,11,0.55), transparent 70%)" }}
      />

      <div className="shell relative w-full pt-24">
        <p className="rise eyebrow mb-7 flex flex-wrap items-center gap-x-3 gap-y-1" style={rise(0, "10px")}>
          <span className="accent">●</span> {site.name}
          <span className="text-text-faint">/</span> {site.city}
          <span className="text-text-faint">/</span> {site.role}
        </p>

        <h1 className="font-display display-xl max-w-[16ch] font-extrabold text-balance">
          <span className="sr-only">
            I build fast, scalable interfaces and the AI workflow that ships them.
          </span>
          <span aria-hidden className="flex flex-wrap gap-x-[0.28em]">
            {headlineWords.map((w, i) => (
              <span key={w} className="rise inline-block" style={rise(wordDelay(i), "0.5em")}>
                {w}
              </span>
            ))}
            <span className="rise inline-block" style={rise(wordDelay(headlineWords.length), "0.5em")}>
              and the <span className="accent">AI workflow</span> that ships them.
            </span>
          </span>
        </h1>

        <p
          className="rise mt-8 max-w-xl text-base leading-relaxed text-text-dim sm:text-lg"
          style={rise(ledeDelay)}
        >
          Frontend engineer with 4+ years of production Vue and React, now at{" "}
          <span className="text-text">LotusFlare</span> on carrier-grade telecom tooling. On my own
          time I run a supervised fleet of coding agents that builds bespoke websites:{" "}
          <span className="text-text">210</span> generated in the first version, then{" "}
          <span className="text-text">45</span> built on request, each independently reviewed.
        </p>

        <div className="rise mt-10 flex flex-wrap items-center gap-3" style={rise(ctaDelay)}>
          {/* both identities carry equal weight - neither outranks the other */}
          <a href="#lane-ai" className="btn btn-primary">
            AI systems →
          </a>
          <a href="#lane-frontend" className="btn btn-primary">
            Frontend work →
          </a>
          <Link href="/resume" className="btn btn-secondary">
            Resume
          </Link>
        </div>
      </div>

      {/* scroll cue */}
      <div className="mono absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-[11px] text-text-faint sm:block">
        scroll ↓
      </div>
    </section>
  );
}
