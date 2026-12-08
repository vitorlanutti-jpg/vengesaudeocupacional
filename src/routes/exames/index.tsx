import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { EXAMS } from "@/site/exams";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/exames/")({
  head: () =>
    pageHead({
      title: "Exames ocupacionais em Presidente Prudente: ASO, audiometria, espirometria | Venge",
      description: "ASO, audiometria, espirometria, acuidade visual e exames laboratoriais: quando cada exame ocupacional é exigido e o que a empresa deve controlar.",
      path: "/exames",
      jsonLd: breadcrumb([["Início", "/"], ["Exames ocupacionais", "/exames"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Exames ocupacionais"]]} h1="Exames ocupacionais" lead="Cada exame tem uma finalidade e só entra quando o risco da função exige. Entenda quando cada um é pedido." />
      <section className="pg">
        <div className="wrap grid g3">
          {EXAMS.map((e, i) => (
            <Link key={e.slug} to="/exames/$slug" params={{ slug: e.slug }} className="card">
              <div className="ic">{i + 1}</div>
              <h3>{e.name}</h3>
              <p>{e.lead}</p>
              <span className="more">Saiba mais →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
