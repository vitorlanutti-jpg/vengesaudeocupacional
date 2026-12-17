import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { CITIES, CITY_SERVICES, getCity } from "@/site/cities";
import { PHONE_DISPLAY, SERVICES, SITE_URL, waLink } from "@/site/content";
import { SEGMENTS } from "@/site/segments";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/cidades/$slug")({
  loader: ({ params }) => {
    const c = getCity(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData: c }) => {
    if (!c) return {};
    const path = `/cidades/${c.slug}`;
    const faq = faqFor(c.name);
    return pageHead({
      title: `SST em ${c.name} | PGR, PCMSO, LTCAT, exames e treinamentos | Venge`,
      description: `Segurança e saúde ocupacional para empresas de ${c.name}: PGR, PCMSO, LTCAT, LTIP, exames ocupacionais, treinamentos de NR e eSocial SST com a Venge.`,
      path,
      jsonLd: [
        breadcrumb([["Início", "/"], ["Cidades atendidas", "/cidades"], [c.name, path]]),
        {
          "@type": "Service",
          name: `Segurança e saúde ocupacional em ${c.name}`,
          provider: { "@id": `${SITE_URL}/#org` },
          areaServed: { "@type": "City", name: c.name },
        },
        {
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    });
  },
  component: CityPage,
});

function faqFor(city: string) {
  return [
    { q: `A Venge atende empresas de ${city}?`, a: `Sim. Em ${city} a Venge entrega laudos, programas, exames ocupacionais, treinamentos e eSocial SST.` },
    { q: `Quais serviços de SST posso contratar para minha empresa em ${city}?`, a: "PGR, PCMSO e exames ocupacionais, LTCAT e LTIP, treinamentos de NR, eSocial SST e análise de FAP e RAT, em um só contrato ou separadamente." },
    { q: "Como peço um orçamento?", a: `Pelo WhatsApp ${PHONE_DISPLAY} ou pelo formulário de diagnóstico gratuito. Você conta o básico da empresa (ramo, número de funcionários e o que já tem) e a Venge indica o que falta.` },
  ];
}

function CityPage() {
  const c = Route.useLoaderData();
  const faq = faqFor(c.name);
  const wa = waLink(`Olá! Sou de ${c.name} e quero saber mais sobre os serviços de SST (página /cidades/${c.slug}).`);
  return (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Cidades atendidas", "/cidades"], [c.name]]}
        h1={`Segurança e saúde ocupacional em ${c.name}`}
        lead={`A Venge atende empresas de ${c.name} com laudos, programas, exames ocupacionais e treinamentos, e deixa a empresa em dia com a NR-1, a NR-7 e o eSocial SST.`}
      >
        <div className="cta" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Link className="btn btn-lim" to="/contato">
            Diagnóstico gratuito →
          </Link>
          <a className="btn btn-out" href={wa} target="_blank" rel="noopener">
            Falar no WhatsApp
          </a>
        </div>
      </PageHero>
      <section className="pg">
        <div className="wrap cols">
          <div>
            <div className="blk">
              <h2>O que a Venge faz para empresas de {c.name}</h2>
              <ul>
                {CITY_SERVICES.map((s) => (
                  <li key={s.short}>
                    <strong>{s.short}:</strong> {s.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="blk">
              <h2>Como é o atendimento em {c.name}</h2>
              <p>{c.angle}</p>
              <p>
                Segmentos que atendemos:{" "}
                {SEGMENTS.map((sg, i) => (
                  <span key={sg.slug}>
                    {i > 0 ? ", " : ""}
                    <Link to="/segmentos/$slug" params={{ slug: sg.slug }}>{sg.name}</Link>
                  </span>
                ))}
                .
              </p>
            </div>
            <div className="blk">
              <h2>Exame admissional em {c.name}</h2>
              <p>
                Vai contratar? Veja como funciona o <Link to="/exame-admissional/$slug" params={{ slug: c.slug }}>exame admissional em {c.name}</Link>: quando fazer, quem paga e o que registrar no eSocial.
              </p>
            </div>
            {c.slug === "presidente-prudente" && (
              <div className="blk">
                <h2>Guias para empresas de Presidente Prudente</h2>
                <ul>
                  <li><Link to="/tecnico-em-seguranca-do-trabalho-presidente-prudente">Técnico em segurança do trabalho: quando a empresa precisa</Link></li>
                  <li><Link to="/epi-presidente-prudente">EPI: o que a empresa precisa fornecer e comprovar</Link></li>
                  <li><Link to="/extintor-presidente-prudente">Extintor de incêndio: o que ter e manter em dia</Link></li>
                </ul>
              </div>
            )}
            <div className="blk">
              <h2>Quem precisa</h2>
              <p>
                Toda empresa com ao menos um empregado CLT em {c.name} precisa gerenciar riscos ocupacionais (PGR) e, em regra, ter o PCMSO e os ASO em dia. Os laudos e os treinamentos dependem da atividade: o diagnóstico gratuito aponta o que se aplica ao seu caso.
              </p>
            </div>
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
            <h3>Empresa em {c.name}?</h3>
            <p>O diagnóstico é gratuito e sem compromisso. Você conta o básico da empresa e a gente aponta o que está pendente.</p>
            <Link className="btn btn-lim" to="/contato">
              Diagnóstico gratuito →
            </Link>
            <a className="btn btn-out" href={wa} target="_blank" rel="noopener">
              WhatsApp {PHONE_DISPLAY}
            </a>
            <div className="links">
              <strong>Serviços</strong>
              {SERVICES.map((s) => (
                <Link key={s.slug} to="/servicos/$slug" params={{ slug: s.slug }}>
                  {s.short}
                </Link>
              ))}
            </div>
            <div className="links">
              <strong>Outras cidades</strong>
              {CITIES.filter((o) => o.slug !== c.slug).map((o) => (
                <Link key={o.slug} to="/cidades/$slug" params={{ slug: o.slug }}>
                  {o.name}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
