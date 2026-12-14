import React from "react";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import MobileCallCTA from "@/components/MobileCallCTA";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import Cursor from "@/components/motion/Cursor";
import SpotlightEffect from "@/components/motion/SpotlightEffect";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import HashScroll from "@/components/HashScroll";

/** Everything around the page content: smooth scroll, intro, cursor, nav and footer. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <div className="grain" aria-hidden="true" />
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <HashScroll />
      <SpotlightEffect />
      <NavBar />
      <main>{children}</main>
      <Footer />
      <MobileCallCTA />
    </SmoothScrollProvider>
  );
}
