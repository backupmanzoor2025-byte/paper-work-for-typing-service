import type { Metadata } from "next";
import "./globals.css";
import { businessEmail, businessLocations, siteAlternateName, siteDescription, siteLogo, siteName, siteUrl } from "@/lib/site-meta";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: `${siteName} | Abu Dhabi`, template: `%s | ${siteAlternateName}` },
  description: siteDescription,
  applicationName: siteAlternateName,
  category: "business services",
  icons: { icon: siteLogo, shortcut: siteLogo, apple: siteLogo },
  alternates: { canonical: "/" },
  openGraph: { type: "website", ...(siteUrl ? { url: siteUrl, images: [{ url: new URL(siteLogo, siteUrl).toString(), alt: siteAlternateName }] } : {}), siteName, title: `${siteName} | Abu Dhabi`, description: siteDescription, locale: "en_AE" },
  twitter: { card: "summary_large_image", title: siteName, description: siteDescription, ...(siteUrl ? { images: [new URL(siteLogo, siteUrl).toString()] } : {}) },
  robots: { index: true, follow: true },
};

const location = businessLocations[0];
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  ...(siteUrl ? { "@id": `${siteUrl}/#business` } : {}),
  name: siteName,
  alternateName: siteAlternateName,
  ...(siteUrl ? { url: siteUrl, image: new URL(siteLogo, siteUrl).toString() } : {}),
  logo: siteLogo,
  description: siteDescription,
  telephone: ["+971509634797", "+971581261502", "+97128824299"],
  email: businessEmail,
  foundingDate: "2023",
  address: location.address,
  hasMap: location.map,
  areaServed: { "@type": "City", name: "Abu Dhabi" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AE"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />{children}</body></html>;
}
