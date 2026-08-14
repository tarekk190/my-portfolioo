export interface TimelineBreakdownItem {
  hours: string;
  label: string;
}

export interface TimelineEntry {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  meta: string;
  period?: string;
  breakdown?: TimelineBreakdownItem[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "digilians",
    index: "01",
    title: "Digilians",
    subtitle: "الرواد الرقميون",
    meta: "4-Month Training Program",
    breakdown: [
      { hours: "254h", label: "Technical Training" },
      { hours: "140h", label: "Freelancing" },
      { hours: "140h", label: "English" },
      { hours: "64h", label: "Soft Skills" },
      { hours: "64h", label: "Leadership" },
    ],
  },
  {
    id: "route-academy",
    index: "02",
    title: "Route Academy",
    meta: "Front-End Diploma",
    period: "2025",
  },
  {
    id: "tanta-university",
    index: "03",
    title: "Tanta University",
    meta: "Faculty of Commerce",
    period: "2023",
  },
];
