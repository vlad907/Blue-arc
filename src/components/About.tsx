"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/lenis";
import { AnimatedText, ScrubText, Reveal } from "@/components/motion";

const FACTS: { k: string; v: React.ReactNode; plain?: boolean }[] = [
  { k: "Based in", v: "Chico, California" },
  { k: "Owner", v: "Vlad Avdeev" },
  { k: "Service area", v: "Chico · Paradise · Oroville · Durham · Magalia · Butte County" },
  { k: "Response", v: "Same-day" },
  { k: "Quotes", v: "Free. Project-based estimates available" },
  { k: "Hours", v: "Mon–Fri, 9am–5pm PT" },
  {
    k: "Also from us",
    plain: true,
    v: (
      <>
        <a href="https://bluvu.video" target="_blank" rel="noreferrer noopener">
          Bluvu
        </a>{" "}
        — video wall software for NDI
      </>
    ),
  },
];

/** Concentric arcs radiating from the right edge — a signal / "blue arc" motif. */
function SignalArcs() {
  const radii = [90, 170, 250, 330, 410, 490, 570];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 1200"
      className="signal-arcs"
      fill="none"
    >
      <defs>
        <linearGradient id="arc-fade" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#00d4ff" />
          <stop offset="1" stopColor="#2f7bff" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {radii.map((r, i) => (
        <circle
          key={r}
          cx="600"
          cy="600"
          r={r}
          stroke="url(#arc-fade)"
          strokeWidth={i === 0 ? 2 : 1.25}
          className="signal-arc"
          style={
            {
              animationDelay: `${i * 0.32}s`,
              "--arc-max": `${0.55 - i * 0.065}`,
              "--arc-min": `${0.12 - i * 0.012}`,
            } as React.CSSProperties
          }
        />
      ))}
      <circle cx="600" cy="600" r="10" fill="#00d4ff" />
    </svg>
  );
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·#%<>";

/** About: the story in one paragraph that lights up as you read, then the facts as a spec sheet. */
export default function About() {
  const rootRef = useRef<HTMLElement | null>(null);

  // Spec rows scan in and their values decode.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".spec-row"));
    const timers: number[] = [];
    let alive = true;

    const scramble = (dd: HTMLElement) => {
      const text = dd.textContent ?? "";
      const t0 = performance.now();
      dd.setAttribute("aria-label", text);
      const tick = () => {
        if (!alive) return;
        const k = (performance.now() - t0) / 900;
        const shown = Math.floor(k * text.length);
        dd.textContent =
          k >= 1
            ? text
            : text.slice(0, shown) +
              [...text.slice(shown)]
                .map((ch) => (ch === " " ? " " : CHARS[(Math.random() * CHARS.length) | 0]))
                .join("");
        if (k < 1) requestAnimationFrame(tick);
      };
      tick();
    };

    const ctx = gsap.context(() => {
      gsap.set(rows, { autoAlpha: 0 });
      ScrollTrigger.batch(rows, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          batch.forEach((row, i) => {
            timers.push(
              window.setTimeout(() => {
                gsap.to(row, { autoAlpha: 1, duration: 0.3 });
                row.classList.add("scan");
                const dd = row.querySelector<HTMLElement>("dd[data-scramble]");
                if (dd) scramble(dd);
              }, i * 110)
            );
          }),
      });
    }, root);

    return () => {
      alive = false;
      timers.forEach((t) => window.clearTimeout(t));
      ctx.revert();
    };
  }, []);

  return (
    <section className="sec about" id="about" ref={rootRef}>
      <SignalArcs />
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="idx">04</span>Who we are
          </p>
          <AnimatedText as="h2" text="Locally owned. Hands-on." className="display h2" />
        </div>

        <ScrubText
          as="p"
          text="Blue Arc Networks is a locally owned IT and low-voltage company based in Chico, California, led by Vlad Avdeev. We provide hands-on IT support, network design, structured cabling, and surveillance camera installation for offices, retail, and job sites across Butte County and Northern California."
          className="about-lede"
        />

        <Reveal as="p" className="sub mt-8">
          Our focus is simple: reliable systems, clean installs, and clear
          communication. From a single workstation issue to a full network and
          camera deployment, we treat every project like it has to keep working
          long after we leave.
        </Reveal>

        <dl className="spec glass mt-14">
          {FACTS.map((f) => (
            <div className="spec-row" key={f.k}>
              <dt>{f.k}</dt>
              <dd data-scramble={f.plain ? undefined : ""}>{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
