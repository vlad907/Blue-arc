import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import MarqueeBand from "@/components/MarqueeBand";
import Why from "@/components/Why";
import Services from "@/components/services";
import InstagramWork from "@/components/InstagramWork";
import About from "@/components/About";
import Trustedby from "@/components/trustedby";
import Contact from "@/components/Contact";
import Finale from "@/components/Finale";
import { getTrusted } from "@/lib/trusted";

/* Sections are in page order. Why and Services pin while you scroll, so the
   order here is also the order their scroll triggers must be created in. */
export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const trusted = await getTrusted();

  return (
    <SiteShell>
      <Hero />
      <MarqueeBand />
      <Why />
      <Services />
      <InstagramWork />
      <About />
      <Trustedby logos={trusted} />
      <Contact />
      <Finale />
      {children}
    </SiteShell>
  );
}
