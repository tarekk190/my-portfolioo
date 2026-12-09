import { notFound } from "next/navigation";
import Header from "@/components/chrome/Header";
import Hero from "@/components/hero/Hero";
import Specs from "@/components/specs/Specs";
import { getContent, isEnabledLocale } from "@/i18n/config";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  const c = getContent(lang);

  return (
    <div className="th-page">
      <div className="th-container">
        <Header c={c} />
        <main id="main">
          <Hero c={c} />
          <Specs c={c} />
        </main>
      </div>
    </div>
  );
}
