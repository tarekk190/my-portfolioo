import type { SiteContent } from "@/content/content";
import { links } from "@/content/content";
import { ArrowIcon } from "./icons";
import ShareButton from "./ShareButton";
import InstallButton from "./InstallButton";

/**
 * Contact screen of the phone app. Desktop gets the full "Reserve a slot"
 * section later; until then this screen is phone-only.
 */
export default function ContactScreen({ c }: { c: SiteContent }) {
  const { app } = c;
  const L = app.contact;
  const wa = `${links.whatsapp}?text=${encodeURIComponent(`Hi Tarek, I found your portfolio (${c.identity.model}).`)}`;
  const rows = [
    { href: `mailto:${links.email}`, label: L.email, value: links.email, external: false },
    { href: wa, label: L.whatsapp, value: "wa.me", external: true },
    { href: links.linkedin, label: L.linkedin, value: "in/tarek-helal1", external: true },
    { href: links.github, label: L.github, value: "tarekk190", external: true },
  ];

  return (
    <section id="contact-card" className="contact-app" aria-labelledby="contact-app-title">
      <p className="contact-app__kicker">{L.kicker}</p>
      <h2 id="contact-app-title" className="contact-app__title">
        {L.title}
      </h2>
      <p className="contact-app__lead">{L.lead}</p>

      <ul className="contact-app__list">
        {rows.map((r) => (
          <li key={r.label}>
            <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="contact-app__label">{r.label}</span>
              <span className="contact-app__value">{r.value}</span>
              <ArrowIcon />
              {r.external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>

      <div className="contact-app__actions">
        <a href="/th01.vcf" download className="btn btn--solid">
          {L.saveContact}
        </a>
        <ShareButton label={app.share} text={app.shareText} copied={app.copied} className="btn btn--ghost" showLabel />
      </div>
      <p className="contact-app__note">{L.saveContactNote}</p>
      <InstallButton L={app.install} />
    </section>
  );
}
