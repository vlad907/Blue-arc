import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedText, Reveal } from "@/components/motion";
import ServiceStage from "@/components/ServiceStage";
import Contact from "@/components/Contact";
import Finale from "@/components/Finale";
import { assetPath } from "@/lib/asset-path";
import { SERVICES, SITE_URL, serviceHref } from "@/lib/services-data";

const TITLE = "IT, Network, Cabling & Camera Services in Chico, CA";
const DESCRIPTION =
  "Everything Blue Arc Networks installs, fixes and looks after for businesses in Chico and Butte County: managed IT support, business Wi-Fi, servers, security cameras, structured cabling and commercial AV. Free quotes. (530) 208-9290.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/" },
  openGraph: {
    title: `${TITLE} | Blue Arc Networks`,
    description: DESCRIPTION,
    url: "/services/",
    siteName: "Blue Arc Networks",
    images: [{ url: assetPath("/logos/Blue-arc.png"), alt: "Blue Arc Networks" }],
    locale: "en_US",
    type: "website",
  },
};

const pad = (n: number) => String(n).padStart(2, "0");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services/` },
      ],
    },
    {
      "@type": "ItemList",
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.short,
        url: `${SITE_URL}${serviceHref(s.slug)}`,
      })),
    },
  ],
};

/** /services/ — all six services on one page, each linking to its own. */
export default function ServicesIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="svc-hero svc-index" id="top" aria-label="Services">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Services</li>
            </ol>
          </nav>
          <AnimatedText as="h1" text="IT, network, cabling and camera services in Chico, CA" className="display svc-h1" />
          <Reveal as="p" className="lede">
            Professional IT, networking, cabling and surveillance for businesses,
            job sites and modern commercial spaces across Chico and Northern
            California. Pick a service to see what&apos;s included.
          </Reveal>
        </div>
      </section>

      <section className="features svc-list" id="services" aria-label="All services">
        <Reveal className="feat-track" stagger={0.06}>
          {SERVICES.map((s, i) => (
            <article className="feat-card glass spotlight play" key={s.slug}>
              <div className="feat-stage">
                <ServiceStage kind={s.fx} />
              </div>
              <div className="feat-body">
                <span className="feat-idx">{pad(i + 1)}</span>
                <h2>
                  <Link href={serviceHref(s.slug)}>{s.title}</Link>
                </h2>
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
        </Reveal>
      </section>

      <Contact index="01" />
      <Finale />
    </>
  );
}
