import { notFound } from "next/navigation";
import Hero from "@/components/hero/Hero";
import Specs from "@/components/specs/Specs";
import FieldTests from "@/components/fieldtests/FieldTests";
import Teardown from "@/components/teardown/Teardown";
import Education from "@/components/education/Education";
import AppShell from "@/components/app/AppShell";
import ContactScreen from "@/components/app/ContactScreen";
import { getContent, isEnabledLocale } from "@/i18n/config";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  const c = getContent(lang);

  // Screens are tab groups for the phone app (see AppShell); on desktop they are just wrappers.
  return (
    <>
      <main id="main">
        <div id="home" className="screen" data-screen="home">
          <Hero c={c} />
        </div>
        <div className="screen" data-screen="specs">
          <Specs c={c} />
        </div>
        <div id="work" className="screen" data-screen="work">
          <FieldTests c={c} lang={lang} />
          <Teardown c={c} lang={lang} />
        </div>
        <div id="training" className="screen" data-screen="training">
          <Education c={c} />
        </div>
        <div id="contact" className="screen screen--app-only" data-screen="contact">
          <ContactScreen c={c} />
        </div>
      </main>
      <AppShell c={c} />
    </>
  );
}
