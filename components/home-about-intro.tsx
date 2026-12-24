import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeAboutIntro() {
  return (
    <section id="about" className="section home-about anchor-section">
      <div className="container home-about-grid">
        <div className="home-about-image-wrap">
          <div className="home-about-frame" />
          <div className="home-about-image" />
          <div className="home-about-badge"><strong>Since 2023</strong><span>Based in Abu Dhabi</span></div>
        </div>
        <div>
          <div className="eyebrow">About Paper Work</div>
          <h2 className="title">Your Documents. Our Priority.</h2>
          <p className="subtitle">Established in 2023, PAPER WORK FOR TYPING SERVICE - L.L.C - S.P.C provides typing, visa, government entity, business setup, legal translation, virtual PRO &amp; HR, tax, travel and supporting services.</p>
          <p className="subtitle">Based in Musaffah, Abu Dhabi, the team helps visitors discuss their requirements and the documents relevant to each service.</p>
          <a className="btn dark" href="#major-services">Explore Our Services <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
