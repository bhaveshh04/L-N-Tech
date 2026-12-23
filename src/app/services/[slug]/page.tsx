import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.metaTitle} | ${site.name}`, description: s.metaDescription, url: `/services/${s.slug}`, type: "website" },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const url = `${site.url}/services/${s.slug}`;
  const others = services.filter((o) => o.slug !== s.slug);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.metaTitle,
    description: s.metaDescription,
    url,
    serviceType: s.label,
    areaServed: site.areaServed,
    provider: { "@id": `${site.url}/#business` },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 3, name: s.label, item: url },
    ],
  };

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li aria-current="page">{s.label}</li>
          </ol>
        </nav>
        <div className="page-head">
          <span className="mono eyebrow">{s.label}</span>
          <h1>{s.metaTitle}</h1>
          <p className="lead">{s.summary}</p>
        </div>
      </div>

      <section className="wrap s" style={{ paddingTop: 40 }}>
        <div className="two">
          <div>
            <div className="prose">
              {s.intro.map((p) => <p key={p}>{p}</p>)}
            </div>
            <h2 className="h3-sec" style={{ marginTop: 32 }}>What you get</h2>
            <ul className="checks">
              {s.deliver.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <h2 className="h3-sec" style={{ marginTop: 48 }}>Common questions</h2>
            <div className="faq">
              {s.faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="side" aria-label="Get a quote">
            <h2>Need this service?</h2>
            <p>Send us the machine type, the controller brand and what you want done. We reply with questions first, then a scope and price.</p>
            <Link className="btn" href="/contact">Request a quote</Link>
          </aside>
        </div>
      </section>

      <section className="wrap s" style={{ paddingTop: 0 }} aria-label="Other services">
        <h2 className="h3-sec">Other services</h2>
        <div className="chips">
          {others.map((o) => (
            <li key={o.slug} style={{ listStyle: "none" }}>
              <Link href={`/services/${o.slug}`} style={{ textDecoration: "none" }}>{o.label}</Link>
            </li>
          ))}
          <li style={{ listStyle: "none" }}><Link href="/software-development" style={{ textDecoration: "none" }}>Software development</Link></li>
        </div>
      </section>

      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
