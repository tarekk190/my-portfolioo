/**
 * TH-01 — single source of truth for the site's content (English).
 *
 * Edit text here. Arabic goes in `content.ar.ts` with the same shape
 * (`satisfies SiteContent`), then add "ar" to `enabledLocales` in
 * `src/i18n/config.ts`.
 *
 * Search for "TODO" to find everything that still needs your input.
 */

export const links = {
  email: "tarekhelal191@gmail.com",
  whatsapp: "https://wa.me/201211188849",
  linkedin: "https://www.linkedin.com/in/tarek-helal1",
  github: "https://github.com/tarekk190",
  /** TODO_LINK: set NEXT_PUBLIC_SITE_URL to your production domain (canonical URLs, OG, JSON-LD). */
  site: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const content = {
  meta: {
    title: "Tarek Helal — Full-Stack Developer (TH-01)",
    description:
      "Tarek Helal is a full-stack developer in Alexandria, Egypt, building fast, scalable web apps and platforms with React, Next.js, Node.js and MongoDB. Open to freelance projects and full-time roles.",
  },

  identity: {
    name: "Tarek Helal",
    model: "TH-01",
    serial: "SN · TH-01-2026",
    city: "Alexandria",
    country: "Egypt",
    madeIn: "MADE IN ALEXANDRIA",
    role: "Full-Stack Developer",
    rev: "Spec sheet · Rev. 2026",
  },

  nav: [
    { id: "specs", label: "Specs" },
    { id: "field-tests", label: "Field tests" },
    { id: "changelog", label: "Changelog" },
    { id: "reserve", label: "Contact" },
  ],

  hero: {
    kicker: "Introducing",
    serifLead: "The developer",
    serifItalic: "you've been waiting for.",
    description:
      "Engineered to turn ideas into fast, scalable web apps — designed with taste, built end-to-end, shipped on time.",
    specs: [
      { label: "Class", value: "Full-Stack Developer" },
      { label: "Output", value: "Websites · Web apps · Platforms" },
      { label: "Runtime", value: "React · Next.js · Node.js · MongoDB" },
      { label: "Availability", value: "Open to work", accent: true },
    ],
    primaryCta: "Reserve a slot",
    secondaryCta: "Read the specs",
    dimensions: { width: "FULL-STACK WIDTH", height: "100% HAND-CRAFTED" },
    callouts: [
      { id: "01", name: "PROCESSOR", text: "System architecture & clean logic" },
      { id: "02", name: "OPTICS", text: "Pixel-perfect eye for UI detail" },
      { id: "03", name: "CHASSIS", text: "Built for scale, clients & deadlines" },
      { id: "04", name: "CORE", text: "</> powered. Ships full-stack web apps" },
    ],
    portraitAlt:
      "Tarek Helal, in a black blazer over a t-shirt printed with the </> code symbol",
  },

  /** Shared section chrome: "SHEET 02 / 07" etc. */
  sheets: 7,

  specs: {
    sheet: 2,
    kicker: "Technical specifications",
    title: "Specifications",
    lead: "What's under the hood,",
    leadItalic: "and what it's been tested on.",
    columns: { module: "Module", daily: "Daily drivers", kit: "Also in the kit" },
    statsLabel: "Measured output",
    breakdownLabel: "Breakdown",
    groups: [
      {
        name: "Frontend",
        daily: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"],
        kit: ["MUI", "Redux", "Zustand", "React Query", "Context API"],
      },
      {
        name: "Backend",
        daily: ["Node.js", "Express.js", "RESTful APIs"],
        kit: ["Authentication & Authorization"],
      },
      {
        name: "Data",
        daily: ["MongoDB", "Mongoose"],
        kit: ["Firebase / Firestore", "Supabase"],
      },
      {
        name: "Motion & UI",
        daily: ["GSAP", "Framer Motion", "Figma"],
        kit: ["Three.js"],
      },
      {
        name: "Tooling",
        daily: ["Git", "GitHub", "Vercel"],
        kit: ["Postman", "Zod", "Formik", "Yup"],
      },
      {
        name: "Languages",
        daily: ["Arabic (native)", "English (professional)"],
        kit: [],
      },
    ],
    stats: [
      { value: 2, suffix: "+", label: "years building for the web" },
      { value: 3, suffix: "", label: "field tests" },
      {
        value: 562,
        suffix: "",
        label: "training hours (Digilians)",
        breakdown: [
          ["Technical", 254],
          ["Freelancing", 64],
          ["Soft skills", 64],
          ["Leadership", 40],
          ["English", 140],
        ] as [string, number][],
      },
    ],
  },

  /**
   * Field tests (projects). `published: false` keeps an entry out of the site.
   * Facts merged from the v1 portfolio data (src/data/projects.ts) on 2026-12-09.
   */
  fieldTests: [
    {
      id: "FT-001",
      slug: "maktabet-al-moalmeen",
      published: true,
      name: "Maktabet Al-Moalmeen",
      category: "Freelance · Private client",
      summary:
        "An Arabic educational platform for a real client, connecting teachers and students through classrooms, resources, worksheets and assessments.",
      highlights: [
        "Centralized mock exams, worksheets, classrooms and study resources across every grade level",
        "Dedicated teacher and student account flows",
        "Live pass/fail analytics per exam",
        "Lightweight installable web app",
      ],
      environment: "Web (RTL)",
      client: "KSA",
      role: "Freelance Full-Stack Developer",
      // From the v1 data. TODO: confirm. Your brief implied Express + MongoDB.
      stack: ["Next.js", "Node.js", "TypeScript", "Firebase"],
      status: "LIVE",
      stamp: "PASSED",
      result: "TODO: add a real result (users, teachers, exams taken…)",
      live: "https://makbih-elmo3almen.vercel.app/",
      repo: null, // private client
      media: {
        hero: "/projects/ft-001/hero.webp",
        gallery: ["/projects/ft-001/exams.webp", "/projects/ft-001/classrooms.webp", "/projects/ft-001/signup.webp"],
      },
    },
    {
      id: "FT-002",
      slug: "speroflow",
      published: true,
      name: "SperoFlow",
      category: "Product · Team",
      summary:
        "An AI-powered productivity and life-management platform: tasks, priorities, goals, habits and calendar in one place.",
      highlights: [],
      environment: "Web",
      client: null,
      role: "Collaborative Developer",
      stack: ["TODO: stack"],
      status: "IN ACTIVE DEVELOPMENT",
      stamp: "IN PROGRESS",
      result: "In active development.",
      live: null,
      repo: null,
      media: { hero: null, gallery: [] }, // TODO: add /projects/ft-002/hero.webp
    },
    {
      id: "FT-003",
      slug: "omnibuy",
      published: true,
      name: "Omnibuy",
      category: "Full-stack MERN commerce",
      summary:
        "A full-stack e-commerce app built with Next.js, Node.js, Express and MongoDB, with browsing, filtering, cart flows and REST APIs.",
      highlights: [
        "Multi-category catalog: Electronics, Fashion, Home & Kitchen, Beauty and Kids",
        "Product filtering, wishlists, ratings and sale pricing",
        "Persistent cart drawer with live subtotal and checkout",
        "User accounts",
        "Full Arabic/English localization with RTL support",
      ],
      environment: "Web (EN / AR · RTL)",
      client: null,
      role: "Full-Stack Developer",
      stack: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB"],
      status: "LIVE DEMO",
      stamp: "PASSED",
      result: "TODO: add a real result",
      live: "https://next-e-commerce-blond.vercel.app/en",
      repo: null, // TODO_LINK: GitHub repo, if public
      media: {
        hero: "/projects/ft-003/hero.webp",
        gallery: ["/projects/ft-003/products.webp", "/projects/ft-003/category.webp", "/projects/ft-003/cart.webp"],
      },
    },
    {
      id: "FT-004",
      slug: "iphone-store",
      published: false, // kept for later — decide whether to publish
      name: "iPhone Store Interface",
      category: "Immersive 3D commerce",
      summary:
        "An immersive product showcase blending GSAP choreography with Three.js visuals.",
      highlights: [],
      environment: "Web",
      client: null,
      role: "Frontend Developer",
      stack: ["React.js", "GSAP", "Three.js"],
      status: "LIVE DEMO",
      stamp: "PASSED",
      result: "TODO: add a real result",
      live: "https://iphone-store-tau.vercel.app/",
      repo: null,
      media: {
        hero: "/projects/ft-004/hero.webp",
        gallery: ["/projects/ft-004/screen-2.webp", "/projects/ft-004/screen-3.webp", "/projects/ft-004/screen-4.webp"],
      },
    },
  ],

  changelog: [
    {
      version: "v0.1",
      date: "2023",
      title: "Graduated — Tanta University, Faculty of Commerce",
      notes: [
        ["Added", "curiosity"],
        ["Added", "a developer who speaks business: scope, budget, ROI"],
      ],
    },
    {
      version: "v1.0",
      date: "2024–2025",
      title: "Route Academy — Front-End Development Diploma",
      notes: [["Added", "React, modern UI"]],
    },
    {
      version: "v2.0",
      date: "2025",
      title: "Went full-stack. Freelance delivery of Maktabet Al-Moalmeen",
      notes: [["Added", "Node, Express, MongoDB, real clients"]],
    },
    {
      version: "v2.5",
      date: "Jan–Jun 2026",
      title: "Digilians Initiative — Full-Stack / MERN track",
      notes: [
        ["Added", "254 technical hours, 562 in total"],
        ["Improved", "leadership, communication"],
      ],
    },
    {
      version: "v3.0",
      date: "now",
      title: "Building SperoFlow. Open to new roles and projects",
      notes: [["Upcoming", "your product"]],
    },
  ],

  reserve: {
    configurations: ["Landing page", "Web app", "Full platform", "Full-time role"],
  },
};

export type SiteContent = typeof content;
