import { MessageCircle, Phone } from "lucide-react";
import { phoneLinks, phoneNumbers, whatsappLinks } from "@/lib/site-meta";

export function CtaSection() {
  return (
    <section className="cta" id="contact-cta">
      <div className="cta-backdrop" aria-hidden="true" />
      <div className="container-site cta-content">
        <div className="eyebrow">We Are Ready When You Are</div>
        <h2>Let’s Discuss Your Requirements</h2>
        <p>Contact Paper Work to discuss your request and the documents relevant to the service.</p>
        <div className="actions">
          <a className="btn green cta-whatsapp" href={whatsappLinks[0]} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp Us</a>
          <a className="btn cta-call" href={phoneLinks[0]}><Phone size={18} /> Call {phoneNumbers[0]}</a>
        </div>
      </div>
    </section>
  );
}
