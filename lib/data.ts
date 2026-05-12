export const projects = [
  {
    id: "ledger",
    // TODO: REPLACE — placeholder, swap with real project data
    name: "Ledger",
    subtitle: "Finance Dashboard",
    description: "Internal tool for a small fintech. React, Node, Postgres.",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: null as string | null,
    color: "#141e2a",
    accent: "#38bdf8",
    isConcept: false,
  },
  {
    id: "northwind",
    // TODO: REPLACE — placeholder, swap with real project data
    name: "Northwind Café",
    subtitle: "Marketing & Ordering",
    description: "Marketing site and online ordering for a local café.",
    tags: ["Next.js", "Stripe", "Sanity"],
    href: null as string | null,
    color: "#1e150a",
    accent: "#f59e0b",
    isConcept: false,
  },
  {
    id: "halcyon",
    // TODO: REPLACE — placeholder concept, swap with real project data
    name: "Halcyon Booking",
    subtitle: "Concept",
    description: "Booking platform exploration for boutique hotels.",
    tags: ["Next.js", "Prisma", "Stripe"],
    href: null as string | null,
    color: "#0e1828",
    accent: "#a78bfa",
    isConcept: true,
  },
  {
    id: "fieldnotes",
    // TODO: REPLACE — placeholder concept, swap with real project data
    name: "Field Notes",
    subtitle: "Concept — Mobile",
    description: "Mobile journaling app concept. React Native.",
    tags: ["React Native", "Expo", "SQLite"],
    href: null as string | null,
    color: "#121a12",
    accent: "#86efac",
    isConcept: true,
  },
];

export const services = [
  "Marketing sites & landing pages",
  "Full-stack web applications",
  "React Native mobile apps",
  "UI/UX implementation from Figma",
  "Performance audits & optimization",
  "Ongoing maintenance & support",
];

export const pricing = [
  {
    tier: "Marketing Site",
    price: "$1,200",
    description:
      "Fast, polished, SEO-ready. Ideal for small businesses and personal brands.",
    features: [
      "Up to 6 pages",
      "Mobile responsive",
      "CMS integration",
      "2 revision rounds",
    ],
    featured: false,
  },
  {
    tier: "Web Application",
    price: "$3,500",
    description:
      "Full-stack product with auth, database, and custom business logic.",
    features: [
      "Custom architecture",
      "Auth + database",
      "API integrations",
      "3 revision rounds",
    ],
    featured: true,
  },
  {
    tier: "Mobile App",
    price: "$5,000",
    description:
      "React Native app for iOS and Android, ready for App Store submission.",
    features: [
      "iOS + Android",
      "Native performance",
      "Push notifications",
      "App Store submission",
    ],
    featured: false,
  },
];
