"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";

type Project = (typeof projects)[number];

function ProjectTile({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-sm border border-[#1f1f1f] bg-[#0d0d0d]">
      {/* Colour-block thumbnail */}
      <div
        className="relative h-64 overflow-hidden"
        style={{ backgroundColor: project.color }}
      >
        {/* Large bg letterform — scales on hover for visual depth */}
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[8rem] font-bold leading-none opacity-[0.07] transition-transform duration-500 ease-out group-hover:scale-110 select-none"
          style={{ color: project.accent }}
          aria-hidden
        >
          {project.name.split(" — ")[0].charAt(0)}
        </span>

        {/* Concept badge */}
        {project.isConcept && (
          <span
            className="absolute right-4 top-4 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
            style={{ color: project.accent, borderColor: `${project.accent}50` }}
          >
            Concept
          </span>
        )}

        {/* Bottom row: name + arrow */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5">
          <h3 className="font-serif text-2xl leading-tight text-[#e8e6e1]">
            {project.name}
          </h3>
          {/* Arrow slides in from right on hover */}
          <span
            className="translate-x-4 font-mono text-xl opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
            style={{ color: project.accent }}
            aria-hidden
          >
            ↗
          </span>
        </div>
      </div>

      {/* Info row */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-t border-[#1f1f1f] px-5 py-4">
        <div>
          <p className="font-mono text-xs text-[#e8e6e1]/70">{project.subtitle}</p>
          <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#555]">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#1f1f1f] px-2 py-0.5 font-mono text-[10px] text-[#3a3a3a]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Works() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".works-tile",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="works" className="border-t border-[#1f1f1f] px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-16 font-mono text-xs uppercase tracking-[0.2em] text-[#555]">
          Selected Works
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {projects.map((project) => (
            <div key={project.id} className="works-tile">
              <ProjectTile project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
