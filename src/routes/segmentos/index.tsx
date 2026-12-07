import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { SEGMENTS } from "@/site/segments";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/segmentos/")({
  head: () =>
    pageHead({
      title: "SST por segmento: indústria, agro, comércio, construção e transportes | Venge",
      description: "Segurança e saúde ocupacional para indústria, agronegócio, comércio e serviços, construção civil e transportes no Oeste Paulista.",
      path: "/segmentos",
      jsonLd: breadcrumb([["Início", "/"], ["Segmentos", "/segmentos"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Segmentos"]]} h1="SST para o seu segmento" lead="Cada atividade tem riscos, normas e rotinas próprias. Veja como a Venge atende o seu ramo." />
      <section className="pg">
        <div className="wrap grid g3">
          {SEGMENTS.map((s, i) => (
            <Link key={s.slug} to="/segmentos/$slug" params={{ slug: s.slug }} className="card">
              <div className="ic">{i + 1}</div>
              <h3>{s.name}</h3>
              <p>{s.pain}</p>
              <span className="more">Ver atendimento →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
