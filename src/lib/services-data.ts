/**
 * The six services, in one place. The home page gallery, the /services/[slug]
 * pages, the footer and the sitemap all read from here.
 *
 * Copy rule: describe the work plainly. No numbers, guarantees, certifications
 * or brand names that the business hasn't stated itself.
 */

export type ServiceKey = "it" | "wifi" | "srv" | "cam" | "cable" | "av";

export type ServiceInfo = {
  slug: string;
  /** which looping illustration to show (see ServiceStage.tsx) */
  fx: ServiceKey;
  /** card title on the home page */
  title: string;
  /** short name for menus and "other services" links */
  short: string;
  /** page headline */
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** one-paragraph summary on the home page card */
  blurb: string;
  /** three ticks on the home page card */
  ticks: string[];
  /** opening paragraphs on the service page */
  intro: string[];
  /** "What's included" on the service page */
  includes: { title: string; text: string }[];
  /** "When to call us" on the service page */
  calls: string[];
};

export const SERVICE_AREAS = ["Chico", "Paradise", "Oroville", "Durham", "Magalia", "Butte County"];

export const SERVICES: ServiceInfo[] = [
  {
    slug: "managed-it-support",
    fx: "it",
    title: "Managed IT & computer support",
    short: "Managed IT support",
    h1: "Managed IT support in Chico, CA",
    metaTitle: "Managed IT Support & Computer Repair in Chico, CA",
    metaDescription:
      "Onsite IT support for businesses in Chico and Butte County: workstation setup and repair, virus removal, software troubleshooting, printers and peripherals. Same-day response, free quotes. (530) 208-9290.",
    blurb:
      "Onsite support and troubleshooting for business workstations, desktops and peripherals — stable systems and less downtime.",
    ticks: ["Workstation setup, repair and maintenance", "Virus removal and security hardening", "Printers, scanners and peripherals"],
    intro: [
      "When a workstation is down, the whole office feels it. Blue Arc Networks provides onsite IT support and troubleshooting for business workstations, desktops and peripherals across Chico and Northern California.",
      "We come to you, find the problem, explain what we found without the jargon, and get your systems stable again.",
    ],
    includes: [
      {
        title: "Workstation setup, repair and maintenance",
        text: "New computers set up and ready to work, and existing ones repaired and kept in good shape.",
      },
      {
        title: "Virus removal and security hardening",
        text: "Malware cleaned off infected machines, then settings tightened so it is harder for it to come back.",
      },
      {
        title: "Software configuration and troubleshooting",
        text: "Business software installed, configured, and sorted out when it stops cooperating.",
      },
      {
        title: "Printers, scanners and peripherals",
        text: "Printers, scanners and other devices connected, shared, and working for the people who need them.",
      },
    ],
    calls: [
      "A computer that won't start, keeps crashing or runs painfully slow",
      "A new hire needs a workstation set up",
      "A printer nobody can print to",
      "A machine acting strange after a suspicious download",
    ],
  },
  {
    slug: "business-wifi-networking",
    fx: "wifi",
    title: "Network design & Wi-Fi",
    short: "Business Wi-Fi & networking",
    h1: "Business Wi-Fi & network installation in Chico, CA",
    metaTitle: "Business Wi-Fi & Network Installation in Chico, CA",
    metaDescription:
      "Network design and Wi-Fi installation for offices, retail and job sites in Chico and Butte County: Wi-Fi surveys, access points, routers, switches, firewalls, VLANs and VPN. Free quotes. (530) 208-9290.",
    blurb:
      "Networks and Wi-Fi for offices, retail and job sites, with properly placed access points and secure segmentation.",
    ticks: ["Wi-Fi surveys, design and AP deployment", "Routers, switches and firewalls", "VLANs, VPN and remote access"],
    intro: [
      "Blue Arc Networks designs and installs networks and Wi-Fi for offices, retail and job sites in Chico and across Northern California. Reliable connectivity comes from access points placed where they belong, on a network that is segmented and secured properly.",
      "Whether it is one dead zone or a whole new space, we survey it, design it and install it.",
    ],
    includes: [
      {
        title: "Wi-Fi surveys, design and access point deployment",
        text: "We check coverage where people actually work, then place and install access points to match.",
      },
      {
        title: "Router, switch and firewall configuration",
        text: "The core of the network set up and configured for how your business runs.",
      },
      {
        title: "Secure networks and VLAN segmentation",
        text: "Staff, guests, cameras and point-of-sale kept on their own segments.",
      },
      {
        title: "Remote access and VPN setup",
        text: "A secure way to reach the office network when you are somewhere else.",
      },
    ],
    calls: [
      "Wi-Fi that drops or crawls in parts of the building",
      "Moving into a new space, or remodeling the one you have",
      "Guests and staff sharing one network",
      "A job site that needs connectivity",
    ],
  },
  {
    slug: "server-infrastructure",
    fx: "srv",
    title: "Servers & infrastructure",
    short: "Servers & infrastructure",
    h1: "Server setup & support in Chico, CA",
    metaTitle: "Server Setup & Infrastructure Support in Chico, CA",
    metaDescription:
      "Onsite server setup, management and troubleshooting for businesses in Chico and Butte County: Windows Server, Linux, Active Directory, file shares, backup and monitoring. Free quotes. (530) 208-9290.",
    blurb:
      "Server setup, management and troubleshooting — Active Directory, file shares and backups on infrastructure that stays up.",
    ticks: ["Windows Server and Linux", "Active Directory and group policies", "Backup, recovery and monitoring"],
    intro: [
      "Blue Arc Networks provides onsite server setup, management and troubleshooting for businesses in Chico and Northern California — stable infrastructure with Active Directory, file shares and backups.",
      "From a first server to straightening out one that has grown messy over the years, we set it up so it is organized and easier to live with.",
    ],
    includes: [
      {
        title: "Windows Server and Linux server setup",
        text: "Servers installed and configured for the job they need to do.",
      },
      {
        title: "Active Directory, users and group policies",
        text: "Accounts, logins and permissions organized so people can get to what they need.",
      },
      {
        title: "File server and network share configuration",
        text: "Shared folders set up with sensible access, instead of files scattered across desktops.",
      },
      {
        title: "Backup, disaster recovery and monitoring",
        text: "Backups configured and monitored, with a plan for getting your data back.",
      },
    ],
    calls: [
      "Files scattered across individual computers",
      "A server that is slow, full or unreliable",
      "No backups, or backups nobody has checked",
      "New staff who need accounts and access",
    ],
  },
  {
    slug: "security-cameras",
    fx: "cam",
    title: "Surveillance systems",
    short: "Surveillance cameras",
    h1: "Security camera installation in Chico, CA",
    metaTitle: "Security Camera Installation in Chico, CA",
    metaDescription:
      "Business security camera installation in Chico and Butte County: IP and analog cameras, NVR/DVR recording, remote viewing, site surveys and camera placement. Free quotes. (530) 208-9290.",
    blurb:
      "IP and analog cameras with NVR/DVR recording and remote viewing — clean installs for business property and site monitoring.",
    ticks: ["Site survey and camera placement", "NVR/DVR setup and remote viewing", "Integration with existing security"],
    intro: [
      "Blue Arc Networks installs IP and analog surveillance cameras with NVR/DVR recording and remote viewing, for business property and site monitoring in Chico and across Northern California.",
      "We survey the site, place cameras where they cover what matters, and leave you with a clean installation.",
    ],
    includes: [
      {
        title: "IP and analog camera installation",
        text: "Cameras mounted, cabled and aimed, with the cable runs kept tidy.",
      },
      {
        title: "NVR/DVR setup and remote viewing",
        text: "Recording set up, plus a way to check your cameras when you are not there.",
      },
      {
        title: "Site survey and camera placement",
        text: "We walk the property and plan coverage before anything goes on a wall.",
      },
      {
        title: "Integration with existing security systems",
        text: "New cameras tied into what you already have, where that is possible.",
      },
    ],
    calls: [
      "Blind spots at entrances, registers or the parking lot",
      "An older system with cameras that no longer work",
      "You want to look in on the business while you are away",
      "A job site that needs monitoring",
    ],
  },
  {
    slug: "structured-cabling",
    fx: "cable",
    title: "Structured cabling",
    short: "Structured cabling",
    h1: "Structured cabling in Chico, CA",
    metaTitle: "Structured Cabling (Cat6 & Fiber) in Chico, CA",
    metaDescription:
      "Cat6 and fiber structured cabling for businesses in Chico and Butte County: cable runs, patch panels, rack installation, labeling, PoE and low-voltage drops. Clean installs, free quotes. (530) 208-9290.",
    blurb:
      "Cat6 and fiber for workstations, PoE devices and network gear, with clean termination, labeling and organized racks.",
    ticks: ["Cat6 and fiber cable runs", "Patch panels and rack installation", "PoE and low-voltage drops"],
    intro: [
      "Blue Arc Networks installs Cat6 and fiber cabling for workstations, PoE devices and network infrastructure in Chico and across Northern California — with clean termination, labeling and organized rack routing.",
      "Good cabling is invisible when it works. We run it cleanly, label it, and leave you with a rack you can actually follow.",
    ],
    includes: [
      {
        title: "Cat6 and fiber cable runs",
        text: "New runs to desks, access points, cameras and equipment rooms.",
      },
      {
        title: "Patch panels and rack installation",
        text: "Racks and patch panels installed so everything lands in one organized place.",
      },
      {
        title: "Cable organization and labeling",
        text: "Runs labeled and bundles dressed, so the next change is easy to make.",
      },
      {
        title: "PoE and low-voltage drops",
        text: "Drops for access points, cameras and other powered devices.",
      },
    ],
    calls: [
      "A new office, a remodel, or desks being added",
      "A rack or closet that has turned into a tangle",
      "Access points or cameras that need a cable run",
      "Unlabeled cables nobody can trace",
    ],
  },
  {
    slug: "commercial-av",
    fx: "av",
    title: "Audio / video & displays",
    short: "Commercial AV",
    h1: "Commercial AV & video wall installation in Chico, CA",
    metaTitle: "Commercial AV & Video Wall Installation in Chico, CA",
    metaDescription:
      "Commercial display and video wall installation in Chico and Butte County for conference rooms, lobbies and retail: meeting-room AV, HDMI and signal troubleshooting, control integrations. Free quotes. (530) 208-9290.",
    blurb:
      "Commercial displays and video walls for conference rooms, lobbies and retail. We also make Bluvu, our own video wall software.",
    ticks: ["Displays and video wall installation", "Meeting room and conference AV", "HDMI, streaming and signal troubleshooting"],
    intro: [
      "Blue Arc Networks installs commercial displays and video walls for conference rooms, lobbies and retail in Chico and across Northern California — clean installations and stable AV systems.",
      "We also make Bluvu, our own video wall software, so multi-screen walls are something we know from both sides.",
    ],
    includes: [
      {
        title: "Commercial display and video wall installation",
        text: "Single displays through to multi-screen walls, mounted and cabled cleanly.",
      },
      {
        title: "Meeting room and conference AV setup",
        text: "Rooms where the screen and audio work when the meeting starts.",
      },
      {
        title: "HDMI, streaming and signal troubleshooting",
        text: "Tracking down why a picture flickers, drops out or never shows up.",
      },
      {
        title: "Smart building and control integrations",
        text: "Displays and AV tied into the controls you use to run the room.",
      },
    ],
    calls: [
      "A conference room where the screen never just works",
      "A lobby or storefront that needs a display",
      "Several screens that should act as one wall",
      "A display with a flickering or missing signal",
    ],
  },
];

/** The matching choice in the contact form's "Service" menu. */
export const SERVICE_FORM_OPTION: Record<ServiceKey, string> = {
  it: "Managed IT & Computer Support",
  wifi: "Network Design & Wi-Fi Solutions",
  srv: "Server & Infrastructure Support",
  cam: "Surveillance Systems",
  cable: "Structured Cabling",
  av: "Audio / Video & Smart Systems",
};

export const SITE_URL = "https://bluearcnetworks.tech";

export const serviceHref = (slug: string) => `/services/${slug}/`;

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** Answers that are the same for every service. Only facts the site already states. */
export const SERVICE_FAQ: { q: string; a: string }[] = [
  {
    q: "What areas do you serve?",
    a: "We are based in Chico and work onsite across Butte County and Northern California, including Paradise, Oroville, Durham and Magalia.",
  },
  {
    q: "How quickly can you respond?",
    a: "We respond the same day. Our hours are Monday to Friday, 9am to 5pm Pacific.",
  },
  {
    q: "What does it cost?",
    a: "Quotes are free. Pricing is transparent, with project-based estimates available. Onsite service and travel are quoted based on scope and location.",
  },
  {
    q: "How do I get started?",
    a: "Call (530) 208-9290, email info@bluearcnetworks.tech, or send the form on this page. Tell us what is going on and we will take it from there.",
  },
];
