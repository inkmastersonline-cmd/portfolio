"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="border-t border-[#1f1f1f] px-6 py-32"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        {/* Label */}
        <p className="cta-reveal font-mono text-xs uppercase tracking-[0.2em] text-[#555]">
          Let&apos;s work
        </p>

        {/* Headline */}
        <h2
          className="cta-reveal font-serif leading-[1.05] text-[#e8e6e1]"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          Have a project
          <br />
          in mind?
        </h2>

        {/* Contact links */}
        <div className="cta-reveal flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="mailto:Inkmastersonline@gmail.com"
            className="group inline-flex items-center gap-2 font-mono text-sm text-[#e8e6e1] transition-colors duration-200 hover:text-[#ff5e3a]"
          >
            <span className="h-px w-6 bg-[#ff5e3a] transition-all duration-300 group-hover:w-10" />
            Inkmastersonline@gmail.com
          </a>

          <span className="hidden text-[#3a3a3a] sm:block">·</span>

          <a
            href="https://wa.me/27610815204"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-[#555] transition-colors duration-200 hover:text-[#e8e6e1]"
          >
            WhatsApp →
          </a>
        </div>

        {/* Response-time note */}
        <p className="cta-reveal font-mono text-xs text-[#3a3a3a]">
          I typically respond within 24 hours.
        </p>
      </div>
    </section>
  );
}
