import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/ferramentas/")({
  head: () =>
    pageHead({
      title: "Ferramentas gratuitas para gestores e empresários | Venge",
      description:
        "Calculadoras, planilhas e checklists gratuitos: custo real de funcionário, absenteísmo, calendário 2027, gerador de vaga, radar de gestão e planilhas em Excel.",
      path: "/ferramentas",
      jsonLd: breadcrumb([
        ["Início", "/"],
        ["Ferramentas gratuitas", "/ferramentas"],
      ]),
    }),
  component: Page,
});

const TOOLS: Array<[string, string, string]> = [
  [
    "/ferramentas/custo-funcionario",
    "Custo real de um funcionário",
    "Salário, 13º, férias, FGTS, encargos e benefícios: quanto cada contratação custa de verdade.",
  ],
  [
    "/ferramentas/planilhas",
    "Planilhas em Excel",
    "Planilha financeira da PME e planejamento 2027 do gestor, com fórmulas e exemplos.",
  ],
  [
    "/ferramentas/calendario-2027",
    "Calendário de obrigações 2027",
    "DAS, FGTS, 13º, DEFIS e prazos de SST, com arquivo para a sua agenda.",
  ],
  [
    "/ferramentas/absenteismo-rotatividade",
    "Custo do absenteísmo e da rotatividade",
    "Quanto as faltas e as saídas de funcionários custam por ano.",
  ],
  [
    "/ferramentas/gerador-de-vaga",
    "Gerador de vaga e roteiro de entrevista",
    "Anúncio pronto, perguntas por competência e checklist de contratação.",
  ],
  [
    "/ferramentas/radar-de-gestao",
    "Radar de gestão",
    "15 perguntas, 5 áreas do negócio e um gráfico do que precisa de atenção.",
  ],
];

function Page() {
  return (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Ferramentas gratuitas"]]}
        h1="Ferramentas gratuitas para quem gere uma empresa"
        lead="Calculadoras, planilhas e roteiros práticos para decidir com número, não com achismo."
      />
      <section className="pg">
        <div className="wrap grid g3">
          {TOOLS.map(([to, t, d]) => (
            <Link key={to} to={to} className="card blogcard">
              <h3>{t}</h3>
              <p>{d}</p>
              <span className="more">Abrir →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
