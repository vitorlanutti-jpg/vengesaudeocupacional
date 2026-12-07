import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { SERVICES } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/servicos/")({
  head: () =>
    pageHead({
      title: "Serviços de SST em Presidente Prudente | PGR, PCMSO, LTCAT, NR e eSocial | Venge",
      description:
        "Todos os serviços de segurança e saúde ocupacional da Venge: PGR, PCMSO e exames, LTCAT e LTIP, treinamentos de NR, eSocial SST e análise de FAP e RAT.",
      path: "/servicos",
      jsonLd: breadcrumb([["Início", "/"], ["Serviços", "/servicos"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Serviços"]]}
        h1="Serviços de segurança e saúde ocupacional"
        lead="Tudo que a lei exige, resolvido num só lugar, para empresas de Presidente Prudente e de todo o Oeste Paulista."
      />
      <section className="pg">
        <div className="wrap grid g3">
          {SERVICES.map((s, i) => (
            <Link key={s.slug} to="/servicos/$slug" params={{ slug: s.slug }} className="card">
              <div className="ic">{i + 1}</div>
              <h3>{s.short}</h3>
              <p>{s.lead}</p>
              <span className="more">Saiba mais →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
