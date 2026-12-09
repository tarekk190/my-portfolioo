import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { links } from "@/content/content";
import Header from "@/components/chrome/Header";
import PwaRegister from "@/components/app/PwaRegister";
import { dirOf, enabledLocales, getContent, isEnabledLocale } from "@/i18n/config";
import "../globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return enabledLocales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#E9E7E1", viewportFit: "cover" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) return {};
  const c = getContent(lang);
  return {
    metadataBase: new URL(links.site),
    appleWebApp: { capable: true, title: c.identity.model, statusBarStyle: "default" },
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: `/${lang}` },
    openGraph: {
      type: "profile",
      title: c.meta.title,
      description: c.meta.description,
      url: `/${lang}`,
      siteName: `${c.identity.name} — ${c.identity.model}`,
      locale: lang === "ar" ? "ar_EG" : "en_US",
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
  };
}

/** Runs before first paint: flags JS (for scroll reveals) and skips the intro after the first view in a session. */
const bootScript = `document.documentElement.dataset.js="";try{if(sessionStorage.getItem("th01:booted"))document.documentElement.dataset.booted="1"}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  const c = getContent(lang);

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.identity.name,
    jobTitle: c.identity.role,
    email: `mailto:${links.email}`,
    url: links.site,
    image: new URL("/portrait.webp", links.site).toString(),
    address: {
      "@type": "PostalAddress",
      addressLocality: c.identity.city,
      addressCountry: "EG",
    },
    knowsLanguage: ["ar", "en"],
    knowsAbout: c.hero.specs.find((s) => s.label === "Runtime")?.value.split(" · "),
    sameAs: [links.linkedin, links.github],
  };

  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      suppressHydrationWarning
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="th-page">
          <div className="th-container">
            <Header c={c} home={`/${lang}`} />
            {children}
          </div>
        </div>
        <PwaRegister />
      </body>
    </html>
  );
}
