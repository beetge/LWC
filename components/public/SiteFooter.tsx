import Link from "next/link";
import { BrandMark } from "./BrandMark";

const temporaryFooterLinks = [
  { label: "http://localhost:3000/", href: "/" },
  { label: "http://localhost:3000/about", href: "/about" },
  { label: "http://localhost:3000/training", href: "/training" },
  { label: "http://localhost:3000/results", href: "/results" },
  { label: "http://localhost:3000/challenges", href: "/challenges" },
  { label: "http://localhost:3000/deposit", href: "/deposit" },
  { label: "http://localhost:3000/copy-trading", href: "/copy-trading" },
  { label: "http://localhost:3000/services", href: "/services" },
  { label: "http://localhost:3000/terminal", href: "/terminal" },
  { label: "http://localhost:3000/testimonials", href: "/testimonials" },
  { label: "http://localhost:3000/contact", href: "/contact" },
  { label: "http://localhost:3000/faq", href: "/faq" },
  { label: "http://localhost:3000/privacy", href: "/privacy" },
  { label: "http://localhost:3000/terms", href: "/terms" },
  { label: "http://localhost:3000/risk-disclaimer", href: "/risk-disclaimer" },
  { label: "http://localhost:3000/cookie-policy", href: "/cookie-policy" },
  { label: "http://localhost:3000/login", href: "/login" },
  { label: "http://localhost:3000/register", href: "/register" }
];

export function RiskBand() {
  return (
    <div className="risk-band">
      <div className="container">
        Trading involves risk. LWC provides education, community, tools, and guidance. LWC does
        not provide financial advice and does not guarantee results.
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <BrandMark />
        <div className="footer-links">
          {temporaryFooterLinks.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
