import Link from "next/link";
import type { SiteContent } from "@/content/content";

export default function Header({ c, home }: { c: SiteContent; home: string }) {
  return (
    <header className="th-header">
      <Link href={home} className="th-header__brand th-link">
        {c.identity.name} — Model {c.identity.model}
      </Link>
      <nav aria-label="Primary" className="th-header__nav">
        {c.nav.map((item) => (
          <a key={item.id} href={`${home}#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>
      <span>{c.identity.rev}</span>
    </header>
  );
}
