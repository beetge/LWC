import Link from "next/link";
import { BrandMark } from "./BrandMark";

const temporaryFooterLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Training", href: "/training" },
  { label: "Results", href: "/results" },
  { label: "Challenges", href: "/challenges" },
  { label: "Deposit", href: "/deposit" },
  { label: "Copy Trading", href: "/copy-trading" },
  { label: "Services", href: "/services" },
  { label: "Terminal", href: "/terminal" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Risk Disclaimer", href: "/risk-disclaimer" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" }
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
