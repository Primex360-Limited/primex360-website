import { Metadata } from "next";

interface StructuredDataProps {
  type?: "Organization" | "WebSite" | "WebPage";
  data?: Record<string, any>;
}

export function StructuredData({ type = "Organization", data }: StructuredDataProps) {
  const baseData = {
    "@context": "https://schema.org",
    "@type": type,
  };

  const defaultOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Primex360",
    url: "https://primex360.com",
    logo: "https://primex360.com/PRIMEX360.svg",
    description: "AI powered enterprise software solutions for modern businesses.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressRegion: "VI",
      addressCountry: "Nigeria",
      streetAddress: "16b Adeleke Adedoyin street",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "09160010269",
      contactType: "Customer Service",
      email: "info@primex360.com",
    },
    sameAs: [
      "https://twitter.com/primex360",
      "https://linkedin.com/company/primex360",
      "https://www.instagram.com/primex.3.6.0?igsh=bGdueHRhdXRiaTM5",
    ],
  };

  const defaultWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Primex360",
    url: "https://primex360.com",
    description: "AI powered enterprise software solutions for modern businesses.",
    publisher: {
      "@type": "Organization",
      name: "Primex360",
    },
  };

  let structuredData;
  if (data) {
    structuredData = { ...baseData, ...data };
  } else if (type === "Organization") {
    structuredData = defaultOrganization;
  } else if (type === "WebSite") {
    structuredData = defaultWebSite;
  } else {
    structuredData = baseData;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
