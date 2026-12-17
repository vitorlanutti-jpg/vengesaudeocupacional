import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { LOCAL_CITIES } from "@/site/local";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/exame-admissional/")({
  head: () =>
    pageHead({
      title: "Exame admissional em Presidente Prudente e região | Venge",
      description: "Exame admissional para empresas de Presidente Prudente e do Oeste Paulista: escolha a cidade e veja como funciona, quem paga e o que registrar.",
      path: "/exame-admissional",
      jsonLd: breadcrumb([["Início", "/"], ["Exame admissional", "/exame-admissional"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Exame admissional"]]}
        h1="Exame admissional em Presidente Prudente e região"
        lead="Escolha a cidade da sua empresa. Em todas, o exame sai antes do primeiro dia de trabalho e o ASO fica registrado no eSocial."
      />
      <section className="pg">
        <div className="wrap grid g3">
          {LOCAL_CITIES.filter((c) => !c.near).map((c) => (
            <Link key={c.slug} to="/exame-admissional/$slug" params={{ slug: c.slug }} className="card">
              <h3>{c.name}</h3>
              <span className="more">Ver como funciona →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
