export interface WhatIDoSection {
  id: string;
  number: string;
  title: string;
  description: string;
  tech: string[];
}

export const whatIDoSections: WhatIDoSection[] = [
  {
    id: "web-development",
    number: "01",
    title: "Web Development",
    description:
      "I build production-ready web applications with React, Next.js, and TypeScript — focused on scalable architecture, responsive interfaces, reliable API integrations, and clean code that stays maintainable as a product grows.",
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
      "Zustand / Redux",
      "Formik / Yup / Zod",
    ],
  },
  {
    id: "flutter-development",
    number: "02",
    title: "Flutter Development",
    description:
      "I build cross-platform mobile applications with Flutter, focused on clean architecture, responsive interfaces, and reliable state management — with solid API and Firebase integrations behind production-ready experiences on both Android and iOS.",
    tech: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST API",
      "BLoC / Cubit",
      "Clean Architecture",
      "Firestore",
    ],
  },
  {
    id: "advanced-solutions",
    number: "03",
    title: "Advanced Solutions",
    description:
      "I turn complex product requirements into reliable, scalable systems — backend integrations, real-time data, authentication, and performance-critical application logic. The focus stays practical: solutions that are maintainable and built to grow.",
    tech: [
      "API Integration",
      "Firebase",
      "Authentication",
      "Real-time Data",
      "Performance",
      "Scalable Architecture",
      "Debugging",
      "System Design",
    ],
  },
];
