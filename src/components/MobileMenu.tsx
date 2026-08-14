"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons";

interface NavLink {
  label: string;
  href: string;
}

export default function MobileMenu({
  open,
  onClose,
  links,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            className="fixed inset-0 z-[95] bg-background/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-y-0 right-0 z-[96] flex w-full flex-col justify-between border-l border-line bg-bg-elevated px-8 py-10 sm:w-[420px]"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-muted">
                Menu
              </span>
              <nav className="mt-10 flex flex-col gap-4">
                {links.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => onNavigate(e, link.href)}
                    data-cursor="hover"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.06,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-display text-4xl uppercase tracking-tight text-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="mailto:tatrkhelal@gmail.com"
                aria-label="Email"
                title="Email"
                data-cursor="hover"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Mail size={16} />
              </a>
              <a
                href="https://wa.me/201211188849"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                data-cursor="hover"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <WhatsappIcon size={16} />
              </a>
              <a
                href="https://github.com/tarekk190"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                data-cursor="hover"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/tarek-helal1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                data-cursor="hover"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
