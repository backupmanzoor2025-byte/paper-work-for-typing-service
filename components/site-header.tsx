"use client";

import { Menu, MessageCircle, Phone, MapPin, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/data/site-data";
import { phoneNumbers, phoneLinks, whatsappLinks } from "@/lib/site-meta";
import { Brand } from "./brand";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navigation.map(([href]) => document.querySelector(href)).filter((section): section is Element => Boolean(section));
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-content">
          <div className="topbar-group">
            <span className="topbar-group"><MapPin size={15} className="gold" /> Musaffah, Abu Dhabi, UAE</span>
            <span>|</span>
            <span>Typing, Visa &amp; Business Support Services</span>
          </div>
          <div className="topbar-group">
            <a href={phoneLinks[0]}><Phone size={15} /> {phoneNumbers[0]}</a>
            <a href={phoneLinks[1]}><Phone size={15} /> {phoneNumbers[1]}</a>
            <a className="whatsapp" href={whatsappLinks[0]}><MessageCircle size={15} /> WhatsApp Us</a>
          </div>
        </div>
      </div>
      <nav className="nav">
        <div className="container">
          <a href="#home" aria-label="Paper Work home" onClick={() => setIsOpen(false)}><Brand /></a>
          <div className="nav-links">
            {navigation.map(([href, label]) => <a key={href} className={activeSection === href.slice(1) ? "active" : ""} href={href} onClick={() => setIsOpen(false)}>{label}</a>)}
          </div>
          <a className="consult" href="#contact">Get a Free Consultation</a>
          <button className="mobile-menu-button" type="button" aria-label={isOpen ? "Close menu" : "Open menu"} aria-controls="mobile-navigation" aria-expanded={isOpen} onClick={() => setIsOpen((value) => !value)}>
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
        <div id="mobile-navigation" className={`mobile-menu ${isOpen ? "open" : ""}`}>
          {navigation.map(([href, label]) => <a key={href} className={activeSection === href.slice(1) ? "active" : ""} href={href} onClick={() => setIsOpen(false)}>{label}</a>)}
          <a className="consult-mobile" href="#contact" onClick={() => setIsOpen(false)}>Get a Free Consultation</a>
        </div>
      </nav>
    </>
  );
}
