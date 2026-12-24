import { CtaSection } from "@/components/cta-section";
import { FaqSection } from "@/components/faq-section";
import { HomeAboutIntro } from "@/components/home-about-intro";
import { Hero } from "@/components/hero";
import { PageFrame } from "@/components/page-frame";
import { ProcessSection } from "@/components/process-section";
import { ServiceMarquee } from "@/components/service-marquee";
import { TrustStrip } from "@/components/trust-strip";
import { WhyChooseSection } from "@/components/why-choose-section";
import { PaperWorkAdditionalServices, PaperWorkBusinessSetup, PaperWorkMajorServices } from "@/components/paper-work-sections";
import { ContactSection } from "@/components/contact-section";
import { paperWorkFaqs } from "@/data/paper-work-data";

export default function HomePage() {
  return (
    <PageFrame>
      <div id="home" className="anchor-section"><Hero
        home
        label="Typing, Visa & Business Support in Abu Dhabi"
        title={<>Your Documents.<br /><span className="hero-title-divider" aria-hidden="true" /><span className="gold hero-title-accent">Our Priority.</span></>}
        description="PAPER WORK FOR TYPING SERVICE supports visa, typing, government entity, business setup, translation and related service enquiries."
      /></div>
      <ServiceMarquee />
      <TrustStrip />
      <HomeAboutIntro />
      <section id="major-services" className="section soft anchor-section"><div className="container center"><div className="eyebrow">What We Do</div><h2 className="title">Our Major Services</h2><p className="subtitle">Five service divisions for visa, government entity, document, translation and PRO/HR enquiries.</p><PaperWorkMajorServices /></div></section>
      <PaperWorkBusinessSetup />
      <section id="services" className="section soft anchor-section"><div className="container center"><div className="eyebrow">More Ways We Can Help</div><h2 className="title">Services</h2><p className="subtitle">Explore additional service categories and contact the team to discuss your requirements.</p><PaperWorkAdditionalServices /></div></section>
      <ProcessSection />
      <WhyChooseSection />
      <FaqSection items={paperWorkFaqs} />
      <ContactSection />
      <CtaSection />
    </PageFrame>
  );
}
