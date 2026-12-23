import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industrial Automation Services",
  description:
    "PLC programming, HMI and SCADA, robotics integration, machine troubleshooting, commissioning and special purpose machine controls from L & N Tech.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
    ],
  };
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.metaTitle,
      url: `${site.url}/services/${s.slug}`,
    })),
  };

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol><li><Link href="/">Home</Link></li><li aria-current="page">Services</li></ol>
        </nav>
        <div className="page-head">
          <span className="mono eyebrow">Services</span>
          <h1>Industrial automation services</h1>
          <p className="lead">
            PLC programming, robots, breakdown support and commissioning for manufacturing plants. Pick the service that fits, or
            send us the machine and we will tell you what it needs.
          </p>
        </div>
      </div>
      <section className="wrap s" aria-label="All services">
        <div className="grid">
          {services.map((s) => (
            <article key={s.slug} className="card">
              <span className="mono">{s.label}</span>
              <h2 style={{ fontSize: "1.5rem" }}><Link href={`/services/${s.slug}`}>{s.title}</Link></h2>
              <p>{s.summary}</p>
              <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <Link className="more" href={`/services/${s.slug}`} aria-label={`Read more about ${s.label}`}>Read more →</Link>
            </article>
          ))}
        </div>
        <p style={{ marginTop: 28, color: "var(--muted)" }}>
          Need dashboards, data logging or a web tool around your machine? See our <Link href="/software-development" style={{ color: "var(--accent)" }}>software development</Link> work.
        </p>
      </section>
      <JsonLd data={breadcrumb} />
      <JsonLd data={list} />
    </>
  );
}
