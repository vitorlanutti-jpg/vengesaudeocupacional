import { CITIES } from "@/site/cities";
import { SITE_URL } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";
import { TOOL_SEO, type ToolSlug } from "./seo-content";

export function toolHead(slug: ToolSlug) {
  const t = TOOL_SEO[slug];
  const crumbs: Array<[string, string]> =
    slug === "index"
      ? [
          ["Início", "/"],
          [t.crumb, t.path],
        ]
      : [
          ["Início", "/"],
          ["Ferramentas gratuitas", "/ferramentas"],
          [t.crumb, t.path],
        ];
  const areaServed = CITIES.map((c) => ({ "@type": "City", name: c.name }));
  return pageHead({
    title: t.title,
    description: t.description,
    path: t.path,
    jsonLd: [
      breadcrumb(crumbs),
      slug === "index"
        ? {
            "@type": "CollectionPage",
            name: t.name,
            url: SITE_URL + t.path,
            inLanguage: "pt-BR",
            about: "Ferramentas gratuitas para gestores de pequenas e médias empresas",
            publisher: { "@id": `${SITE_URL}/#org` },
          }
        : {
            "@type": "WebApplication",
            name: t.name,
            url: SITE_URL + t.path,
            description: t.description,
            inLanguage: "pt-BR",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
            provider: { "@id": `${SITE_URL}/#org` },
            areaServed,
          },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  });
}
