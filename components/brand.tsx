import Image from "next/image";
import { siteLogo } from "@/lib/site-meta";

export function Brand({ dark = false, transparent = false }: { dark?: boolean; transparent?: boolean }) {
  return (
    <span className={`brand ${dark ? "brand-dark" : ""}`}>
      <Image
        className="brand-logo"
        src={siteLogo}
        alt="Paper Work for Typing Services"
        width={1280}
        height={1280}
        sizes={dark ? "120px" : "92px"}
        style={{ backgroundColor: transparent ? "transparent" : "white" }}
        priority={!dark}
      />
    </span>
  );
}
