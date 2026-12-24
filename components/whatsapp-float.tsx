"use client";

import { SiWhatsapp } from "react-icons/si";
import { X } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "@/lib/site-meta";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  return (
    <div className="float-wa-wrap">
      {open && <div className="float-wa-card"><div className="float-wa-card-head"><strong>Need help?</strong><span>Contact Paper Work</span></div><div className="float-wa-card-body"><p>Send your requirement to our team on WhatsApp.</p><a href={whatsappUrl}><SiWhatsapp aria-hidden="true" /> WhatsApp Us</a></div></div>}
      <button className="float-wa" type="button" aria-label={open ? "Close WhatsApp help" : "Open WhatsApp help"} onClick={() => setOpen((value) => !value)}>{open ? <X size={25} /> : <SiWhatsapp aria-hidden="true" />}</button>
    </div>
  );
}
