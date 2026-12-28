import EmailOptions from "./EmailOptions";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer gutter">
      <div className="footer-contact">
        <p className="footer-name">{site.name}</p>
        <p>{site.role}</p>
        <EmailOptions />
      </div>
    </footer>
  );
}
