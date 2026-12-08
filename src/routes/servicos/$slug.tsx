import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { SERVICES, getService, waLink, PHONE_DISPLAY } from "@/site/content";
import { EXAMS } from "@/site/exams";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/servicos/$slug")({
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData: s }) => {
    if (!s) return {};
    const path = `/servicos/${s.slug}`;
    return pageHead({
      title: s.metaTitle,
      description: s.metaDescription,
      path,
      jsonLd: [
        breadcrumb([["Início", "/"], ["Serviços", "/servicos"], [s.short, path]]),
        {
          "@type": "Service",
          name: s.h1,
          serviceType: s.short,
          provider: { "@id": "https://vengesaudeocupacional.lovable.app/#org" },
          areaServed: "Presidente Prudente e Oeste Paulista",
          description: s.metaDescription,
        },
        {
          "@type": "FAQPage",
          mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    });
  },
  component: ServicePage,
});

function List({ title, items, warn }: { title: string; items: string[]; warn?: boolean }) {
  return (
    <div className={"blk" + (warn ? " warn" : "")}>
      <h2>{title}</h2>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function ServicePage() {
  const s = Route.useLoaderData();
  const wa = waLink(`Olá! Quero saber mais sobre ${s.short} (página /servicos/${s.slug}).`);
  const agenda = waLink(`Olá! Quero agendar ou pedir orçamento de ${s.short} (página /servicos/${s.slug}).`);
  return (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Serviços", "/servicos"], [s.short]]} h1={s.h1} lead={s.lead}>
        <div className="cta" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Link className="btn btn-lim" to="/contato">
            Diagnóstico gratuito →
          </Link>
          <a className="btn btn-out" href={agenda} target="_blank" rel="noopener">
            Agendar pelo WhatsApp
          </a>
        </div>
      </PageHero>
      <section className="pg">
        <div className="wrap cols">
          <div>
            <div className="blk">
              <h2>O que é</h2>
              {s.what.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <List title="Quem precisa" items={s.who} />
            <List title="O que está incluído" items={s.includes} />
            <List title="O que você recebe" items={s.deliverables} />
            <List title="Prazos" items={s.deadlines} />
            <List title="Erros comuns que a fiscalização encontra" items={s.mistakes} warn />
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
            <h3>{s.cta}</h3>
            <p>O diagnóstico é gratuito e sem compromisso. Você conta o básico da empresa e a gente aponta o que está pendente.</p>
            <Link className="btn btn-lim" to="/contato">
              Diagnóstico gratuito →
            </Link>
            <a className="btn btn-out" href={wa} target="_blank" rel="noopener">
              WhatsApp {PHONE_DISPLAY}
            </a>
            {s.slug === "pcmso-e-exames-ocupacionais" && (
              <div className="links">
                <strong>Exames ocupacionais</strong>
                {EXAMS.map((e) => (
                  <Link key={e.slug} to="/exames/$slug" params={{ slug: e.slug }}>
                    {e.name}
                  </Link>
                ))}
              </div>
            )}
            <div className="links">
              <strong>Outros serviços</strong>
              {SERVICES.filter((o) => o.slug !== s.slug).map((o) => (
                <Link key={o.slug} to="/servicos/$slug" params={{ slug: o.slug }}>
                  {o.short}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
