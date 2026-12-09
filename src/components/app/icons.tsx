import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "square",
  "aria-hidden": true,
};

export const tabIcons: Record<string, React.ReactNode> = {
  home: (
    <svg {...base}>
      <path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z" />
    </svg>
  ),
  work: (
    <svg {...base}>
      <rect x="3.5" y="7" width="17" height="12.5" />
      <path d="M9 7V4.5h6V7M3.5 12.5h17" />
    </svg>
  ),
  specs: (
    <svg {...base}>
      <path d="M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4" />
    </svg>
  ),
  training: (
    <svg {...base}>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11v5c1.6 1.6 3.4 2.3 5.5 2.3s3.9-.7 5.5-2.3v-5M21.5 9v5" />
    </svg>
  ),
  contact: (
    <svg {...base}>
      <rect x="3.5" y="5.5" width="17" height="13" />
      <path d="m4 6.5 8 6.5 8-6.5" />
    </svg>
  ),
};

export const ShareIcon = () => (
  <svg {...base} width={20} height={20}>
    <path d="M12 3.5v11M7.5 8 12 3.5 16.5 8M5 12.5V20h14v-7.5" />
  </svg>
);

export const ArrowIcon = () => (
  <svg {...base} width={18} height={18}>
    <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);
