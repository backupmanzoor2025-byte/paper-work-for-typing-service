import { MessageCircle, Phone } from "lucide-react";
import { businessPhone, whatsappUrl } from "@/lib/site-meta";

export function MobileStickyBar() {
  return (
    <div className="mobile-sticky-bar">
      <a href={"tel:" + businessPhone}><Phone size={16} /> Call Now</a>
      <a href={whatsappUrl}><MessageCircle size={16} /> WhatsApp Us</a>
    </div>
  );
}
