export interface ProjectImages {
  hero: string;
  gallery?: string[];
  // Flip to true once the real files exist at these paths in public/.
  ready: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  live: string | null;
  github: string | null;
  privateClient?: boolean;
  cursorLabel: string;
  featured?: boolean;
  images?: ProjectImages;
  // Optional per-project glow color for its visual card. Falls back to the
  // site's lime accent (--color-accent) when omitted.
  accentColor?: string;
}

export const projects: Project[] = [
  {
    id: "makbih-elmo3almen",
    title: "Makbih Elmo3almen",
    category: "Freelance / Private Client",
    description:
      "An all-in-one Arabic e-learning platform built for a Saudi client, giving teachers and students one place for centralized mock exams, worksheets, classrooms, and study resources across every grade level — with dedicated teacher and student account flows, live pass/fail analytics per exam, and a lightweight installable web app.",
    tech: ["Next.js", "Node.js", "TypeScript", "Firebase"],
    live: "https://makbih-elmo3almen.vercel.app/",
    github: null,
    privateClient: true,
    cursorLabel: "VIEW CASE STUDY",
    images: {
      hero: "/projects/makbih-elmo3almen/hero.png",
      gallery: [
        "/projects/makbih-elmo3almen/exams.png",
        "/projects/makbih-elmo3almen/classrooms.png",
        "/projects/makbih-elmo3almen/signup.png",
      ],
      ready: true,
    },
  },
  {
    id: "iphone-store",
    title: "iPhone Store Interface",
    category: "Immersive 3D Commerce",
    description:
      "An immersive product showcase blending GSAP choreography with Three.js visuals for a native-app-grade browsing experience.",
    tech: ["React.js", "GSAP", "Three.js", "3D Visuals"],
    live: "https://iphone-store-tau.vercel.app/",
    github: null,
    cursorLabel: "VIEW PROJECT",
    images: {
      hero: "/projects/iphone-store/1.png",
      gallery: [
        "/projects/iphone-store/2.png",
        "/projects/iphone-store/3.png",
        "/projects/iphone-store/4.png",
      ],
      ready: true,
    },
  },
  {
    id: "dashboard",
    title: "Admin Dashboard",
    category: "Data & Operations",
    description:
      "A scalable admin interface with dynamic charts, tables, and theming, built to manage complex operational data.",
    tech: ["React.js", "Material UI", "Charts", "Tables", "Theming"],
    live: null,
    github: null,
    cursorLabel: "VIEW PROJECT",
  },
  {
    id: "ecommerce",
    title: "Omnibuy",
    category: "Full-Stack MERN Commerce",
    description:
      "A multi-category e-commerce storefront (Omnibuy) built on the MERN stack with Next.js and TypeScript — Electronics, Fashion, Home & Kitchen, Beauty and Kids categories, product filtering, wishlists, ratings and sale pricing, a persistent cart drawer with live subtotal and checkout, user accounts, and full Arabic/English bilingual localization with RTL support.",
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "TypeScript"],
    live: "https://next-e-commerce-blond.vercel.app/en",
    github: null,
    cursorLabel: "VIEW PROJECT",
    images: {
      hero: "/projects/ecommerce/hero.png",
      gallery: [
        "/projects/ecommerce/products.png",
        "/projects/ecommerce/category.png",
        "/projects/ecommerce/cart.png",
      ],
      ready: true,
    },
  },
];
