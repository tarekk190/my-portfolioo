"use client";

import dynamic from "next/dynamic";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const socials = [
  { label: "Email", href: "mailto:tatrkhelal@gmail.com", icon: Mail },
  { label: "Phone", href: "tel:+201211188849", icon: Phone },
  {
    label: "WhatsApp",
    href: "https://wa.me/201211188849",
    icon: WhatsappIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tarek-helal1",
    icon: LinkedinIcon,
  },
  { label: "GitHub", href: "https://github.com/tarekk190", icon: GithubIcon },
];

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden px-6 py-28 sm:px-10 lg:px-16 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-25"
      >
        <HeroScene intensity="low" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background"
      />

      <span className="text-xs uppercase tracking-[0.3em] text-muted">
        06 / Contact
      </span>

      <div className="mt-8">
        <RevealText
          as="h2"
          by="lines"
          className="font-display text-[13vw] uppercase leading-[0.85] tracking-tight sm:text-[8vw] lg:text-[6vw]"
        >
          Let&apos;s build something.
        </RevealText>
      </div>

      <div className="mt-16 flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
        <MagneticButton>
          <a
            href="mailto:tatrkhelal@gmail.com"
            data-cursor="hover"
            className="group inline-flex items-center gap-4 rounded-full border border-line px-8 py-5 text-lg uppercase tracking-wide transition-colors hover:border-accent hover:text-accent sm:text-2xl"
          >
            Get in touch
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-7 sm:w-7" />
          </a>
        </MagneticButton>

        <div className="flex flex-col gap-3 text-sm sm:text-base">
          <a
            href="mailto:tatrkhelal@gmail.com"
            data-cursor="hover"
            className="text-muted transition-colors hover:text-accent"
          >
            tatrkhelal@gmail.com
          </a>
          <a
            href="tel:+201211188849"
            data-cursor="hover"
            className="text-muted transition-colors hover:text-accent"
          >
            +20 121 118 8849
          </a>
          <span className="text-muted">Alexandria, Egypt</span>
        </div>
      </div>

      <div className="mt-24 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
        {socials.map((social) => (
          <MagneticButton key={social.label}>
            <a
              href={social.href}
              target={social.href.startsWith("#") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              data-cursor="hover"
              className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
            >
              <social.icon size={16} />
              {social.label}
            </a>
          </MagneticButton>
        ))}
        <span className="ml-auto text-xs text-muted">
          © {year} Tarek Helal
        </span>
      </div>
    </footer>
  );
}
