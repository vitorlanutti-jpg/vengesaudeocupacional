import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { PHONE_DISPLAY, SITE_URL, waLink } from "@/site/content";
import { EXAMS, getExam } from "@/site/exams";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/exames/$slug")({
  loader: ({ params }) => {
    const e = getExam(params.slug);
    if (!e) throw notFound();
    return e;
  },
  head: ({ loaderData: e }) => {
    if (!e) return {};
    const path = `/exames/${e.slug}`;
    return pageHead({
      title: `${e.name} ocupacional em Presidente Prudente | Venge`,
      description: e.lead,
      path,
      jsonLd: [
        breadcrumb([["Início", "/"], ["Exames ocupacionais", "/exames"], [e.name, path]]),
        { "@type": "Service", name: e.h1, provider: { "@id": `${SITE_URL}/#org` }, areaServed: "Presidente Prudente e Oeste Paulista" },
        { "@type": "FAQPage", mainEntity: e.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ],
    });
  },
  component: ExamPage,
});

function ExamPage() {
  const e = Route.useLoaderData();
  const wa = waLink(`Olá! Quero agendar ${e.name} para a minha empresa (página /exames/${e.slug}).`);
  return (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Exames ocupacionais", "/exames"], [e.name]]} h1={e.h1} lead={e.lead}>
        <div className="cta" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a className="btn btn-lim" href={wa} target="_blank" rel="noopener">Agendar pelo WhatsApp →</a>
          <Link className="btn btn-out" to="/contato">Diagnóstico gratuito</Link>
        </div>
      </PageHero>
      <section className="pg">
        <div className="wrap cols">
          <div>
            <div className="blk">
              <h2>O que é</h2>
              <p>{e.what}</p>
            </div>
            <div className="blk">
              <h2>Quando é exigido</h2>
              <ul>{e.when.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <div className="blk">
              <h2>O que a empresa deve fazer</h2>
              <ul>{e.company.map((i) => <li key={i}>{i}</li>)}</ul>
              <p>
                Quem define os exames de cada função é o PCMSO. Veja a página de{" "}
                <Link to="/servicos/$slug" params={{ slug: "pcmso-e-exames-ocupacionais" }} style={{ textDecoration: "underline" }}>PCMSO e exames ocupacionais</Link>.
              </p>
            </div>
            <div className="blk">
              <h2>Perguntas frequentes</h2>
              {e.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="side">
            <h3>Agendar {e.name}</h3>
            <p>Chame a equipe pelo WhatsApp com a quantidade de trabalhadores e a função.</p>
            <a className="btn btn-lim" href={wa} target="_blank" rel="noopener">WhatsApp {PHONE_DISPLAY}</a>
            <div className="links">
              <strong>Outros exames</strong>
              {EXAMS.filter((o) => o.slug !== e.slug).map((o) => (
                <Link key={o.slug} to="/exames/$slug" params={{ slug: o.slug }}>{o.name}</Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
