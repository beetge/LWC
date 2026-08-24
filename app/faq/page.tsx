import { PublicChrome } from "@/components/public/PublicChrome";
import { faqs } from "@/lib/content";

export default function FaqPage() {
  return (
    <PublicChrome>
      <section className="hero">
        <div className="container page-copy">
          <h1>Frequently asked questions.</h1>
          <p>
            Straight answers about education, terminal access, broker verification,
            referrals, TradeHub wrappers, and trading risk.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {faqs.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </PublicChrome>
  );
}
