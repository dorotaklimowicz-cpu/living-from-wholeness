import EmailOptions from "./EmailOptions";
import Link from "next/link";
import { nav, site } from "@/lib/site";

function FooterLinks() {
  return (
    <nav aria-label="Footer">
      {nav.map((item) => (
        <Link key={item.href} href={item.href}>{item.label}</Link>
      ))}
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer gutter">
      <div className="footer-identity">
        <p className="f-practice">{site.practice}</p>
        <p className="f-tagline">{site.tagline}</p>
      </div>
      <FooterLinks />
      <details className="footer-menu">
        <summary>Menu</summary>
        <FooterLinks />
      </details>
      <div className="footer-contact">
        <p className="footer-name">{site.name}</p>
        <p>{site.role}</p>
        <EmailOptions />
      </div>
    </footer>
  );
}
