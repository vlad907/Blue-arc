"use client";
import React, { useState } from "react";
import { assetPath } from "@/lib/asset-path";
import { AnimatedText, Reveal, Magnetic } from "@/components/motion";

import { SERVICES, SERVICE_FORM_OPTION, type ServiceKey } from "@/lib/services-data";

type Props = {
  title?: string;
  subtitle?: string;
  /** section number shown in the eyebrow */
  index?: string;
  /** preselects this service in the form (used on the service pages) */
  service?: ServiceKey;
};

const GENERAL = "General Inquiry";
const SERVICE_OPTIONS = [GENERAL, ...SERVICES.map((s) => SERVICE_FORM_OPTION[s.fx])];

const Contact: React.FC<Props> = ({
  title = "Tell us about the job.",
  subtitle = "Need help with IT support, Wi-Fi, surveillance cameras, structured cabling, or technical installations? Tell us about your project.",
  index = "06",
  service,
}) => {
  // "mail" = the form handed the message to the visitor's own email app.
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mail" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus("sending");
    setErrorMsg("");

    const form = new FormData(formEl);
    const payload = Object.fromEntries(form.entries());

    try {
      // Optional: if you add an API route later, this will work out of the box.
      const res = await fetch(assetPath("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to send. Please try again.");
      setStatus("sent");
      formEl.reset();
    } catch (err: unknown) {
      // Fallback: open mail client if API route isn't available
      try {
        const params = new URLSearchParams({
          subject: "Website Contact — Blue Arc Networks",
          body:
            `Name: ${payload.name || ""}\n` +
            `Email: ${payload.email || ""}\n` +
            `Phone: ${payload.phone || ""}\n` +
            `Company: ${payload.company || ""}\n` +
            `Service: ${payload.service || ""}\n\n` +
            `${payload.message || ""}`,
        });
        window.location.href = `mailto:info@bluearcnetworks.tech?${params.toString()}`;
        setStatus("mail");
      } catch (innerErr: unknown) {
        setStatus("error");
        const msg =
          innerErr instanceof Error
            ? innerErr.message
            : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.";
        setErrorMsg(msg);
      }
    }
  }

  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">
            <span className="idx">{index}</span>Contact
          </p>
          <AnimatedText as="h2" text={title} className="display h2" />
          <Reveal as="p" className="sub">
            {subtitle}
          </Reveal>
        </div>

        <div className="contact-grid">
          {/* Details */}
          <Reveal className="glass panel">
            <ul className="facts">
              <li>
                <span>Phone</span>
                <a href="tel:+15302089290">(530) 208-9290</a>
              </li>
              <li>
                <span>Email</span>
                <a href="mailto:info@bluearcnetworks.tech">info@bluearcnetworks.tech</a>
              </li>
              <li>
                <span>Hours</span>
                Mon–Fri, 9am–5pm PT
              </li>
              <li>
                <span>Based in</span>
                Chico, CA · serving Butte County & Northern California
              </li>
              <li>
                <span>Pricing</span>
                Transparent service pricing. Project-based estimates available; onsite service and travel quoted by scope and location.
              </li>
            </ul>

            <div className="mt-6 overflow-hidden rounded-2xl" style={{ boxShadow: "inset 0 0 0 1px var(--line2)" }}>
              <iframe
                title="Chico, CA Map"
                className="map-dark h-56 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12626.51196091642!2d-121.848!3d39.728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80913f3f3a5a9f7f%3A0x8a0d9a54f0b3a9e2!2sChico%2C%20CA!5e0!3m2!1sen!2sus!4v1710000000000"
              />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.08} className="glass panel">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required placeholder="Your full name" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" type="tel" placeholder="(530) 555-1234" autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" placeholder="Business / organization" autoComplete="organization" />
              </div>
              <div className="field sm:col-span-2">
                <label htmlFor="service">Service</label>
                <select id="service" name="service" defaultValue={service ? SERVICE_FORM_OPTION[service] : GENERAL}>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className="field sm:col-span-2">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required rows={5} placeholder="Briefly describe your issue or request…" />
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <Magnetic strength={0.28}>
                  <button type="submit" disabled={status === "sending"} className="btn btn-primary glow disabled:opacity-60">
                    <span className="btn-in">
                      {status === "sending" ? "Sending…" : "Send message"}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                </Magnetic>
                <p className="text-sm" role="status" aria-live="polite">
                  {status === "sent" && <span style={{ color: "var(--ok)" }}>Thanks! We’ll be in touch shortly.</span>}
                  {status === "mail" && (
                    <span style={{ color: "var(--muted)" }}>
                      Your email app should open with the message filled in — press send there.
                    </span>
                  )}
                  {status === "error" && (
                    <span style={{ color: "var(--bad)" }}>Error: {errorMsg || "Please try again."}</span>
                  )}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
