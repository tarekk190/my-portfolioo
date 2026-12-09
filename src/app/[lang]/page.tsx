import { notFound } from "next/navigation";
import Hero from "@/components/hero/Hero";
import Specs from "@/components/specs/Specs";
import FieldTests from "@/components/fieldtests/FieldTests";
import Teardown from "@/components/teardown/Teardown";
import Education from "@/components/education/Education";
import { getContent, isEnabledLocale } from "@/i18n/config";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  const c = getContent(lang);

  return (
    <main id="main">
      <Hero c={c} />
      <Specs c={c} />
      <FieldTests c={c} lang={lang} />
      <Teardown c={c} lang={lang} />
      <Education c={c} />
    </main>
  );
}
