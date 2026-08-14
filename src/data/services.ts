export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  tech: string[];
}

export const services: Service[] = [
  {
    id: "frontend-development",
    number: "01",
    title: "Frontend Development",
    description:
      "React, Next.js, JavaScript and TypeScript focused frontend development with responsive, clean interfaces.",
    tech: ["React.js", "Next.js", "JavaScript", "TypeScript"],
  },
  {
    id: "modern-web-applications",
    number: "02",
    title: "Modern Web Applications",
    description:
      "Modern web applications using React/Next.js, state management, API integration and scalable frontend architecture.",
    tech: ["Redux", "Zustand", "REST API", "React Query"],
  },
  {
    id: "ui-performance-api",
    number: "03",
    title: "UI, Performance & API Integration",
    description:
      "Responsive UI, clean UX, performance-conscious implementation and reliable REST/API integration.",
    tech: ["Responsive Design", "Tailwind CSS", "MUI", "REST API"],
  },
];
