"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/lib/data";

export default function Services() {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-item",
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 78%",
          },
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="border-t border-[#1f1f1f] px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-16 font-mono text-xs uppercase tracking-[0.2em] text-[#555]">
          Services
        </p>

        <ul ref={listRef} className="divide-y divide-[#1f1f1f]">
          {services.map((service, i) => (
            <li
              key={i}
              className="service-item group flex items-baseline gap-6 py-6"
            >
              <span className="w-8 shrink-0 font-mono text-xs text-[#3a3a3a] transition-colors duration-200 group-hover:text-[#ff5e3a]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="font-serif text-[#e8e6e1] transition-colors duration-200 group-hover:text-[#ff5e3a]"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2.25rem)" }}
              >
                {service}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
