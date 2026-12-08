import { ADDRESS, BRAND, INSTAGRAM, PHONE_TEL, SITE_URL } from "./content";

type Head = {
  title: string;
  description: string;
  path: string;
  jsonLd?: unknown;
};

export const orgLd = {
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${SITE_URL}/#org`,
  name: BRAND,
  url: SITE_URL,
  telephone: PHONE_TEL,
  description:
    "Consultoria em segurança e saúde ocupacional (SST): PGR, PCMSO, LTCAT, treinamentos de NRs e eSocial SST.",
  areaServed: ["Presidente Prudente", "Oeste Paulista", "Brasil"],
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    addressCountry: ADDRESS.country,
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "07:00", closes: "12:00" },
  ],
  sameAs: [INSTAGRAM],
};

export function pageHead({ title, description, path, jsonLd }: Head) {
  const url = SITE_URL + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: BRAND },
      { name: "theme-color", content: "#123047" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": [orgLd, ...(jsonLd ? [jsonLd].flat() : [])] }),
      },
    ],
  };
}

export const breadcrumb = (items: Array<[string, string]>) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: SITE_URL + path,
  })),
});
