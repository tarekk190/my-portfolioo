/**
 * TH-01 — single source of truth for the site's content (English).
 *
 * Edit text here. Arabic goes in `content.ar.ts` with the same shape
 * (`satisfies SiteContent`), then add "ar" to `enabledLocales` in
 * `src/i18n/config.ts`.
 *
 * Search for "TODO" to find everything that still needs your input.
 */

/** Official Digilians hour breakdown (562h). Used by Specs and the Certification log. */
export const digiliansHours: [string, number][] = [
  ["Technical", 254],
  ["Freelancing", 64],
  ["Soft skills", 64],
  ["Leadership", 40],
  ["English", 140],
];

export const links = {
  email: "tarekhelal191@gmail.com",
  whatsapp: "https://wa.me/201211188849",
  linkedin: "https://www.linkedin.com/in/tarek-helal1",
  github: "https://github.com/tarekk190",
  /** TODO_LINK: set NEXT_PUBLIC_SITE_URL to your production domain (canonical URLs, OG, JSON-LD). */
  site: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export type FieldTest = {
  id: string;
  slug: string;
  published: boolean;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  environment: string;
  client: string | null;
  role: string;
  stack: string[];
  status: string;
  stamp: "PASSED" | "IN PROGRESS";
  live: string | null;
  repo: string | null;
  /** App store links for mobile apps. */
  stores?: { appStore: string | null; googlePlay: string | null };
  /** `device: "phone"` shows portrait app screens side by side in phone frames. */
  media: { hero: string | null; gallery: string[]; device?: "browser" | "phone" };
  caseStudy: {
    problem: string;
    decisions: string[];
    /** Optional before/after shown as an incident report. */
    incident?: { issue: string; fix: string; status: string };
    result: string | null;
    next: string[];
  };
};

export const content = {
  meta: {
    title: "Tarek Helal — Software Developer, Websites & Apps (TH-01)",
    description:
      "Tarek Helal is a software developer in Alexandria, Egypt, building websites, web apps and mobile apps with React, Next.js, Flutter and Node.js. Open to freelance projects and full-time roles.",
  },

  identity: {
    name: "Tarek Helal",
    model: "TH-01",
    serial: "SN · TH-01-2026",
    city: "Alexandria",
    country: "Egypt",
    madeIn: "MADE IN ALEXANDRIA",
    role: "Software Developer — Websites & Apps",
    rev: "Spec sheet · Rev. 2026",
  },

  nav: [
    { id: "specs", label: "Specs" },
    { id: "field-tests", label: "Field tests" },
    { id: "education", label: "Training" },
    { id: "changelog", label: "Changelog" },
    { id: "reserve", label: "Contact" },
  ],

  hero: {
    kicker: "Introducing",
    serifLead: "The developer",
    serifItalic: "you've been waiting for.",
    description:
      "Engineered to turn ideas into fast, scalable websites and apps — designed with taste, built end-to-end, shipped on time.",
    specs: [
      { label: "Class", value: "Software Developer" },
      { label: "Output", value: "Websites · Web apps · Mobile apps" },
      { label: "Runtime", value: "React · Next.js · Flutter · Node.js · MongoDB" },
      { label: "Availability", value: "Open to work", accent: true },
    ],
    primaryCta: "Reserve a slot",
    secondaryCta: "Read the specs",
    dimensions: { width: "FULL-STACK WIDTH", height: "100% HAND-CRAFTED" },
    callouts: [
      { id: "01", name: "PROCESSOR", text: "System architecture & clean logic" },
      { id: "02", name: "OPTICS", text: "Pixel-perfect eye for UI detail" },
      { id: "03", name: "CHASSIS", text: "Built for scale, clients & deadlines" },
      { id: "04", name: "CORE", text: "</> powered. Ships websites & apps" },
    ],
    /** Phone app: hotspots + bottom sheet + tilt. */
    mobile: {
      hotspot: "Open callout",
      tilt: "Enable tilt",
      tiltHint: "Tilt your phone",
      dragHint: "Drag the portrait",
      close: "Close",
      prev: "Previous callout",
      next: "Next callout",
      of: "/",
    },
    portraitAlt:
      "Tarek Helal, in a black blazer over a t-shirt printed with the </> code symbol",
  },

  /** Shared section chrome: "SHEET 02 / 07" etc. */
  sheets: 8,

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
        name: "Mobile",
        daily: ["Flutter", "Dart"],
        kit: ["PWA"],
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
        name: "AI integration",
        daily: [],
        kit: ["OpenAI API", "n8n"],
      },
      {
        name: "Deploy & infrastructure",
        daily: ["Vercel", "Docker"],
        kit: ["VPS (Linux)", "Cloudflare"],
      },
      {
        name: "Tooling",
        daily: ["Git", "GitHub"],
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
      { value: 0, suffix: "", label: "field tests", countOf: "publishedFieldTests" }, // value is computed
      {
        value: 562,
        suffix: "",
        label: "training hours (Digilians)",
        breakdown: digiliansHours,
      },
    ],
  },

  fieldTestsSection: {
    sheet: 3,
    kicker: "Field test reports",
    title: "Field tests",
    lead: "Tested in the field,",
    leadItalic: "not in a tutorial.",
    labels: {
      report: "Field test report",
      environment: "Environment",
      client: "Client",
      role: "Role",
      stack: "Stack",
      status: "Status",
      observations: "Observations",
      result: "Result",
      readReport: "Read the full report",
      live: "Live",
      repo: "Source",
      privateRepo: "Private client",
      mediaPending: "Image pending",
      figure: "Fig.",
      back: "All field tests",
      next: "Next report",
      previous: "Previous report",
      pending: "Pending: to be documented",
      nextTag: "Next revision",
      close: "Close report",
      appStore: "App Store",
      googlePlay: "Google Play",
      issue: "Issue",
      fix: "Fix",
      incidentStatus: "Status",
    },
    caseSections: {
      brief: "Brief",
      role: "My role",
      stack: "Stack",
      shipped: "What shipped",
      decisions: "Key decisions",
      result: "Result",
      screens: "Screens",
      next: "What I'd do next",
      incident: "Incident report",
    },
  },

  /**
   * Field tests (projects). `published: false` keeps an entry off the site.
   * Facts merged from the v1 portfolio data (src/data/projects.ts) on 2026-12-09.
   * `caseStudy.problem` is derived from the summary; everything marked TODO needs
   * your real input (decisions, results, next steps). Empty TODO sections show a
   * "pending" marker in `npm run dev` only and are hidden in production.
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
      live: "https://makbih-elmo3almen.vercel.app/",
      repo: null, // private client
      media: {
        hero: "/projects/ft-001/hero.webp",
        gallery: ["/projects/ft-001/exams.webp", "/projects/ft-001/classrooms.webp", "/projects/ft-001/signup.webp"],
      },
      caseStudy: {
        problem:
          "A client in Saudi Arabia needed one Arabic-first place where teachers and students could run mock exams, share worksheets and study resources, and manage classrooms across every grade level.",
        decisions: [], // TODO: 2–4 key technical/product decisions and why
        result: null, // TODO: a real result (users, teachers, exams taken, delivery time…)
        next: [], // TODO: 2–3 things you'd do next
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
      stack: [], // TODO: stack
      status: "IN ACTIVE DEVELOPMENT",
      stamp: "IN PROGRESS",
      live: null,
      repo: null,
      media: { hero: null, gallery: [] }, // TODO: add /projects/ft-002/hero.webp
      caseStudy: {
        problem:
          "Bring tasks, priorities, goals, habits and calendar together in a single AI-powered platform.",
        decisions: [], // TODO
        result: null, // in active development
        next: [], // TODO
      },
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
      live: "https://next-e-commerce-blond.vercel.app/en",
      repo: null, // TODO_LINK: GitHub repo, if public
      media: {
        hero: "/projects/ft-003/hero.webp",
        gallery: ["/projects/ft-003/products.webp", "/projects/ft-003/category.webp", "/projects/ft-003/cart.webp"],
      },
      caseStudy: {
        problem:
          "Build a complete multi-category storefront end to end (catalog, filtering, cart and checkout flows, accounts and REST APIs) and ship it in two languages.",
        decisions: [], // TODO
        result: null, // TODO
        next: [], // TODO
      },
    },
    {
      id: "FT-004",
      slug: "px-league",
      published: true,
      name: "PX League",
      category: "Freelance · client app",
      summary:
        "A football predictions app: follow live matches, predict results, join public or private leagues and climb the leaderboard.",
      highlights: [
        "Live match updates: today's matches, scores and results",
        "Predictions scored on a points system",
        "Public and private leagues with friend invites",
        "Leaderboards and push notifications",
        "Arabic-first with full RTL",
      ],
      environment: "iOS · Android (AR · RTL)",
      client: "Tariq Humedi",
      role: "Solo developer: design, Flutter app, Node.js backend, deployment and operations",
      stack: ["Flutter", "Dart", "Node.js", "Docker", "VPS (Linux)", "Cloudflare"],
      status: "LIVE",
      stamp: "PASSED",
      live: null,
      repo: null,
      stores: {
        appStore: "https://apps.apple.com/sa/app/px-league/id6806053831?l=ar",
        googlePlay: "https://play.google.com/store/apps/details?id=com.pxleague.app",
      },
      media: {
        device: "phone",
        hero: "/projects/ft-004/ft-004-01.webp",
        gallery: ["/projects/ft-004/ft-004-02.webp", "/projects/ft-004/ft-004-03.webp", "/projects/ft-004/ft-004-04.webp"],
      },
      caseStudy: {
        problem:
          "Users need to follow live match events (scores, results, predictions and leaderboards) as they happen. After launch, users reported that live events and in-app updates weren't arriving reliably for many of them. For a predictions app, that's the core experience breaking.",
        decisions: [
          "Treated reliability as the product, not a backend detail: fixing live updates came before shipping new features.",
          "Moved the backend off its original hosting to my own VPS, so I control the server, the resources and the runtime.",
          "Containerized the Node.js backend with Docker for consistent, reproducible deployments and easy restarts.",
          "Put Cloudflare in front of the server for DNS, SSL and protection.",
          "Built the app Arabic-first with full RTL, for a Saudi and Gulf football audience.",
        ],
        incident: {
          issue: "Live events unreliable",
          fix: "VPS + Docker + Cloudflare",
          status: "Resolved",
        },
        result:
          "After the move to a VPS with Docker, the live-event problems users were reporting stopped. The app has run in production since, live on the App Store and Google Play: users follow matches, make predictions and compete in private leagues without the earlier issues.",
        next: [
          "Monitoring and alerts (uptime and error tracking) to catch problems before users report them.",
          "A CI/CD pipeline that builds the Docker image and deploys automatically on every release.",
          "Load testing for peak moments (big matches), and horizontal scaling of the backend when needed.",
          "Richer social features: in-league chat and shareable prediction cards.",
        ],
      },
    },
    {
      id: "FT-005",
      slug: "arena-live",
      published: false, // TODO: publish once the fields below are filled
      name: "arena-live",
      category: "Mobile app", // TODO
      summary: "", // TODO: one-line description
      highlights: [],
      environment: "iOS · Android", // confirmed: on both stores
      client: null,
      role: "", // TODO
      stack: [], // TODO
      status: "LIVE",
      stamp: "PASSED",
      live: null,
      repo: null,
      stores: { appStore: null, googlePlay: null }, // TODO_LINK ×2
      media: { hero: null, gallery: [] }, // TODO: /projects/ft-005/hero.webp
      caseStudy: { problem: "", decisions: [], result: null, next: [] },
    },
    {
      id: "FT-006",
      slug: "iphone-store",
      published: false, // kept for later — decide whether to publish
      name: "iPhone Store Interface",
      category: "Immersive 3D commerce",
      summary: "An immersive product showcase blending GSAP choreography with Three.js visuals.",
      highlights: [],
      environment: "Web",
      client: null,
      role: "Frontend Developer",
      stack: ["React.js", "GSAP", "Three.js"],
      status: "LIVE DEMO",
      stamp: "PASSED",
      live: "https://iphone-store-tau.vercel.app/",
      repo: null,
      media: {
        hero: "/projects/ft-006/hero.webp",
        gallery: ["/projects/ft-006/screen-2.webp", "/projects/ft-006/screen-3.webp", "/projects/ft-006/screen-4.webp"],
      },
      caseStudy: { problem: "", decisions: [], result: null, next: [] },
    },
    {
      id: "FT-007",
      slug: "admin-dashboard",
      published: false, // kept unpublished (no link or screenshots yet)
      name: "Admin Dashboard",
      category: "Data & operations",
      summary:
        "A scalable admin interface with dynamic charts, tables and theming, built to manage complex operational data.",
      highlights: [],
      environment: "Web",
      client: null,
      role: "Frontend Developer",
      stack: ["React.js", "Material UI"],
      status: "ARCHIVED",
      stamp: "PASSED",
      live: null,
      repo: null,
      media: { hero: null, gallery: [] },
      caseStudy: { problem: "", decisions: [], result: null, next: [] },
    },
  ] satisfies FieldTest[] as FieldTest[],

  /**
   * Teardown: an exploded view of one field test. Only confirmed facts:
   * every label below comes from FT-003's stack and highlights.
   */
  teardown: {
    sheet: 4,
    kicker: "Teardown",
    title: "Teardown",
    lead: "Every layer,",
    leadItalic: "built and owned.",
    subject: "FT-003",
    caption: "Subject: FT-003 Omnibuy · schematic, simplified",
    readReport: "Read the report",
    scrollHint: "Scroll to take it apart",
    prevLayer: "Previous layer",
    nextLayer: "Next layer",
    layers: [
      {
        id: "interface",
        name: "Interface",
        stack: "Next.js · TypeScript",
        text: "A storefront in English and Arabic, with full RTL support.",
      },
      {
        id: "components",
        name: "Components",
        stack: "React",
        text: "Catalog, filters, wishlists, ratings and a persistent cart drawer.",
        parts: ["Search", "Filters", "Product grid", "Ratings", "Wishlist", "Cart drawer"],
      },
      {
        id: "api",
        name: "API",
        stack: "Node.js · Express",
        text: "The REST API layer behind the storefront.",
      },
      {
        id: "data",
        name: "Data",
        stack: "MongoDB",
        text: "The document database behind the API.",
      },
    ],
  },

  /**
   * Education & training — the "Certification log".
   * `cert` is the file name WITHOUT extension in public/certs/. The site looks for
   * .pdf, .jpg, .jpeg, .png or .webp at build time; the VERIFIED stamp and the
   * "View credential" button appear only when the file exists.
   */
  education: {
    sheet: 5,
    kicker: "Certification log",
    title: "Education & training",
    lead: "Not the usual path,",
    leadItalic: "and that's the point.",
    labels: {
      details: "Details",
      entry: "Log entry",
      credential: "Credential",
      track: "Track",
      dates: "Dates",
      hours: "Hours",
      status: "Status",
      verified: "Verified",
      onFile: "Certificate on file",
      onRequest: "Certificate available on request",
      viewCredential: "View credential",
      hoursBreakdown: "562 hours · official breakdown",
    },
    entries: [
      {
        id: "LOG-03",
        institution: "Digilians Initiative",
        institutionAlt: "Digital Pioneers",
        institutionAr: "الرواد الرقميون",
        credential: "Full-Stack Track (MERN)",
        dates: "Jan 31 – Jun 18, 2026",
        hours: 562,
        hoursBreakdown: true,
        note: "Six months of full-stack engineering, plus freelancing, leadership, soft skills and professional English.",
        cert: "digilians",
      },
      {
        id: "LOG-02",
        institution: "Route IT Training Center",
        institutionAlt: null,
        institutionAr: null,
        credential: "Frontend Development Diploma",
        dates: "Completed Feb 2025",
        hours: null, // certificate lists no hours
        hoursBreakdown: false,
        note: "Where I learned to code professionally: modern JavaScript, React and production UI.",
        cert: "route",
      },
      {
        id: "LOG-01",
        institution: "Tanta University",
        institutionAlt: "Faculty of Commerce",
        institutionAr: null,
        credential: "Bachelor of Commerce",
        dates: "2023",
        hours: null,
        hoursBreakdown: false,
        note: "Not a software degree, and that's a strength: I came from business, so I think in scope, budget and users, not just code.",
        cert: "tanta", // optional: add public/certs/tanta.(pdf|jpg) to show it as verified
      },
    ],
  },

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
      title: "Route IT Training Center — Frontend Development Diploma",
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

  /** Phone-only app shell: bottom tabs, app bar, contact screen. */
  app: {
    tabs: [
      { id: "home", label: "Home" },
      { id: "work", label: "Work" },
      { id: "specs", label: "Specs" },
      { id: "training", label: "Training" },
      { id: "contact", label: "Contact" },
    ],
    tabsLabel: "Sections",
    status: "Open to work",
    reserve: "Reserve a slot",
    share: "Share this unit",
    shareText: "Tarek Helal (TH-01): software developer for websites and apps.",
    copied: "Link copied",
    contact: {
      kicker: "Contact",
      title: "Reach the unit",
      lead: "Email or WhatsApp, whichever is easier for you.",
      email: "Email",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      saveContact: "Save contact",
      saveContactNote: "Adds TH-01 to your phone's contacts (.vcf)",
    },
    reboot: {
      pull: "Pull to reboot",
      release: "Release to reboot",
      title: "Rebooting TH-01…",
      log: ["Loading specs", "Calibrating optics", "Running field tests", "Ready to ship"],
    },
    install: {
      title: "Install TH-01",
      note: "Keep it on your home screen, like an app",
      iosTitle: "Add TH-01 to your home screen",
      iosSteps: ["Tap the Share button in Safari's toolbar.", "Choose “Add to Home Screen”.", "Tap “Add”. TH-01 opens full screen, like an app."],
      close: "Close",
    },
  },
};

export type SiteContent = typeof content;
