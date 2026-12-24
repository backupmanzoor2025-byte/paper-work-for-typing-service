import type { Metadata } from "next";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || undefined;
export const siteName = "PAPER WORK FOR TYPING SERVICE - L.L.C - S.P.C";
export const siteAlternateName = "Paper Work Typing Services";
export const siteLogo = "/Glossy%20PaperWork%20Typing%20Services%20Emblem.png";
export const siteDescription = "Typing, visa, government entity, business setup, translation, PRO, HR and supporting services in Abu Dhabi.";
export const businessEmail = "paperworks2026@gmail.com";
export const phoneNumbers = ["0509634797", "0581261502"] as const;
export const phoneLinks = ["tel:+971509634797", "tel:+971581261502"] as const;
export const whatsappLinks = ["https://wa.me/971509634797", "https://wa.me/971581261502"] as const;
export const officeTelephone = "028824299";
export const officeTelephoneLink = "tel:+97128824299";
export const businessPhone = "+971509634797";
export const businessPhoneDisplay = phoneNumbers[0];
export const whatsappUrl = whatsappLinks[0];

export const businessLocations = [
  {
    name: siteName,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Musaffah M32/2 Plot No. 83, Al Hayal 2 St.",
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
    map: "https://www.google.com/maps?q=24.357830047607422,54.515907287597656&z=17&hl=en",
  },
] as const;

export function pageMetadata({ title, description, path = "/", image = siteLogo }: { title: string; description: string; path?: string; image?: string }): Metadata {
  const url = siteUrl ? new URL(path, siteUrl).toString() : path;
  const imageUrl = siteUrl ? new URL(image, siteUrl).toString() : image;
  return {
    title,
    description,
    alternates: { canonical: url },
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    openGraph: { type: "website", url, title, description, siteName, locale: "en_AE", images: [{ url: imageUrl, alt: siteAlternateName }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: { index: true, follow: true },
  };
}
