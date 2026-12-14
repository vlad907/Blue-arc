"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { SERVICES, serviceHref } from "@/lib/services-data";
import { useSectionHref } from "@/lib/use-section-href";
import { assetPath } from "@/lib/asset-path";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/lenis";

/** Footer: link columns, then the wordmark that fills with blue as you reach the bottom. */
const Footer = () => {
  const markRef = useRef<HTMLDivElement | null>(null);
  const { homeHref, sectionHref } = useSectionHref();

  useLayoutEffect(() => {
    const mark = markRef.current;
    if (!mark || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        mark,
        { "--fill": "0%" },
        {
          "--fill": "100%",
          ease: "none",
          scrollTrigger: { trigger: mark, start: "top 96%", end: "bottom bottom", scrub: 0.3 },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" id="footer">
      <div className="wrap footer-cols">
        <div className="footer-brand">
          <a href={homeHref} className="brand" aria-label="Blue Arc Networks home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/logos/Blue-arc-sm.png")} alt="" width={28} height={28} loading="lazy" />
            <span className="brand-word">Blue Arc Networks</span>
          </a>
          <p>
            Locally owned IT, networking, cabling, and surveillance for businesses
            across Chico and Northern California.
          </p>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            {SERVICES.map((sv) => (
              <li key={sv.slug}>
                <Link href={serviceHref(sv.slug)}>{sv.short}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><a href={sectionHref("ourwork")}>Our work</a></li>
            <li><a href={sectionHref("about")}>About</a></li>
            <li><a href={sectionHref("contact")}>Contact</a></li>
            <li>
              <a href="https://bluvu.video" target="_blank" rel="noreferrer noopener">
                Bluvu video wall software
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/bluearcnetworks/" target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <address>
            Chico, California
            <br />
            Serving Butte County & Northern CA
            <br />
            <a href="tel:+15302089290">(530) 208-9290</a>
            <br />
            <a href="mailto:info@bluearcnetworks.tech">info@bluearcnetworks.tech</a>
            <br />
            Mon–Fri · 9am–5pm PT
          </address>
        </div>
      </div>

      <div className="display wordmark" aria-hidden="true" ref={markRef}>
        <div className="wm-outline">BLUE ARC</div>
        <div className="wm-fill">BLUE ARC</div>
      </div>

      <p className="wrap legal">
        © {new Date().getFullYear()} Blue Arc Networks · IT & network services in Chico, CA. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
