"use client";

const LINKS = [
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
];

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  return (
    <nav className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <ul className="flex items-center gap-1 rounded-full border border-[#1f1f1f] bg-[#111111]/80 px-2 py-2 backdrop-blur-md">
        {LINKS.map((link) => (
          <li key={link.href}>
            <button
              onClick={() => scrollTo(link.href)}
              className="rounded-full px-4 py-2 font-mono text-xs text-[#555555] transition-all duration-200 hover:bg-[#1f1f1f] hover:text-[#e8e6e1]"
            >
              {link.label}
            </button>
          </li>
        ))}
        <li>
          <a
            href="mailto:Inkmastersonline@gmail.com"
            className="ml-1 rounded-full bg-[#ff5e3a] px-4 py-2 font-mono text-xs font-bold text-[#0a0a0a] transition-opacity duration-200 hover:opacity-85"
          >
            Hire me
          </a>
        </li>
      </ul>
    </nav>
  );
}
