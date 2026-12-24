import { ArrowRight, BadgeCheck, BriefcaseBusiness, FileCheck2, FileText, Landmark, Plane, ShieldCheck } from "lucide-react";
import { additionalServiceDivisions, businessSetupServices, majorServiceDivisions } from "@/data/paper-work-data";

const icons = [ShieldCheck, Landmark, FileText, FileCheck2, BriefcaseBusiness];

function ItemGrid({ items }: { items: readonly string[] }) {
  return <div className="paper-work-item-grid">{items.map((item) => <div className="paper-work-item" key={item}><span aria-hidden="true"><BadgeCheck size={16} /></span>{item}</div>)}</div>;
}

export function PaperWorkMajorServices() {
  return <div className="paper-work-divisions">{majorServiceDivisions.map((division, index) => {
    const Icon = icons[index];
    return <article className="paper-work-division" key={division.title}>
      <div className="paper-work-division-heading"><span className="paper-work-division-icon"><Icon size={22} /></span><div><span className="eyebrow">Major Service {String(index + 1).padStart(2, "0")}</span><h3>{division.title}</h3></div></div>
      {division.title === "Abu Dhabi Government Entity Services" && <p className="paper-work-caption paper-work-entity-note">These names refer to service areas Paper Work can assist with and do not indicate government affiliation or endorsement.</p>}
      {division.items.length > 0 ? <ItemGrid items={division.items} /> : <p className="paper-work-caption">{"caption" in division ? division.caption : ""}</p>}
    </article>;
  })}</div>;
}

export function PaperWorkBusinessSetup() {
  return <section className="section paper-work-business-setup">
    <div className="container center"><div className="eyebrow">Business Setup</div><h2 className="title">Business Setup Services</h2><p className="subtitle">Discuss business setup options in the UAE and Saudi Arabia with the team.</p>
      <div className="cards paper-work-setup-cards">{businessSetupServices.map((service, index) => { const Icon = index === 1 ? Plane : BriefcaseBusiness; return <article className="card paper-work-setup-card" key={service}><span className="icon"><Icon size={22} /></span><h3>{service}</h3><p>Enquire about requirements and the next steps for your business setup request.</p><a className="link" href="#contact">Discuss this service <ArrowRight size={16} /></a></article>; })}</div>
    </div>
  </section>;
}

export function PaperWorkAdditionalServices() {
  return <div className="paper-work-divisions">{additionalServiceDivisions.map((division, index) => <article className="paper-work-division paper-work-additional-division" key={division.title}><div className="paper-work-division-heading"><span className="paper-work-division-icon"><FileText size={22} /></span><div><span className="eyebrow">Additional Service {String(index + 1).padStart(2, "0")}</span><h3>{division.title}</h3></div></div><ItemGrid items={division.items} /></article>)}</div>;
}
