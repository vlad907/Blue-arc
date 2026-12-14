import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedText, Magnetic, Reveal } from "@/components/motion";
import ServiceStage from "@/components/ServiceStage";
import Contact from "@/components/Contact";
import Finale from "@/components/Finale";
import { assetPath } from "@/lib/asset-path";
import {
  SERVICES,
  SERVICE_AREAS,
  SERVICE_FAQ,
  SITE_URL,
  getService,
  serviceHref,
} from "@/lib/services-data";

type PageProps = { params: Promise<{ slug: string }> };

// One static page per service; anything else is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const url = serviceHref(s.slug);
  const image = assetPath("/logos/Blue-arc.png");
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${s.metaTitle} | Blue Arc Networks`,
      description: s.metaDescription,
      url,
      siteName: "Blue Arc Networks",
      images: [{ url: image, alt: "Blue Arc Networks" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.metaTitle} | Blue Arc Networks`,
      description: s.metaDescription,
      images: [image],
    },
  };
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const url = `${SITE_URL}${serviceHref(s.slug)}`;
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.short,
        serviceType: s.short,
        description: s.blurb,
        url,
        provider: { "@id": `${SITE_URL}#business` },
        areaServed: SERVICE_AREAS.map((name) => ({
          "@type": name.endsWith("County") ? "AdministrativeArea" : "City",
          name,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services/` },
          { "@type": "ListItem", position: 3, name: s.short, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="svc-hero" id="top" aria-label={s.short}>
        <div className="wrap svc-hero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/services/">Services</Link>
                </li>
                <li aria-current="page">{s.short}</li>
              </ol>
            </nav>
            <AnimatedText as="h1" text={s.h1} className="display svc-h1" />
            <Reveal className="svc-intro" stagger={0.08}>
              {s.intro.map((p) => (
                <p className="lede" key={p}>
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal className="hero-cta" delay={0.1}>
              <Magnetic strength={0.28}>
                <a href="#contact" className="btn btn-primary glow">
                  <span className="btn-in">
                    Get a free quote
                    <Arrow />
                  </span>
                </a>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a href="tel:+15302089290" className="btn btn-ghost">
                  <span className="btn-in">Call (530) 208-9290</span>
                </a>
              </Magnetic>
            </Reveal>
            <ul className="chips" aria-label="Why choose us">
              {["Locally owned", "Same-day response", "Free quotes"].map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="svc-stage glass play" delay={0.15}>
            <div className="feat-stage">
              <ServiceStage kind={s.fx} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec" id="included">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">
              <span className="idx">01</span>
              {s.short}
            </p>
            <AnimatedText as="h2" text="What's included." className="display h2" />
          </div>
          <Reveal as="ul" className="inc-grid" stagger={0.08}>
            {s.includes.map((item, i) => (
              <li className="inc glass spotlight" key={item.title}>
                <span className="mono">{pad(i + 1)}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec" id="when">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">
              <span className="idx">02</span>When to call us
            </p>
            <AnimatedText as="h2" text="Sound familiar?" className="display h2" />
          </div>
          <div className="when-grid">
            <Reveal as="ul" className="calls" stagger={0.06}>
              {s.calls.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </Reveal>
            <Reveal className="glass panel area" delay={0.08}>
              <p className="eyebrow">Service area</p>
              <p>
                We&apos;re based in Chico and work onsite across Butte County and
                Northern California.
              </p>
              <ul className="chips" aria-label="Areas we serve">
                {SERVICE_AREAS.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <p className="note">Mon–Fri, 9am–5pm PT · Same-day response · Free quotes</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">
              <span className="idx">03</span>Questions
            </p>
            <AnimatedText as="h2" text="Good to know." className="display h2" />
          </div>
          <Reveal className="faq" stagger={0.06}>
            {SERVICE_FAQ.map((f) => (
              <details className="glass" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec" id="more">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">
              <span className="idx">04</span>More services
            </p>
            <AnimatedText as="h2" text="Everything else we do." className="display h2" />
          </div>
          <Reveal as="ul" className="more-grid" stagger={0.06}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={serviceHref(o.slug)} className="more glass spotlight">
                  <b>{o.short}</b>
                  <span>{o.blurb}</span>
                  <span className="link-arrow">
                    Learn more
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <Contact index="05" service={s.fx} />
      <Finale />
    </>
  );
}
