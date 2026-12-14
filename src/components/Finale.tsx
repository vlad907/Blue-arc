"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/lenis";
import { Magnetic, Reveal } from "@/components/motion";

const WORDS = ["LET'S", "GET YOU", "CONNECTED."];
// Resting tilt of each screen (matches .scr-N in globals.css).
const TILT = [-3, 2, -1.5, 2.5];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Closing call to action: screens fly in from all over and spell the line. */
export default function Finale() {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>(".scr");
      tiles.forEach((tile, i) => {
        gsap.fromTo(
          tile,
          {
            x: rand(-520, 520),
            y: rand(-320, 320),
            z: rand(-900, -300),
            rotationX: rand(-70, 70),
            rotationY: rand(-80, 80),
            rotation: rand(-40, 40),
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            z: 0,
            rotationX: 0,
            rotationY: 0,
            rotation: TILT[i % TILT.length],
            opacity: 1,
            duration: 1.5,
            ease: "expo.out",
            delay: i * 0.1,
            scrollTrigger: { trigger: ".finale-wall", start: "top 80%", once: true },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="finale" ref={rootRef} aria-label="Get a quote">
      <div className="finale-glow" />
      <div className="wrap">
        <h2 className="finale-wall" aria-label="Let's get you connected.">
          {WORDS.map((w, i) => (
            <span key={w} className={`scr scr-${i}`} aria-hidden="true">
              {w}
            </span>
          ))}
        </h2>
        <Reveal as="p" className="sub">
          Tell us what you&apos;re working with and we&apos;ll come take a look. Quotes are free.
        </Reveal>
        <Magnetic strength={0.3}>
          <a href="#contact" className="btn btn-primary glow pulse">
            <span className="btn-in">
              Get a quote
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </Magnetic>
        <p className="note">
          Same-day response · <a href="tel:+15302089290">(530) 208-9290</a> ·{" "}
          <a href="mailto:info@bluearcnetworks.tech">info@bluearcnetworks.tech</a>
        </p>
      </div>
    </section>
  );
}
