import Link from "next/link";
import {
  ArrowRight,
  Activity,
  BadgeDollarSign,
  CandlestickChart,
  Clock3,
  Globe2,
  Play,
  Radio,
  ShieldCheck,
  Target,
  Zap
} from "lucide-react";

const profileStats = [
  { label: "Markets", value: "NAS100, US30 & Gold", icon: Globe2 },
  { label: "Sessions", value: "London + New York", icon: Clock3 },
  { label: "Style", value: "Price action + news", icon: CandlestickChart },
  { label: "Specialty", value: "Risk-first mentorship", icon: Zap }
];

const methodCards = [
  {
    title: "Strategy 1",
    label: "Structure Placeholder",
    tradingType: "Scalping",
    level: "Beginner",
    icon: Target,
    body:
      "A placeholder strategy card for Dalton's structured trading education, built around clean entries and controlled risk."
  },
  {
    title: "Strategy 2",
    label: "Market Timing Placeholder",
    tradingType: "Day Trading",
    level: "Beginner to Advanced",
    icon: Activity,
    body:
      "A placeholder for session-based trade planning, focused on timing, patience, and reading the market before execution."
  },
  {
    title: "Strategy 3",
    label: "Confirmation Placeholder",
    tradingType: "Swing Trading",
    level: "Advanced",
    icon: ShieldCheck,
    body:
      "A placeholder strategy for higher-conviction setups where technical structure, fundamentals, and risk management align."
  },
  {
    title: "Strategy 4",
    label: "Community Placeholder",
    tradingType: "Scalping",
    level: "Beginner to Advanced",
    icon: Radio,
    body:
      "A placeholder for live community-led market preparation, designed for traders who want repetition and accountability."
  }
];

const freeStrategyUrl = "https://www.youtube.com/";

export function AboutLwc() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-inner">
          <p className="about-kicker">ABOUT DALTON</p>
          <h1>Dalton du Preez</h1>
          <p>
            Entrepreneur, trading coach, and founder of Limitless Wealth Creation.
            Dalton's work is built around disciplined markets, practical mentorship,
            and a community that helps traders grow with structure.
          </p>
        </div>
      </section>

      <section className="about-profile-section">
        <div className="container about-profile-grid about-profile-grid-single">
          <article className="about-profile-card about-single-profile-card founder-profile-card">
            <div className="about-card-media founder-media">
              <span className="about-role-badge">FOUNDER</span>
              <span className="about-years-badge">10K+</span>
              <div className="founder-silhouette" aria-label="Dalton profile image placeholder" />
            </div>
            <div className="about-card-title">
              <h2>Dalton</h2>
              <p>"Discipline first. Risk controlled. Freedom built through structure."</p>
            </div>
            <div className="about-stat-grid">
              {profileStats.map((item) => {
                const Icon = item.icon;
                return (
                <div className="about-stat" key={item.label}>
                  <div className="about-stat-icon">
                    <Icon size={15} aria-hidden />
                  </div>
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                </div>
                );
              })}
            </div>
            <div className="about-card-copy">
              <p>
                Dalton Andre du Preez is the founder and public leader behind
                Limitless Wealth Creation. His story is rooted in independence,
                pressure, and self-taught growth, moving from difficult early
                circumstances into building a trading education community.
              </p>
              <p>
                His trading education focuses on price action, technical structure,
                news awareness, volatility, and strict risk management. The message is
                practical: protect capital, wait for cleaner setups, and avoid the
                over-leveraging habits that damage new traders.
              </p>
              <p>
                Dalton's Discord is designed to give members a more direct place for
                market preparation, updates, live community context, and accountability.
                It supports the broader mission of helping traders develop consistency
                before chasing aggressive results.
              </p>
              <p>
                Beyond trading, Dalton's long-term vision is to teach practical wealth,
                entrepreneurship, marketing, business creation, and disciplined personal
                growth under one focused ecosystem.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="section about-method-band">
        <div className="container">
          <div className="about-section-heading about-strategy-heading">
            <h2>Our Strategies</h2>
            <p>
              Structured education and tools built to take members from first
              principles to disciplined execution.
            </p>
          </div>
          <div className="about-method-grid">
            {methodCards.map((card) => {
              const Icon = card.icon;
              return (
                <article className="about-method-card" key={card.title}>
                  <div className="about-method-card-top">
                    <div className="about-method-icon">
                      <Icon size={18} aria-hidden />
                    </div>
                    <span>{card.tradingType}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <strong>{card.label}</strong>
                  <p>{card.body}</p>
                  <span className="about-method-difficulty">{card.level}</span>
                </article>
              );
            })}
          </div>
          <Link className="about-wide-cta about-wide-link" href={freeStrategyUrl} target="_blank" rel="noreferrer">
            <div className="about-play">
              <Play size={30} fill="currentColor" aria-hidden />
            </div>
            <div>
              <div className="about-wide-title-row">
                <h3>Dalton's Free Strategy</h3>
                <div className="about-wide-tags">
                  <span>Free</span>
                  <span>Scalping</span>
                  <span>Beginner to Advanced</span>
                </div>
              </div>
              <p>
                Watch Dalton's free strategy breakdown and use it as an entry point
                into his disciplined approach to structure, session timing, and risk.
              </p>
            </div>
            <span className="btn btn-primary">
              Watch for Free <ArrowRight size={16} aria-hidden />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
