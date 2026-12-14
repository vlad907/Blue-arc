"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { AnimatedText } from "@/components/motion";
import ServiceStage from "@/components/ServiceStage";
import { SERVICES, serviceHref } from "@/lib/services-data";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services. On desktop the section pins and the cards travel sideways as you
 * scroll (class .horizontal, added here); otherwise they stack in a grid.
 * Each card's loop only runs while the card is on screen (.play), and each
 * card links to that service's own page.
 */
export default function Services() {
  const rootRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLElement | null>(null);
  const countRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!root || !pin || !track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".feat-card"));
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1021px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
      () => {
        root.classList.add("horizontal");
        const n = cards.length;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            pin: true,
            start: "top top",
            end: () => "+=" + dist(),
            scrub: 0.5,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            onUpdate(self) {
              if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
              if (countRef.current) {
                countRef.current.textContent = pad(Math.min(n, Math.floor(self.progress * n * 0.999) + 1));
              }
            },
          },
        });
        gsap.fromTo(
          cards,
          { y: 80, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: pin, start: "top 60%", once: true },
          }
        );
        return () => root.classList.remove("horizontal");
      }
    );

    mm.add("(max-width: 1020px), (max-height: 699px)", () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.set(cards, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(cards, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.95, ease: "expo.out", stagger: 0.08, overwrite: true }),
      });
    });

    // The little loops only run while their card is on screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("play", e.isIntersecting)),
      { threshold: 0.25 }
    );
    cards.forEach((c) => io.observe(c));

    return () => {
      io.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <section className="features" id="services" ref={rootRef}>
      <div className="feat-pin" ref={pinRef}>
        <div className="wrap feat-head">
          <div>
            <p className="eyebrow">
              <span className="idx">02</span>Services
            </p>
            <AnimatedText as="h2" text="What we install, fix and look after." className="display h2" />
          </div>
          <div className="feat-meta">
            <p className="sub">
              Professional IT, networking, cabling and surveillance for businesses,
              job sites and modern commercial spaces.
            </p>
            <span className="feat-count" aria-hidden="true">
              <b ref={countRef}>01</b> / {pad(SERVICES.length)}
            </span>
          </div>
        </div>

        <div className="feat-viewport">
          <div className="feat-track" ref={trackRef}>
            {SERVICES.map((s, i) => (
              <article className="feat-card glass spotlight" key={s.slug}>
                <div className="feat-stage">
                  <ServiceStage kind={s.fx} />
                </div>
                <div className="feat-body">
                  <span className="feat-idx">{pad(i + 1)}</span>
                  <h3>
                    <Link href={serviceHref(s.slug)}>{s.title}</Link>
                  </h3>
                  <p>{s.blurb}</p>
                  <ul className="ticks">
                    {s.ticks.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <Link href={serviceHref(s.slug)} className="link-arrow feat-more" aria-label={`More about ${s.short}`}>
                    Learn more
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="wrap">
          <div className="feat-progress">
            <i ref={barRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
