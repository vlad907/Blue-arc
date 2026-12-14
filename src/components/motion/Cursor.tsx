"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/lenis";

/**
 * Custom cursor: a cyan ring that follows the pointer, grows over links and
 * turns into a labelled disc over [data-cursor="Label"] elements. Mouse only.
 * Styles live under `.cursor` in globals.css.
 */
export default function Cursor() {
  const curRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cur = curRef.current;
    const ring = ringRef.current;
    if (!cur || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");
    cur.style.display = "block";

    const qx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" });
    const qy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });

    const onMove = (e: PointerEvent) => {
      qx(e.clientX);
      qy(e.clientY);
      cur.classList.remove("is-hidden");
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const lab = target?.closest?.<HTMLElement>("[data-cursor]");
      const raw = lab?.dataset.cursor ?? "";
      const label = raw && raw !== "true" ? raw : "";
      ring.dataset.label = label;
      cur.classList.toggle("has-label", !!label);
      cur.classList.toggle(
        "is-link",
        !label &&
          !!target?.closest?.("a, button, [role=tab], [role=button], input, textarea, select, summary, [data-cursor]")
      );
    };
    const onLeave = () => cur.classList.add("is-hidden");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div ref={curRef} className="cursor is-hidden" style={{ display: "none" }} aria-hidden="true">
      <span ref={ringRef} />
    </div>
  );
}
