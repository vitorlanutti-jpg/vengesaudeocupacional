import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { POSTS } from "@/site/posts";
import { breadcrumb, pageHead } from "@/site/seo";

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      title: "Blog de Segurança do Trabalho | PGR, PCMSO, ASO e eSocial SST | Venge",
      description: "Artigos práticos sobre PGR, PCMSO, exames ocupacionais, NRs e eSocial SST, escritos pela equipe da Venge para empresas do Oeste Paulista.",
      path: "/blog",
      jsonLd: breadcrumb([["Início", "/"], ["Blog", "/blog"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Blog"]]}
        h1="Blog de segurança e saúde ocupacional"
        lead="Respostas diretas para quem está com exame vencendo, medo de multa ou abrindo empresa."
      />
      <section className="pg">
        <div className="wrap grid g3">
          {POSTS.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="card blogcard">
              <h3>{p.title}</h3>
              <p>{p.intro}</p>
              <div className="meta">{fmt(p.date)} · {p.minutes} min de leitura</div>
              <span className="more">Ler artigo →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
