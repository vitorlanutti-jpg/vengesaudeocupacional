import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { CITIES } from "@/site/cities";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/cidades/")({
  head: () =>
    pageHead({
      title: "Cidades atendidas | SST no Oeste Paulista | Venge",
      description:
        "A Venge atende empresas de Presidente Prudente, Pirapozinho, Regente Feijó, Martinópolis, Rancharia, Dracena, Adamantina e Osvaldo Cruz com laudos, programas, exames e treinamentos.",
      path: "/cidades",
      jsonLd: breadcrumb([["Início", "/"], ["Cidades atendidas", "/cidades"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Cidades atendidas"]]}
        h1="Cidades atendidas no Oeste Paulista"
        lead="Em todas elas a Venge entrega laudos, programas, exames ocupacionais e treinamentos."
      />
      <section className="pg">
        <div className="wrap grid g3">
          {CITIES.map((c, i) => (
            <Link key={c.slug} to="/cidades/$slug" params={{ slug: c.slug }} className="card">
              <div className="ic">{i + 1}</div>
              <h3>{c.name}</h3>
              <p>Laudos, programas, exames e treinamentos de SST para empresas de {c.name}.</p>
              <span className="more">Ver atendimento →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
