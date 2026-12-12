import { Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { PHONE_DISPLAY, SITE_URL, waLink } from "@/site/content";
import type { Faq } from "@/site/content";
import type { LocalBlock } from "@/site/local";
import { breadcrumb, pageHead } from "@/site/seo";

type Props = {
  path: string;
  title: string;
  description: string;
  crumbs: Array<[string, string?]>;
  h1: string;
  lead: string;
  blocks: LocalBlock[];
  faq: Faq[];
  wa: string;
  related: Array<{ to: string; label: string }>;
};

export function localHead(p: { path: string; title: string; description: string; crumbs: Array<[string, string]>; faq: Faq[]; city?: string }) {
  return pageHead({
    title: p.title,
    description: p.description,
    path: p.path,
    jsonLd: [
      breadcrumb(p.crumbs),
      {
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      ...(p.city
        ? [{ "@type": "Service", name: p.title, provider: { "@id": `${SITE_URL}/#org` }, areaServed: { "@type": "City", name: p.city } }]
        : []),
    ],
  });
}

export function LocalPage({ crumbs, h1, lead, blocks, faq, wa, related }: Props) {
  const href = waLink(wa);
  return (
    <SiteLayout>
      <PageHero crumbs={crumbs} h1={h1} lead={lead}>
        <div className="cta" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Link className="btn btn-lim" to="/contato">
            Pedir orçamento →
          </Link>
          <a className="btn btn-out" href={href} target="_blank" rel="noopener">
            Falar no WhatsApp
          </a>
        </div>
      </PageHero>
      <section className="pg">
        <div className="wrap cols">
          <div>
            {blocks.map((b) => (
              <div className="blk" key={b.h2}>
                <h2>{b.h2}</h2>
                {b.paras?.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {b.list && (
                  <ul>
                    {b.list.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <div className="blk">
              <h2>Perguntas frequentes</h2>
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="side">
            <h3>Fale com a Venge</h3>
            <p>Retorno em até 24 horas, sem compromisso.</p>
            <Link className="btn btn-lim" to="/contato">
              Pedir orçamento →
            </Link>
            <a className="btn btn-out" href={href} target="_blank" rel="noopener">
              WhatsApp {PHONE_DISPLAY}
            </a>
            {related.length > 0 && (
              <div className="links">
                <strong>Veja também</strong>
                {related.map((r) => (
                  <Link key={r.to} to={r.to}>
                    {r.label}
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
