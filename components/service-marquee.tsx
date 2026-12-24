import { tickerServices } from "@/data/paper-work-data";

export function ServiceMarquee() {
  const items = tickerServices;
  return (
    <div className="service-marquee" aria-label="Our services">
      <div className="service-marquee-track">
        {[...items, ...items].map((item, index) => (
          <span className="service-marquee-item" key={`${item}-${index}`}>
            {item}<i />
          </span>
        ))}
      </div>
    </div>
  );
}
