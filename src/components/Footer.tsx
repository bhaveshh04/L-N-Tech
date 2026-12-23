import Link from "next/link";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <p className="foot-name">{site.name}</p>
          <p className="foot-text">{site.tagline}.</p>
        </div>
        <nav aria-label="Services">
          <p className="mono foot-h">Services</p>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="mono foot-h">Company</p>
          <ul>
            <li><Link href="/software-development">Software development</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
      <div className="wrap foot-base">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
      </div>
    </footer>
  );
}
