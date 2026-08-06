import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Combos from "@/components/Combos";
import SkinBand from "@/components/SkinBand";
import StatementBand from "@/components/StatementBand";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import SpaceSection from "@/components/SpaceSection";
import Instagram from "@/components/Instagram";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsappFab from "@/components/WhatsappFab";
import { getContent } from "@/lib/data";
import { waHref } from "@/lib/content";

// El contenido puede editarse desde /admin: renderizar siempre fresco.
export const dynamic = "force-dynamic";

export default async function Home() {
  const { site } = await getContent();
  const wa = waHref(site.whatsapp, site.whatsappMessage);

  return (
    <>
      <AnnouncementBar />
      <Navbar wa={wa} />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Combos />
        <SkinBand />
        <Process />
        <StatementBand />
        <WhyUs />
        <SpaceSection />
        <Instagram />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsappFab href={wa} />
    </>
  );
}
