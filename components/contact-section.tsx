import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { businessEmail, businessLocations, officeTelephone, officeTelephoneLink, phoneLinks, phoneNumbers, whatsappLinks } from "@/lib/site-meta";

export function ContactSection() {
  const location = businessLocations[0];
  return <section id="contact" className="section anchor-section paper-work-contact"><div className="container center"><div className="eyebrow">Get In Touch</div><h2 className="title">Contact Paper Work</h2><p className="subtitle">Reach the team about typing, visa, government entity and other service enquiries.</p>
    <div className="contact-cards">
      {phoneNumbers.map((number, index) => <article className="contact-card" key={number}><span className="contact-icon"><Phone size={22} /></span><h3>Mobile {index + 1}</h3><p>Call or message our team.</p><a className="contact-link" href={phoneLinks[index]}>Call {number}</a><a className="contact-link" href={whatsappLinks[index]} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp {number}</a></article>)}
      <article className="contact-card"><span className="contact-icon"><MapPin size={22} /></span><h3>Office</h3><p>Musaffah M32/2 Plot No. 83<br />Al Hayal 2 St.<br />Abu Dhabi UAE</p><a className="contact-link" href={location.map} target="_blank" rel="noreferrer">Get Directions</a></article>
    </div>
    <div className="paper-work-contact-details"><a href={officeTelephoneLink}><Phone size={16} /> Office: {officeTelephone}</a><a href={`mailto:${businessEmail}`}><Mail size={16} /> {businessEmail}</a></div>
    <div className="paper-work-map-container"><iframe title="Google Maps location" src={"https://www.google.com/maps?q=24.35783,54.5159073&output=embed"} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
  </div></section>;
}
