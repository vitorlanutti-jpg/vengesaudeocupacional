import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";

const META: Array<[string, string]> = [["2023", "6.080"], ["2024", "6.740"], ["2025", "10.784"], ["2026", "20.008"], ["2027", "32.342"]];
const PRAZOS: Array<[string, string, string]> = [
  ["ASO admissional", "Antes de o trabalhador começar", "NR-7"],
  ["ASO periódico", "No intervalo definido pelo PCMSO, em geral a cada ano ou a cada dois anos", "NR-7 e PCMSO"],
  ["Dispensa do exame demissional", "Exame ocupacional mais recente há menos de 135 dias (grau de risco 1 e 2) ou 90 dias (grau de risco 3 e 4)", "NR-7"],
  ["Evento S-2210 (acidente)", "Até o primeiro dia útil seguinte ao da ocorrência; morte, comunicação imediata", "eSocial"],
  ["Evento S-2220 (exames)", "Até o dia 15 do mês seguinte ao do exame", "eSocial"],
  ["Evento S-2240 (ambiente)", "Até o dia 15 do mês seguinte à admissão ou à alteração dos fatores ambientais", "eSocial"],
  ["NR-35 inicial", "No mínimo 8 horas, antes da atividade em altura", "NR-35"],
  ["NR-35 periódico", "A cada 2 anos, no mínimo 8 horas", "NR-35"],
  ["FAP 2027", "Divulgado em 30/09/2026; contestação de 1º a 30/11/2026 (encerrada). O próximo ciclo é definido por portaria", "Portaria MPS/MF"],
];
const DOCS = [
  "PGR com inventário de riscos e plano de ação atualizados",
  "PCMSO e ASO de todos os trabalhadores dentro da validade",
  "Certificados de treinamentos exigidos pela função",
  "Fichas de entrega de EPI assinadas",
  "LTCAT e LTIP quando houver exposição a agentes nocivos",
  "Eventos S-2210, S-2220 e S-2240 enviados e conferidos com os documentos",
];

export const Route = createFileRoute("/guia-2027")({
  head: () =>
    pageHead({
      title: "Guia SST 2027: meta de fiscalização e calendário de obrigações | Venge",
      description: "Guia gratuito com a meta de ações fiscais do MTE para 2027 (Portaria 2.002/2026), o calendário de prazos de SST e os documentos que a fiscalização pede primeiro.",
      path: "/guia-2027",
      jsonLd: breadcrumb([["Início", "/"], ["Guia SST 2027", "/guia-2027"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Guia SST 2027"]]}
        h1="Guia SST 2027: fiscalização e calendário de obrigações"
        lead="A meta do MTE para 2027, os prazos que mais geram problema e os documentos que a fiscalização pede primeiro. Atualizado em 7 de dezembro de 2026."
      >
        <div className="cta noprint" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a className="btn btn-lim" href="/guia-sst-2027-venge.pdf" download>Baixar em PDF →</a>
          <Link className="btn btn-out" to="/contato">Diagnóstico gratuito</Link>
        </div>
      </PageHero>
      <section className="pg">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="blk">
            <h2>1. A meta de fiscalização do MTE</h2>
            <p>A Portaria MTE nº 2.002, de 12 de novembro de 2026, ajusta o Plano Estratégico do Ministério do Trabalho. A meta para o indicador de ações fiscais diretas em SST com redução de riscos é a seguinte:</p>
            <table>
              <thead><tr><th>Ano</th><th>Meta de ações fiscais diretas em SST</th></tr></thead>
              <tbody>{META.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
            <p>É uma meta de atuação do órgão, não uma lista de empresas nem uma previsão de multas. Ela indica mais fiscalização em SST nos próximos anos.</p>
          </div>
          <div className="blk">
            <h2>2. Calendário de prazos</h2>
            <table>
              <thead><tr><th>Obrigação</th><th>Prazo</th><th>Base</th></tr></thead>
              <tbody>{PRAZOS.map(([a, b, c]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
            <p>Confirme sempre a versão vigente das normas. Os prazos do PCMSO dependem dos riscos de cada função.</p>
          </div>
          <div className="blk">
            <h2>3. O que a fiscalização costuma pedir primeiro</h2>
            <ul>{DOCS.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <div className="blk">
            <h2>4. Por onde começar em janeiro</h2>
            <ul>
              <li>Liste os trabalhadores com exame vencido ou a vencer</li>
              <li>Cruze os treinamentos exigidos por função com os certificados que a empresa tem</li>
              <li>Compare o que foi enviado ao eSocial com os ASO e laudos arquivados</li>
              <li>Confira a data da última revisão do PGR</li>
            </ul>
            <p>
              Quer saber o que se aplica ao seu caso? Use o <Link to="/checklist" style={{ textDecoration: "underline" }}>checklist gratuito</Link> ou peça o <Link to="/diagnostico-gratuito" style={{ textDecoration: "underline" }}>diagnóstico gratuito</Link>.
            </p>
          </div>
          <p className="noprint">Fontes: Portaria MTE nº 2.002/2026; NR-7; NR-35; leiautes do eSocial SST.</p>
        </div>
      </section>
    </SiteLayout>
  ),
});
