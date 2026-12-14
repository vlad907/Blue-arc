"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/lenis";
import { Magnetic } from "@/components/motion";
import HeroNetwork from "@/components/HeroNetwork";

/** First word cycles via typewriter; the rest of the line stays fixed. */
const ROTATING_WORDS = ["Networks", "Computers", "Cameras", "Wi-Fi", "Servers", "POS"];

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/**
 * Hero: animated network scene (HeroNetwork canvas) behind the headline.
 * The headline's first word retypes itself; a small DEMO readout mirrors the
 * animation's state.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rotatingRef = useRef<HTMLSpanElement | null>(null);
  const [online, setOnline] = useState<[number, number]>([0, 11]);

  /* Entrance (after the intro) + scroll fade + typewriter */
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const rotating = rotatingRef.current;
    if (!section) return;
    if (prefersReducedMotion()) return;

    // --- Typewriter that cycles the first word once the intro finishes ---
    let cancelled = false;
    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    const TYPE = 78;
    const DEL = 42;
    const HOLD_FULL = 1900;
    const HOLD_EMPTY = 320;
    let idx = 0; // index of the word currently shown ("Networks")

    const typeWord = (word: string, done: () => void) => {
      let i = 0;
      const step = () => {
        if (cancelled || !rotating) return;
        i += 1;
        rotating.textContent = word.slice(0, i);
        if (i >= word.length) return done();
        schedule(step, TYPE);
      };
      step();
    };
    const deleteWord = (done: () => void) => {
      const step = () => {
        if (cancelled || !rotating) return;
        const t = rotating.textContent ?? "";
        if (t.length === 0) return schedule(done, HOLD_EMPTY);
        rotating.textContent = t.slice(0, -1);
        schedule(step, DEL);
      };
      step();
    };
    const loop = () => {
      if (cancelled) return;
      deleteWord(() => {
        idx = (idx + 1) % ROTATING_WORDS.length;
        typeWord(ROTATING_WORDS[idx], () => schedule(loop, HOLD_FULL));
      });
    };
    const startTypewriter = () => {
      if (!cancelled && rotating) schedule(loop, HOLD_FULL);
    };

    const ctx = gsap.context(() => {
      // Hidden until the intro hands over, so nothing flashes.
      gsap.set(".hline-in", { yPercent: 115, opacity: 0, filter: "blur(12px)" });
      gsap.set(".hero-fade", { autoAlpha: 0, y: 28 });
      gsap.set(".ticker", { autoAlpha: 0, y: 20 });

      const playIntro = () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" }, onComplete: startTypewriter })
          .to(".hline-in", { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 1.25, stagger: 0.1 }, 0.1)
          .to(".hero-fade", { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.08 }, 0.45)
          .to(".ticker", { autoAlpha: 1, y: 0, duration: 0.9 }, 1.2);
      };

      let played = false;
      const start = () => {
        if (played) return;
        played = true;
        playIntro();
      };
      if (document.documentElement.dataset.preloaded === "1") start();
      window.addEventListener("preloader:done", start, { once: true });
      const fallback = window.setTimeout(start, 2600);

      // Scrolling on: the scene fades and drifts back.
      if (stageRef.current) {
        gsap.to(stageRef.current, {
          opacity: 0.12,
          yPercent: 8,
          scale: 0.94,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.4 },
        });
      }

      return () => {
        window.removeEventListener("preloader:done", start);
        window.clearTimeout(fallback);
      };
    }, section);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      ctx.revert();
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="hero" aria-label="Introduction">
      <div className="hero-stage" ref={stageRef}>
        <HeroNetwork onOnline={(n, total) => setOnline([n, total])} />
      </div>
      <div className="hero-scrim" />

      <div className="wrap hero-inner">
        <p className="eyebrow hero-fade">
          <span className="idx">00</span>
          IT · Networks · Cabling · Cameras
        </p>

        <h1
          className="display hero-title"
          aria-label="Networks, computers, cameras and POS that just work."
        >
          <span className="hline" aria-hidden="true">
            <span className="hline-in">
              <span ref={rotatingRef} className="grad">
                Networks
              </span>
              <span className="hero-caret" />
            </span>
          </span>
          <span className="hline" aria-hidden="true">
            <span className="hline-in">that just work.</span>
          </span>
        </h1>

        <p className="lede hero-fade">
          <b>IT support, business Wi-Fi, cabling and surveillance in Chico, CA.</b>{" "}
          Reliable onsite service for businesses across Northern California — clean
          installations, fast troubleshooting, and infrastructure built to last.
        </p>

        <div className="hero-cta hero-fade">
          <Magnetic strength={0.28}>
            <a href="#contact" className="btn btn-primary glow">
              <span className="btn-in">
                Get a quote
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </Magnetic>
          <Magnetic strength={0.22}>
            <a href="#ourwork" className="btn btn-ghost">
              <span className="btn-in">See our work</span>
            </a>
          </Magnetic>
        </div>

        <ul className="chips hero-fade" aria-label="Why choose us">
          {["Locally owned", "Same-day response", "Free quotes"].map((t) => (
            <li key={t}>
              <Check />
              {t}
            </li>
          ))}
        </ul>

        <p className="byline hero-fade">
          Makers of{" "}
          <a href="https://bluvu.video" target="_blank" rel="noreferrer noopener">
            Bluvu
          </a>{" "}
          video wall software
        </p>
      </div>

      <div className="ticker" aria-label="Demo readout for the animation on this page">
        <span className="tick-tag">DEMO</span>
        <span>{online[0] >= online[1] ? "ALL LINKS UP" : "BRINGING UP LINKS"}</span>
        <span>
          {String(online[0]).padStart(2, "0")}/{online[1]} devices
        </span>
        <i className="live" aria-hidden="true" />
      </div>
    </section>
  );
}
