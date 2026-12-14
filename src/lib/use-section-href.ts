"use client";

import { usePathname } from "next/navigation";
import { assetPath } from "@/lib/asset-path";

/** Sections that every page has, so a link to them never needs to leave the page. */
const ON_EVERY_PAGE = new Set(["contact"]);

/**
 * Links to home-page sections. On the home page they are plain in-page anchors
 * (#about); on any other page they point back at the home page (/#about).
 */
export function useSectionHref() {
  const pathname = usePathname() || "/";
  const onHome = pathname === "/";
  return {
    pathname,
    onHome,
    homeHref: onHome ? "#home" : assetPath("/"),
    sectionHref: (id: string) =>
      onHome || ON_EVERY_PAGE.has(id) ? `#${id}` : assetPath(`/#${id}`),
  };
}
