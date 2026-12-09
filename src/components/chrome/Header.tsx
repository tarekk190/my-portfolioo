import type { SiteContent } from "@/content/content";

export default function Header({ c }: { c: SiteContent }) {
  return (
    <header className="th-header">
      <span className="th-header__brand">
        {c.identity.name} — Model {c.identity.model}
      </span>
      <nav aria-label="Primary" className="th-header__nav">
        {c.nav.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>
      <span>{c.identity.rev}</span>
    </header>
  );
}
