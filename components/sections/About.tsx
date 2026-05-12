"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LINES = [
  "I'm Abraham Motsitsi — a freelance developer based in South Africa.",
  "I build fast, precise, and polished digital products: marketing sites, web apps, and mobile experiences.",
  "Available for new projects from May 2026.",
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-line",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.18,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="border-t border-[#1f1f1f] px-6 py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-[180px_1fr]">
        {/* Label column */}
        <div className="pt-1">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#555]">About</p>
        </div>

        {/* Text column — three lines, progressively dimmed */}
        <div className="flex flex-col gap-5">
          {LINES.map((line, i) => (
            <p
              key={i}
              className="about-line font-serif leading-[1.4]"
              style={{
                fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                color: `rgba(232, 230, 225, ${1 - i * 0.28})`,
              }}
            >
              {line}
            </p>
          ))}

          {/* Availability chip */}
          <div className="mt-4 inline-flex items-center gap-2 self-start rounded-full border border-[#ff5e3a]/30 px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5e3a] animate-pulse" />
            <span className="font-mono text-xs text-[#ff5e3a]">
              Available · May 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
