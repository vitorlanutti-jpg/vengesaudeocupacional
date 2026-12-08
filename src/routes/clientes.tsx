import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { Marquee } from "@/site/Marquee";
import { CLIENTES, GOOGLE_REVIEWS, waLink } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/clientes")({
  head: () =>
    pageHead({
      title: "Empresas atendidas pela Venge | Oeste Paulista",
      description:
        "Empresas do Oeste Paulista que a Venge atende em segurança e saúde ocupacional: indústria, agro, comércio e serviços. Nota 5,0 no Google.",
      path: "/clientes",
      jsonLd: breadcrumb([["Início", "/"], ["Empresas atendidas", "/clientes"]]),
    }),
  component: Page,
});

function Page() {
  return (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Empresas atendidas"]]}
        h1="Empresas que confiam na Venge"
        lead="Indústria, agronegócio, educação, comércio e serviços do Oeste Paulista, com PGR, PCMSO, laudos, exames, treinamentos e eSocial SST em dia."
      />
      <section className="marq" style={{ padding: "28px 0 8px" }}>
        <Marquee />
      </section>
      <section className="pg">
        <div className="wrap">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "center" }}>
            {CLIENTES.map((c) => (
              <span
                key={c.nome}
                style={{ background: c.bg, border: "1px solid var(--line)", borderRadius: 16, width: 190, height: 120, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
              >
                <img src={c.src} alt={c.nome} loading="lazy" style={{ maxWidth: 160, maxHeight: 96, objectFit: "contain" }} />
              </span>
            ))}
          </div>
          <p style={{ textAlign: "center", margin: "34px auto 0" }}>
            <a href={GOOGLE_REVIEWS.url} target="_blank" rel="noopener">
              <b>{GOOGLE_REVIEWS.rating} ★★★★★</b> · {GOOGLE_REVIEWS.count} avaliações no Google
            </a>
          </p>
          <p style={{ textAlign: "center", margin: "22px auto 0" }}>
            <a className="btn btn-lim" href={waLink("Olá! Vi as empresas atendidas e quero o diagnóstico gratuito da minha empresa. (Origem: /clientes)")} target="_blank" rel="noopener">
              Quero o diagnóstico da minha empresa →
            </a>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
