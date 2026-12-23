import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industrial Software Development",
  description:
    "Production dashboards, PLC data logging, web apps and machine-to-system links built by engineers who understand the machine side of your plant.",
  alternates: { canonical: "/software-development" },
};

const items = [
  ["Production dashboards", "Live machine status, output counts, downtime reasons and OEE-style figures on any screen in the plant or the office."],
  ["Data logging and reports", "PLC values stored in a database, with shift, daily and monthly reports you can open in Excel."],
  ["Web apps and admin tools", "Maintenance requests, spare-part inventory, work orders and checklists built around how your team already works."],
  ["Machine-to-system links", "OPC UA and Modbus connections between your machines and your ERP, spreadsheets or cloud tools."],
];

const faqs = [
  { q: "Do you build software that is not connected to machines?", a: "Yes, but our focus is software for manufacturing and plant operations, where we understand the process behind the data." },
  { q: "Who owns the software?", a: "You do. We hand over the source code, setup notes and database structure when the project is complete." },
];

export default function SoftwarePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Software development", item: `${site.url}/software-development` },
    ],
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Industrial software development",
    description: "Production dashboards, PLC data logging, web apps and machine-to-system links.",
    url: `${site.url}/software-development`,
    areaServed: site.areaServed,
    provider: { "@id": `${site.url}/#business` },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol><li><Link href="/">Home</Link></li><li aria-current="page">Software development</li></ol>
        </nav>
        <div className="page-head">
          <span className="mono eyebrow">Software development</span>
          <h1>Software for the shop floor and the office</h1>
          <p className="lead">
            Because we already know the machine side, we can build the software that connects it to the people who use the data.
          </p>
        </div>
      </div>

      <section className="wrap s" style={{ paddingTop: 40 }}>
        <div className="grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
          {items.map(([h, p]) => (
            <article className="card" key={h}>
              <h2 style={{ fontSize: "1.5rem" }}>{h}</h2>
              <p>{p}</p>
            </article>
          ))}
        </div>
        <h2 className="h3-sec" style={{ marginTop: 48 }}>Common questions</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
        <div className="cta"><Link className="btn" href="/contact">Discuss a software project</Link></div>
      </section>
      <JsonLd data={breadcrumb} />
      <JsonLd data={service} />
      <JsonLd data={faqLd} />
    </>
  );
}
