import EmailOptions from "./EmailOptions";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer gutter">
      <div className="footer-identity">
        <p className="f-practice">{site.practice}</p>
        <p className="f-tagline">{site.tagline}</p>
        <p className="f-overflow">Receiving and giving from the overflow.</p>
      </div>
      <nav aria-label="Footer">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </nav>
      <div className="footer-contact">
        <p className="footer-name">{site.name}</p>
        <p>{site.role}</p>
        <EmailOptions />
      </div>
    </footer>
  );
}
