import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { PHONE_DISPLAY, SITE_URL, waLink } from "@/site/content";
import { SEGMENTS, getSegment } from "@/site/segments";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/segmentos/$slug")({
  loader: ({ params }) => {
    const s = getSegment(params.slug);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData: s }) => {
    if (!s) return {};
    const path = `/segmentos/${s.slug}`;
    return pageHead({
      title: `SST para ${s.name.toLowerCase()} em Presidente Prudente | Venge`,
      description: s.lead,
      path,
      jsonLd: [
        breadcrumb([["Início", "/"], ["Segmentos", "/segmentos"], [s.name, path]]),
        { "@type": "Service", name: s.h1, provider: { "@id": `${SITE_URL}/#org` }, areaServed: "Presidente Prudente e Oeste Paulista" },
        { "@type": "FAQPage", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ],
    });
  },
  component: SegmentPage,
});

function SegmentPage() {
  const s = Route.useLoaderData();
  const wa = waLink(`Olá! Tenho uma empresa de ${s.name.toLowerCase()} e quero saber mais sobre SST (página /segmentos/${s.slug}).`);
  return (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Segmentos", "/segmentos"], [s.name]]} h1={s.h1} lead={s.lead}>
        <div className="cta" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Link className="btn btn-lim" to="/contato">Diagnóstico gratuito →</Link>
          <a className="btn btn-out" href={wa} target="_blank" rel="noopener">Falar no WhatsApp</a>
        </div>
      </PageHero>
      <section className="pg">
        <div className="wrap cols">
          <div>
            <div className="blk">
              <h2>A dor do segmento</h2>
              <p>{s.pain}</p>
            </div>
            <div className="blk">
              <h2>O que a Venge entrega</h2>
              <ul>
                {s.services.map(([t, d]) => (
                  <li key={t}><strong>{t}:</strong> {d}</li>
                ))}
              </ul>
            </div>
            <div className="blk warn">
              <h2>Erros comuns neste segmento</h2>
              <ul>
                {s.mistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            <div className="blk">
              <h2>Perguntas frequentes</h2>
              {s.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="side">
            <h3>Empresa de {s.name.toLowerCase()}?</h3>
            <p>O diagnóstico é gratuito e sem compromisso.</p>
            <Link className="btn btn-lim" to="/contato">Diagnóstico gratuito →</Link>
            <a className="btn btn-out" href={wa} target="_blank" rel="noopener">WhatsApp {PHONE_DISPLAY}</a>
            <div className="links">
              <strong>Outros segmentos</strong>
              {SEGMENTS.filter((o) => o.slug !== s.slug).map((o) => (
                <Link key={o.slug} to="/segmentos/$slug" params={{ slug: o.slug }}>{o.name}</Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
