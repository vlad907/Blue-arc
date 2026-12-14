import React from "react";

/** What we install and support — everything here is named in the services below. */
const ROW_A = [
  "Cat6 cabling",
  "Fiber runs",
  "Patch panels",
  "PoE drops",
  "Wi-Fi surveys",
  "Access points",
  "Routers & switches",
  "Firewalls",
  "VLANs",
  "VPN & remote access",
];

const ROW_B = [
  "IP cameras",
  "NVR / DVR",
  "Windows Server",
  "Linux servers",
  "Active Directory",
  "Backups",
  "Workstations",
  "Printers & peripherals",
  "Video walls",
  "Conference room AV",
];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={`marquee${reverse ? " rev" : ""}`}>
      <div className="marquee-track">
        {items.map((t) => (
          <span key={t} className="badge">
            {t}
          </span>
        ))}
        {items.map((t) => (
          <span key={`${t}-dup`} className="badge" aria-hidden="true">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function MarqueeBand() {
  return (
    <section className="marquee-sec" aria-label="What we install and support">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </section>
  );
}
