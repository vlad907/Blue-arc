"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/* ---------- visual b: cables go from a tangle to a dressed loom ---------- */
const CABLE_COUNT = 8;
const CABLE_COLORS = ["#00d4ff", "#2f7bff", "#7c5cff"];
const TANGLE: [number, number, number, number][] = [
  [150, 262, 250, 18],
  [90, 8, 284, 206],
  [222, 290, 118, 54],
  [128, 36, 300, 276],
  [262, 16, 96, 226],
  [78, 268, 242, 88],
  [204, 6, 158, 294],
  [112, 184, 292, 26],
];
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Path for cable i at k=0 (tangled) … k=1 (tidy). */
const cableD = (i: number, k: number) => {
  const y = 60 + i * 26;
  const loomY = 150 + (i - 3.5) * 7;
  const [ax, ay, bx, by] = TANGLE[i];
  const r = (n: number) => n.toFixed(1);
  return `M36 ${y} C ${r(lerp(ax, 132, k))} ${r(lerp(ay, loomY, k))}, ${r(lerp(bx, 228, k))} ${r(lerp(by, loomY, k))}, 324 ${y}`;
};

const TOWNS = [
  { name: "Durham", x: 186, y: 198, tx: 174, ty: 216, anchor: "end" as const },
  { name: "Paradise", x: 286, y: 128, tx: 296, ty: 132, anchor: "start" as const },
  { name: "Magalia", x: 304, y: 82, tx: 314, ty: 78, anchor: "start" as const },
  { name: "Oroville", x: 262, y: 252, tx: 272, ty: 258, anchor: "start" as const },
];

const ITEMS = [
  {
    title: ["We come", "to you."],
    text: "Onsite IT, networking, cabling and camera work across Chico, Butte County and Northern California — with same-day response.",
  },
  {
    title: ["Clean", "installs."],
    text: "Organized cable routing, clear labeling, and no shortcuts.",
  },
  {
    title: ["Built", "to last."],
    text: "We diagnose issues quickly, explain what we find without the jargon, and treat every project like it has to keep working long after we leave.",
  },
];

function VisArea() {
  return (
    <svg className="vis-area" viewBox="0 0 400 300" role="img" aria-label="Service area around Chico: Durham, Paradise, Magalia and Oroville">
      <defs>
        <linearGradient id="why-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00d4ff" stopOpacity="0" />
          <stop offset="1" stopColor="#00d4ff" stopOpacity=".42" />
        </linearGradient>
      </defs>
      {[40, 80, 120, 160].map((r, i) => (
        <circle key={r} className={`ring${i === 3 ? " hot" : ""}`} cx="200" cy="150" r={r} />
      ))}
      <path className="ring" d="M200 -10V310M40 150H360" strokeDasharray="2 6" />
      <g className="sweep">
        <path d="M200 150 L200 -10 A160 160 0 0 1 313.1 36.9 Z" fill="url(#why-sweep)" />
        <path d="M200 150 L313.1 36.9" stroke="#00d4ff" strokeWidth="1.5" />
      </g>
      {TOWNS.map((t) => (
        <path key={`r-${t.name}`} className="route" pathLength={1} d={`M200 150 Q ${(200 + t.x) / 2 + 14} ${(150 + t.y) / 2 - 14} ${t.x} ${t.y}`} />
      ))}
      {TOWNS.map((t) => (
        <g key={t.name} className="town">
          <circle cx={t.x} cy={t.y} r="4.5" />
          <text x={t.tx} y={t.ty} textAnchor={t.anchor}>
            {t.name}
          </text>
        </g>
      ))}
      <g className="home">
        <circle cx="200" cy="150" r="6" />
        <text x="200" y="134" textAnchor="middle">
          Chico
        </text>
      </g>
    </svg>
  );
}

function VisCables() {
  return (
    <svg className="vis-cables" viewBox="0 0 400 300" role="img" aria-label="Tangled cables straightening into an organized, labeled patch panel">
      <rect className="panel" x="14" y="40" width="24" height="220" rx="8" />
      <rect className="panel" x="318" y="40" width="64" height="220" rx="10" />
      {Array.from({ length: CABLE_COUNT }, (_, i) => (
        <path key={i} className="cable" d={cableD(i, 1)} stroke={CABLE_COLORS[i % 3]} />
      ))}
      {Array.from({ length: CABLE_COUNT }, (_, i) => {
        const y = 60 + i * 26;
        return (
          <g key={`p-${i}`}>
            <rect className="port" x="324" y={y - 7} width="16" height="14" rx="3" />
            <circle className="led" cx="350" cy={y} r="2.6" style={{ fill: "var(--ok)" }} />
            <text className="lab" x="359" y={y + 3.5}>
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function VisUptime() {
  return (
    <svg className="vis-up" viewBox="0 0 400 300" role="img" aria-label="A rack of equipment: one unit faults, is fixed, and everything returns to green">
      {Array.from({ length: 5 }, (_, i) => {
        const y = 34 + i * 34;
        return (
          <g key={i} className="unit-g">
            <rect className="unit" x="70" y={y} width="260" height="26" rx="6" />
            <circle className="led" cx="88" cy={y + 13} r="3.4" />
            <rect className="slot" x="104" y={y + 9} width="54" height="8" rx="2" />
            <rect className="slot" x="166" y={y + 9} width="34" height="8" rx="2" />
            <rect className="slot" x="208" y={y + 9} width="70" height="8" rx="2" />
            <text className="lab" x="318" y={y + 17} textAnchor="end">
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
      <path
        className="pulse-line"
        pathLength={1}
        d="M40 248 H128 l10 -24 l12 44 l10 -32 l8 12 H238 l10 -24 l12 44 l10 -32 l8 12 H360"
      />
      <text className="state state-ok" x="200" y="286" textAnchor="middle" fill="var(--ok)">
        ALL SYSTEMS UP
      </text>
      <text className="state state-bad" x="200" y="286" textAnchor="middle" fill="var(--bad)" opacity="0">
        FAULT · UNIT 03
      </text>
    </svg>
  );
}

const VISUALS = [VisArea, VisCables, VisUptime];

/**
 * Three statements. On desktop the section pins and scroll scrubs through
 * them, each with its own diagram; on phones (or reduced motion) they stack
 * and fade in with the diagrams in their finished state.
 */
export default function Why() {
  const rootRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    if (!root || !pin) return;
    const mm = gsap.matchMedia();
    const q = <T extends Element = HTMLElement>(sel: string, scope: Element = root) =>
      Array.from(scope.querySelectorAll<T>(sel));

    mm.add(
      "(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
      () => {
        const SEG = 1.8; // timeline length each statement gets
        const PIN = 3.2; // viewport-heights the section stays pinned
        root.classList.add("pinned");
        const items = q(".why-item");
        gsap.set(items.slice(1), { autoAlpha: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pin,
            pin: true,
            start: "top top",
            end: () => "+=" + window.innerHeight * PIN,
            scrub: 0.6,
            invalidateOnRefresh: true,
            // pinned triggers must refresh before the sections that follow
            refreshPriority: 2,
          },
        });

        items.forEach((it, i) => {
          const t0 = i * SEG;
          const copy = it.querySelector(".why-copy");
          const vis = it.querySelector(".why-vis");
          if (i > 0) {
            tl.to(it, { autoAlpha: 1, duration: 0.3 }, t0)
              .fromTo(copy, { y: 110 }, { y: 0, duration: 0.5, ease: "power3.out" }, t0)
              .fromTo(vis, { scale: 0.82 }, { scale: 1, duration: 0.5, ease: "power3.out" }, t0);
          }

          if (i === 0) {
            // radar sweeps round; each town lights up as the route reaches it
            const towns = q<SVGGElement>(".town", it);
            const routes = q<SVGPathElement>(".route", it);
            gsap.set(towns, { autoAlpha: 0 });
            gsap.set(routes, { strokeDashoffset: 1 });
            tl.fromTo(q(".sweep", it), { rotation: 0 }, { rotation: 360, svgOrigin: "200 150", duration: 1.15 }, 0.1);
            routes.forEach((r, k) => {
              tl.to(r, { strokeDashoffset: 0, duration: 0.28, ease: "power2.out" }, 0.2 + k * 0.2)
                .to(towns[k], { autoAlpha: 1, duration: 0.15 }, 0.4 + k * 0.2);
            });
          }

          if (i === 1) {
            // the tangle straightens, then each port tests green
            const cables = q<SVGPathElement>(".cable", it);
            const leds = q<SVGCircleElement>(".led", it);
            const labs = q<SVGTextElement>(".lab", it);
            const state = { k: 0 };
            const draw = () => cables.forEach((c, n) => c.setAttribute("d", cableD(n, state.k)));
            draw();
            gsap.set(cables, { stroke: "#56627a" });
            gsap.set(leds, { fill: "#ffb547" });
            gsap.set(labs, { autoAlpha: 0 });
            tl.to(state, { k: 1, duration: 0.75, ease: "power2.inOut", onUpdate: draw }, t0 + 0.35)
              .to(cables, { stroke: (n: number) => CABLE_COLORS[n % 3], duration: 0.4, stagger: 0.03 }, t0 + 0.55)
              .to(leds, { fill: "#34d399", duration: 0.1, stagger: 0.05 }, t0 + 1.0)
              .to(labs, { autoAlpha: 1, duration: 0.1, stagger: 0.05 }, t0 + 1.0);
          }

          if (i === 2) {
            // one unit faults, gets fixed, the pulse runs clean
            const unit = q<SVGGElement>(".unit-g", it)[2];
            const led = unit.querySelector(".led");
            const body = unit.querySelector(".unit");
            const line = q<SVGPathElement>(".pulse-line", it);
            const ok = q(".state-ok", it);
            const bad = q(".state-bad", it);
            gsap.set(line, { strokeDasharray: 1, strokeDashoffset: 1 });
            tl.to(led, { fill: "#ff5d6c", duration: 0.1 }, t0 + 0.4)
              .to(body, { fill: "rgba(255,93,108,.18)", stroke: "#ff5d6c", duration: 0.1 }, t0 + 0.4)
              .to(ok, { autoAlpha: 0, duration: 0.1 }, t0 + 0.4)
              .to(bad, { autoAlpha: 1, duration: 0.1 }, t0 + 0.4)
              .to(led, { fill: "#34d399", duration: 0.15 }, t0 + 0.9)
              .to(body, { fill: "rgba(16,22,34,.95)", stroke: "rgba(255,255,255,.14)", duration: 0.15 }, t0 + 0.9)
              .to(bad, { autoAlpha: 0, duration: 0.1 }, t0 + 0.9)
              .to(ok, { autoAlpha: 1, duration: 0.1 }, t0 + 0.9)
              .to(line, { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, t0 + 0.9);
          }

          if (i < items.length - 1) {
            tl.to(it, { autoAlpha: 0, y: -70, duration: 0.3 }, t0 + SEG - 0.3);
          }
        });
        tl.to({}, { duration: 0.3 });

        return () => {
          root.classList.remove("pinned");
          q<SVGPathElement>(".cable").forEach((c, n) => c.setAttribute("d", cableD(n, 1)));
        };
      }
    );

    // Small screens / reduced motion: the three blocks simply fade in, stacked.
    mm.add("(max-width: 899px), (max-height: 619px)", () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const items = q(".why-item");
      gsap.set(items, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.95, ease: "expo.out", stagger: 0.08, overwrite: true }),
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="why" id="why" ref={rootRef} aria-label="Why Blue Arc">
      <div className="why-pin" ref={pinRef}>
        <p className="eyebrow why-eyebrow">
          <span className="idx">01</span>Why Blue Arc
        </p>
        {ITEMS.map((item, i) => {
          const Vis = VISUALS[i];
          return (
            <article className="why-item" key={item.title.join(" ")}>
              <div className="why-vis">
                <Vis />
              </div>
              <div className="why-copy">
                <span className="why-n">
                  {String(i + 1).padStart(2, "0")} / {String(ITEMS.length).padStart(2, "0")}
                </span>
                <h2 className="display why-title">
                  {item.title.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="why-text">{item.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
