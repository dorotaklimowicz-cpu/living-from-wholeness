import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer gutter">
      <p className="f-practice">{site.practice}</p>
      <p className="f-tagline">{site.tagline}</p>
      <p className="f-overflow">Receiving and giving from the overflow.</p>
      <nav aria-label="Footer">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </nav>
      <p className="f-small">
        {site.name} · {site.role}
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </footer>
  );
}
