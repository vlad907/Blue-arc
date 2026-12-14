import React from "react";
import { assetPath } from "@/lib/asset-path";
import type { TrustedLogo } from "@/lib/trusted";
import { AnimatedText, Reveal } from "@/components/motion";

export type { TrustedLogo };

type Props = {
  logos?: TrustedLogo[];
  title?: string;
  subtitle?: string;
};

/**
 * Dark-on-transparent logos disappear on the dark tiles, so data/trusted.json
 * tags them with this className to render as white silhouettes. (Declared here
 * so Tailwind always generates the classes.)
 */
export const WHITE_SILHOUETTE = "brightness-0 invert";

function LogoTile({ item, hidden }: { item: TrustedLogo; hidden?: boolean }) {
  const inner = (
    <div className="logo-tile group" aria-hidden={hidden || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetPath(item.src)}
        alt={hidden ? "" : `${item.name} logo`}
        loading="lazy"
        className={
          (item.className ? item.className + " " : "") +
          "max-h-14 max-w-[150px] w-auto rounded-sm object-contain opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
        }
      />
    </div>
  );
  return item.href && !hidden ? (
    <a href={item.href} target="_blank" rel="noreferrer noopener">
      {inner}
    </a>
  ) : (
    inner
  );
}

function Row({ items, reverse }: { items: TrustedLogo[]; reverse?: boolean }) {
  return (
    <div className={`marquee${reverse ? " rev" : ""}`}>
      <div className="marquee-track">
        {items.map((item, i) => (
          <LogoTile key={`${item.id ?? item.name}-${i}`} item={item} />
        ))}
        {items.map((item, i) => (
          <LogoTile key={`dup-${item.id ?? item.name}-${i}`} item={item} hidden />
        ))}
      </div>
    </div>
  );
}

/** Trusted By: two rows of client logos drifting in opposite directions. */
export default function TrustedBy({
  logos: logosProp,
  title = "Businesses we've worked for.",
  subtitle = "Teams and businesses we've supported through direct service and field deployments.",
}: Props) {
  const logos: TrustedLogo[] =
    logosProp && logosProp.length > 0
      ? logosProp
      : [
          { name: "Pour House", src: "/logos/PourHouse.png" },
          { name: "Schuster Homes", src: "/logos/schuster-homes.png" },
          { name: "COMP", src: "/logos/complogo.avif" },
          { name: "Snider Services", src: "/logos/imgl-ss-footer.jpg" },
          { name: "NCR Voyix", src: "/logos/ncr_voyix.svg" },
        ];

  // Split into two rows, then repeat each row so one copy comfortably exceeds
  // the viewport width (a seamless, gapless loop).
  const mid = Math.ceil(logos.length / 2);
  const baseA = logos.length > 3 ? logos.slice(0, mid) : logos;
  const baseB = logos.length > 3 ? logos.slice(mid) : logos;
  const fill = (arr: TrustedLogo[]) => {
    if (arr.length === 0) return arr;
    const times = Math.max(1, Math.ceil(10 / arr.length));
    return Array.from({ length: times }).flatMap(() => arr);
  };

  return (
    <section className="sec" id="trustedby">
      <div className="wrap">
        <div className="sec-head center">
          <p className="eyebrow center">
            <span className="idx">05</span>Trusted by
          </p>
          <AnimatedText as="h2" text={title} className="display h2" />
          {subtitle && (
            <Reveal as="p" className="sub">
              {subtitle}
            </Reveal>
          )}
        </div>
      </div>

      <div className="grid gap-3.5">
        <Row items={fill(baseA)} />
        <Row items={fill(baseB)} reverse />
      </div>
    </section>
  );
}
