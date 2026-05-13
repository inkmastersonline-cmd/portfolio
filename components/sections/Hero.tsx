"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-20 w-20 animate-pulse rounded-full border border-[#ff5e3a]/25" />
    </div>
  ),
});

const WORDS = ["scalable.", "precise.", "fast.", "polished."];
const CYCLE_MS = 2400;

function WordStack() {
  const [current, setCurrent] = useState(0);
  const [phase, setPhase] = useState<"enter" | "exit">("enter");

  useEffect(() => {
    const tick = setInterval(() => {
      setPhase("exit");
      setTimeout(() => {
        setCurrent((i) => (i + 1) % WORDS.length);
        setPhase("enter");
      }, 380);
    }, CYCLE_MS);

    return () => clearInterval(tick);
  }, []);

  return (
    <div className="overflow-hidden" style={{ height: "1.6em" }}>
      <span
        key={`${current}-${phase}`}
        className="block font-serif italic text-[#ff5e3a]"
        style={{
          animation:
            phase === "enter"
              ? "wordUp 0.38s cubic-bezier(0.76,0,0.24,1) forwards"
              : "wordDown 0.38s cubic-bezier(0.76,0,0.24,1) forwards",
        }}
      >
        {WORDS[current]}
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center overflow-hidden"
    >
      {/* 3D canvas — fills the full section behind content */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Top vignette so headline text stays readable */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />

      {/* Bottom vignette */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] h-1/3 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

      {/* Radial halo behind the headline — lifts contrast without hiding the sphere */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 50% 35%, rgba(10,10,10,0.4) 0%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-5xl flex-1 flex-col items-center justify-between px-6 py-20 text-center">
        {/* Upper block */}
        <div className="flex flex-col items-center gap-6 pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#555555]">
            Freelance Developer · Available May 2026
          </p>

          <h1 className="font-serif text-[clamp(2.8rem,7vw,6rem)] leading-[1.08] text-[#e8e6e1]">
            I build products
            <br />
            <span className="text-[#e8e6e1]/75">that earn their keep.</span>
          </h1>
        </div>

        {/* Lower block */}
        <div className="flex flex-col items-center gap-7 pb-12">
          {/* Word-stack row */}
          <div className="flex items-center gap-2 font-mono text-base text-[#555555]">
            <span>Next.js · React Native ·</span>
            <WordStack />
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#works"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#works")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-[#ff5e3a] px-7 py-3 font-mono text-xs font-bold tracking-wide text-[#0a0a0a] transition-opacity hover:opacity-85"
            >
              View my work
            </a>
            <a
              href="mailto:Inkmastersonline@gmail.com"
              className="rounded-full border border-[#1f1f1f] px-7 py-3 font-mono text-xs text-[#555555] transition-all duration-200 hover:border-[#3a3a3a] hover:text-[#e8e6e1]"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#3a3a3a]">
          Scroll
        </span>
        <div className="h-10 w-px bg-gradient-to-b from-[#3a3a3a] to-transparent" />
      </div>
    </section>
  );
}
