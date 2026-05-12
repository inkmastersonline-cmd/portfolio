"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pricing } from "@/lib/data";

export default function Pricing() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pricing-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 78%",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pricing" className="border-t border-[#1f1f1f] px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-16 font-mono text-xs uppercase tracking-[0.2em] text-[#555]">
          Pricing
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {pricing.map((tier) => (
            <div
              key={tier.tier}
              className={`pricing-card flex flex-col rounded-sm p-7 ${
                tier.featured
                  ? "border border-[#ff5e3a]/40 bg-[#ff5e3a]/[0.04]"
                  : "border border-[#1f1f1f] bg-[#0d0d0d]"
              }`}
            >
              {tier.featured && (
                <span className="mb-5 self-start rounded-full bg-[#ff5e3a]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#ff5e3a]">
                  Most popular
                </span>
              )}

              <p className="font-mono text-xs uppercase tracking-widest text-[#555]">
                {tier.tier}
              </p>

              <p className="mt-3 font-serif text-5xl text-[#e8e6e1]">
                {tier.price}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#555]">
                starting from
              </p>

              <p className="mt-5 font-mono text-xs leading-relaxed text-[#555]">
                {tier.description}
              </p>

              <ul className="mt-6 flex flex-col gap-2.5">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 font-mono text-xs text-[#e8e6e1]/65"
                  >
                    <span className="mt-px shrink-0 text-[#ff5e3a]">—</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <a
                  href="mailto:Inkmastersonline@gmail.com"
                  className={`block rounded-full py-3 text-center font-mono text-xs font-bold transition-opacity duration-200 hover:opacity-85 ${
                    tier.featured
                      ? "bg-[#ff5e3a] text-[#0a0a0a]"
                      : "border border-[#1f1f1f] text-[#555] hover:border-[#3a3a3a] hover:text-[#e8e6e1]"
                  }`}
                >
                  {tier.featured ? "Get started" : "Enquire"}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-[#3a3a3a]">
          All prices in USD. Custom scopes available — just ask.
        </p>
      </div>
    </section>
  );
}
