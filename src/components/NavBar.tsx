"use client";

import React, { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/asset-path";
import { getLenis, prefersReducedMotion } from "@/lib/lenis";
import { gsap } from "@/lib/gsap";
import { Magnetic } from "@/components/motion";
import { useSectionHref } from "@/lib/use-section-href";

/** Each link targets the home-page section with this id. */
const NAV_LINKS = [
  { id: "services", label: "Services" },
  { id: "ourwork", label: "Our work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Floating glass pill. Shrinks after the first scroll, hides on the way down
 * and returns on the way up; a sliding highlight tracks the section in view.
 * Under 1020px the links move into a full-screen menu.
 * (In-page anchor scrolling is handled globally by SmoothScrollProvider.)
 * On the service pages the same links lead back to the home page's sections,
 * and "Services" stays highlighted.
 */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [shrunk, setShrunk] = useState(false);
  const [hidden, setHidden] = useState(false);
  // The nav-linked section currently in view, if any.
  const [inView, setInView] = useState<string | null>(null);
  const { pathname, onHome, homeHref, sectionHref } = useSectionHref();
  const activeId = inView ?? (onHome ? null : "services");

  const linksRef = useRef<HTMLDivElement | null>(null);
  const indRef = useRef<HTMLSpanElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Shrink / hide on scroll.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setShrunk(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 500 && !openRef.current);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which section is in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          setInView(NAV_LINKS.some((l) => l.id === id) ? id : null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Slide the highlight under the active link.
  useEffect(() => {
    const place = () => {
      const ind = indRef.current;
      const wrap = linksRef.current;
      if (!ind || !wrap) return;
      const a = activeId
        ? wrap.querySelector<HTMLAnchorElement>(`a[data-id="${activeId}"]`)
        : null;
      if (!a) {
        ind.style.opacity = "0";
        return;
      }
      ind.style.opacity = "1";
      ind.style.width = `${a.offsetWidth}px`;
      ind.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeId, shrunk]);

  // Mobile menu: lock scroll, Escape to close, links come in one by one.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    let tween: gsap.core.Tween | undefined;
    if (menuRef.current && !prefersReducedMotion()) {
      tween = gsap.fromTo(
        menuRef.current.querySelectorAll("a"),
        { y: 40, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, ease: "expo.out", stagger: 0.06 }
      );
    }
    return () => {
      tween?.kill();
      lenis?.start();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the menu if the viewport grows past the breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1021px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        id="nav"
        className={`nav${shrunk ? " is-shrunk" : ""}${hidden && !open ? " is-hidden" : ""}`}
      >
        <div className="nav-pill">
          <a href={homeHref} className="brand" aria-label="Blue Arc Networks home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/logos/Blue-arc-sm.png")} alt="" width={28} height={28} />
            <span className="brand-word">Blue Arc</span>
          </a>

          <nav className="nav-links" aria-label="Main" ref={linksRef}>
            <span className="nav-ind" ref={indRef} aria-hidden="true" />
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={sectionHref(link.id)}
                data-id={link.id}
                className={activeId === link.id ? "is-active" : undefined}
                aria-current={!onHome && link.id === "services" ? "true" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Magnetic strength={0.28} className="nav-cta">
            <a href="#contact" className="btn btn-primary btn-sm">
              <span className="btn-in">Get a quote</span>
            </a>
          </Magnetic>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        id="menu"
        className="menu"
        hidden={!open}
        ref={menuRef}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link, i) => (
            <a key={link.id} href={sectionHref(link.id)}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              {link.label}
            </a>
          ))}
          <div className="menu-cta">
            <a href="#contact" className="btn btn-primary glow">
              <span className="btn-in">Get a quote</span>
            </a>
            <a href="tel:+15302089290" className="btn btn-ghost">
              <span className="btn-in">Call (530) 208-9290</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
