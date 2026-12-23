import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="wrap s">
      <span className="mono eyebrow">Error 404</span>
      <h1>That page is not here</h1>
      <p style={{ color: "var(--muted)", margin: "16px 0 0", maxWidth: "50ch" }}>
        The link may be old or mistyped. Try our services or contact us directly.
      </p>
      <div className="cta">
        <Link className="btn" href="/services">View services</Link>
        <Link className="btn ghost" href="/contact">Contact us</Link>
      </div>
    </section>
  );
}
