import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { ContadorForm } from "@/site/ContadorForm";
import { waLink } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

const BENEFITS = [
  ["Mais valor para sua carteira", "Ofereça SST como serviço adicional, sem montar equipe técnica."],
  ["Menos risco para o cliente", "Prazos de exames, treinamentos e eSocial SST sob controle."],
  ["Ponte com o eSocial", "A parte técnica de SST chega ao eSocial sem retrabalho para o seu escritório."],
];
const FLOW = [
  ["01", "Você indica", "Você mantém o relacionamento e apresenta a Venge ao cliente que precisa de SST."],
  ["02", "A Venge diagnostica", "Fazemos o diagnóstico gratuito e apontamos o que está pendente."],
  ["03", "Execução e eSocial", "Documentos, exames, treinamentos e eventos de SST entregues e acompanhados."],
];

export const Route = createFileRoute("/contadores")({
  head: () =>
    pageHead({
      title: "Parceria SST para escritórios de contabilidade | Venge Presidente Prudente",
      description:
        "Parceria técnica para contadores: a Venge entrega PGR, PCMSO, laudos, treinamentos e eSocial SST aos seus clientes, e você mantém o relacionamento.",
      path: "/contadores",
      jsonLd: breadcrumb([["Início", "/"], ["Contadores", "/contadores"]]),
    }),
  component: Page,
});

function Page() {
  const wa = waLink("Olá! Sou contador(a) e quero conhecer a parceria com a Venge.");
  return (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Contadores"]]}
        h1="Seu cliente precisa de SST. Você não precisa virar especialista."
        lead="A Venge trabalha em parceria com contadores: você mantém o relacionamento com o cliente e a gente entrega a parte técnica de segurança e saúde ocupacional, incluindo a ponte com o eSocial."
      >
        <a className="btn btn-lim" href={wa} target="_blank" rel="noopener">
          Quero ser parceiro →
        </a>
      </PageHero>
      <section className="pg">
        <div className="wrap">
          <h2>Por que ser parceiro</h2>
          <div className="grid g3" style={{ margin: "26px 0 56px" }}>
            {BENEFITS.map(([t, d]) => (
              <div className="card" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <h2>Como funciona</h2>
          <div className="grid g3 steps" style={{ margin: "26px 0 40px", background: "var(--pet)", padding: 26, borderRadius: 24 }}>
            {FLOW.map(([n, t, d]) => (
              <div className="card" key={n}>
                <div className="num">{n}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <h2>Quero ser parceiro</h2>
          <div style={{ margin: "26px 0 40px", maxWidth: 560, background: "var(--pet)", borderRadius: 28, padding: 10 }}>
            <ContadorForm />
          </div>
          <p>
            Condições de parceria sob consulta. Veja também como funciona o{" "}
            <Link to="/servicos/$slug" params={{ slug: "esocial-sst" }} style={{ textDecoration: "underline" }}>
              eSocial SST
            </Link>
            .
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
