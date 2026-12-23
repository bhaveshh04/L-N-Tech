import type { Metadata } from "next";
import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and Quotes",
  description:
    "Contact L & N Tech for PLC programming, robot integration, machine breakdown support or software development. Send the machine details for a faster quote.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${site.url}/contact`,
    name: `Contact ${site.name}`,
    about: { "@id": `${site.url}/#business` },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${site.url}/contact` },
    ],
  };

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol><li><Link href="/">Home</Link></li><li aria-current="page">Contact</li></ol>
        </nav>
      </div>
      <section className="wrap s" style={{ paddingTop: 28 }}>
        <div className="contact">
          <div>
            <span className="mono eyebrow">Contact</span>
            <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 3.6rem)" }}>Tell us what the machine is doing</h1>
            <p style={{ color: "var(--muted)", margin: "14px 0 26px", maxWidth: "46ch" }}>
              Call, email or send photos of the panel. For a breakdown, call first.
            </p>
            <div className="info">
              <div className="row">
                <div><span className="mono">Phone</span><a className="v" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></div>
                <CopyButton text={site.phone} />
              </div>
              <div className="row">
                <div><span className="mono">Email</span><a className="v" href={`mailto:${site.email}`}>{site.email}</a></div>
                <CopyButton text={site.email} />
              </div>
              <div className="row">
                <div><span className="mono">Service area</span><span className="v">{site.city}, {site.areaServed}</span></div>
              </div>
            </div>
          </div>
          <div className="brief">
            <h2 style={{ fontSize: "1.7rem", marginBottom: 12 }}>For a faster quote, send us</h2>
            <ul>
              <li>Machine type and what you want automated or fixed</li>
              <li>PLC, robot or drive brand and model</li>
              <li>Any fault message or a photo of the screen</li>
              <li>Your deadline</li>
            </ul>
            <p style={{ color: "var(--muted)", fontSize: ".92rem" }}>
              We reply with questions first, then a scope and price, so you know what you are paying for.
            </p>
          </div>
        </div>
      </section>
      <JsonLd data={ld} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
