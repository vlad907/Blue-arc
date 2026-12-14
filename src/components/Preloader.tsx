"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis, prefersReducedMotion } from "@/lib/lenis";

const SEEN_KEY = "bluearc-intro";

/**
 * Intro, about 1.2 s: one pixel → a scanline → it opens onto the page. Plays
 * once per browser session (and never under reduced motion). When it hands
 * over it fires `preloader:done`, which the hero and HashScroll wait for.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let handedOver = false;
    const handOver = () => {
      if (handedOver) return;
      handedOver = true;
      document.body.style.overflow = "";
      getLenis()?.start();
      // Only reset to the top on a normal load — if the page was deep-linked to
      // a section (e.g. a Google "Contact" result → /#contact), leave the
      // position alone and let HashScroll align to the target.
      const id = decodeURIComponent((window.location.hash || "").slice(1));
      if (!id || !document.getElementById(id)) window.scrollTo(0, 0);
      document.documentElement.dataset.preloaded = "1";
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("preloader:done"));
    };

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage blocked: just play it */
    }

    const root = rootRef.current;
    const dot = dotRef.current;
    if (prefersReducedMotion() || seen || !root || !dot) {
      handOver();
      setDone(true);
      return;
    }

    getLenis()?.stop();
    document.body.style.overflow = "hidden";

    const tl = gsap
      .timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            /* ignore */
          }
          setDone(true);
        },
      })
      // one pixel
      .fromTo(
        dot,
        { scaleX: 0, scaleY: 0, opacity: 1 },
        { scaleX: 6 / window.innerWidth, scaleY: 6 / window.innerHeight, duration: 0.25, ease: "back.out(3)" }
      )
      // a scanline
      .to(dot, { scaleX: 1, scaleY: 2 / window.innerHeight, duration: 0.45, ease: "power4.inOut" })
      // opens to the page
      .to(dot, { scaleY: 1, opacity: 0.16, duration: 0.45, ease: "power4.inOut" })
      .add(handOver, "-=0.25")
      .to(root, { autoAlpha: 0, duration: 0.35, ease: "power2.out" }, "-=0.2");

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div ref={rootRef} className="intro" aria-hidden="true">
      <i ref={dotRef} />
    </div>
  );
}
