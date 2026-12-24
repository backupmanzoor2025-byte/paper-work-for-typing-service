import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileCheck2, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site-meta";

type HeroProps = {
  label: string;
  title: React.ReactNode;
  description: string;
  home?: boolean;
  image?: string;
};

export function Hero({ label, title, description, home = false, image }: HeroProps) {
  const backgroundImage = image ?? "/images/jalan-hero.webp";

  if (home) {
    return (
      <section className="hero hero-home hero-home-redesign">
        <div className="container-site hero-home-layout">
          <div className="hero-home-copy">
            <div className="hero-eyebrow hero-home-eyebrow">
              <span className="hero-eyebrow-mark" />
              <span>{label}</span>
            </div>
            <h1>{title}</h1>
            <p>{description}</p>
            <div className="actions hero-home-actions">
              <a className="btn gold hero-consult-cta" href="#contact"><span>Contact Our Team</span><ArrowUpRight size={18} /></a>
              <a className="btn hero-home-secondary" href={whatsappUrl}><MessageCircle size={18} /> WhatsApp Us</a>
            </div>
            <div className="hero-home-proof">
              <span className="hero-home-proof-label">Service categories</span>
              <div className="hero-home-proof-items">
                <span>Typing</span><i /><span>Visa</span><i /><span>Business setup</span><i /><span>Travel</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Paper Work typing and document services">
            <div className="hero-visual-blob hero-visual-blob-teal" />
            <div className="hero-visual-blob hero-visual-blob-navy" />
            <div className="hero-visual-image" style={{ backgroundImage: "url(\"" + backgroundImage + "\")" }} role="img" aria-label="Business services and documentation support in the UAE" />
            <div className="hero-float-card hero-float-card-checklist">
              <div className="hero-float-card-icon"><FileCheck2 size={19} /></div>
              <div><strong>Clear requirements</strong><span>Practical next steps</span></div>
              <CheckCircle2 className="hero-float-card-check" size={18} />
            </div>
            <div className="hero-float-card hero-float-card-service">
              <span className="hero-float-card-kicker">PAPER WORK SERVICES</span>
              <strong>Typing, visa and document support</strong>
              <span>Discuss the next steps with our team</span>
            </div>
            <div className="hero-visual-badge"><span>AE</span><strong>Abu Dhabi</strong><small>Since 2023</small></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero">
      <div className="hero-backdrop" style={{ backgroundImage: "url(\"" + backgroundImage + "\")" }} aria-hidden="true" />
      <div className="container-site">
        <div className="inner">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" />{label}</div>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="crumb"><Link href="/">Home</Link><span className="crumb-separator">/</span><span>{label}</span></div>
        </div>
      </div>
    </section>
  );
}
