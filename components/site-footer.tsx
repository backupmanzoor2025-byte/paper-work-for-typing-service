import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Brand } from "./brand";
import { WhatsAppFloat } from "./whatsapp-float";
import { businessEmail, businessLocations, officeTelephone, officeTelephoneLink, phoneLinks, phoneNumbers, whatsappLinks } from "@/lib/site-meta";
import { navigation } from "@/data/site-data";

export function SiteFooter() {
  const location = businessLocations[0];
  return <><footer className="footer"><div className="container"><div className="footer-grid">
    <div><Brand dark transparent /><h3 className="footer-tagline">PAPER WORK FOR TYPING SERVICE - L.L.C -&nbsp;S.P.C.</h3><p>Typing, visa, government entity, business setup, translation and supporting services.</p><p>Established 2023</p></div>
    <div><h4>MAJOR SERVICES</h4><a href="#major-services">Visa Services</a><a href="#major-services">Government Entity Services</a><a href="#major-services">Typing &amp; Document Clearing</a><a href="#major-services">Legal Translation</a><a href="#major-services">Virtual PRO &amp; HR</a></div>
    <div><h4>QUICK LINKS</h4>{navigation.map(([href, label]) => <a href={href} key={href}>{label}</a>)}</div>
    <div className="footer-contact"><h4>CONTACT</h4><div className="footer-addresses"><div className="footer-address"><strong>ABU DHABI</strong><p>Musaffah M32/2 Plot No. 83,<br />Al Hayal 2 St.,<br />Abu Dhabi UAE</p></div></div>
      <div className="footer-contact-links"><a href={phoneLinks[0]}><Phone size={15} /> {phoneNumbers[0]}</a><a href={phoneLinks[1]}><Phone size={15} /> {phoneNumbers[1]}</a><a href={officeTelephoneLink}><Phone size={15} /> Office: {officeTelephone}</a><a href={whatsappLinks[0]}><MessageCircle size={15} /> WhatsApp {phoneNumbers[0]}</a><a href={whatsappLinks[1]}><MessageCircle size={15} /> WhatsApp {phoneNumbers[1]}</a><a href={`mailto:${businessEmail}`}><Mail size={15} /> {businessEmail}</a></div>
      <a className="footer-map-link" href={location.map} target="_blank" rel="noreferrer"><MapPin size={14} /> View office location</a>
    </div>
  </div><div className="copyright"><span>© 2026 PAPER WORK FOR TYPING SERVICE - L.L.C - S.P.C. All rights reserved.</span><span>Established 2023</span></div></div></footer><WhatsAppFloat /></>;
}
