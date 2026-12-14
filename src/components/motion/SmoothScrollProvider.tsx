"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis, prefersReducedMotion, smoothScrollTo } from "@/lib/lenis";

/**
 * Page-wide motion plumbing:
 *  - Lenis inertia scrolling bound to GSAP's ScrollTrigger (off under reduced motion)
 *  - every in-page "#section" link scrolls smoothly, clear of the floating nav
 *  - `.btn` press ripple
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // In-page anchors + button ripple (these work with or without Lenis).
  useEffect(() => {
    const reduced = prefersReducedMotion();

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.length <= 1 || !document.getElementById(href.slice(1))) return;
      e.preventDefault();
      smoothScrollTo(href);
      history.pushState(null, "", href);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced) return;
      const btn = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".btn");
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "rip";
      s.style.left = `${e.clientX - r.left}px`;
      s.style.top = `${e.clientY - r.top}px`;
      btn.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    };

    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      // Reveal everything immediately; native scroll stays in charge.
      document.documentElement.classList.add("reduced-motion");
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, touchMultiplier: 1.4 });
    setLenis(lenis);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    // Recompute triggers once fonts/images settle.
    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 350);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(onRaf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
