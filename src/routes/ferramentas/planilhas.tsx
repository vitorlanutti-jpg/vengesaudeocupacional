import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";
import { Bridge, Disclaimer, LeadGate, ToolStyles, gt } from "@/site/tools/kit";
import type { Origem } from "@/site/tools/kit";

export const Route = createFileRoute("/ferramentas/planilhas")({
  head: () =>
    pageHead({
      title: "Planilhas gratuitas para gestores: financeira da PME e planejamento 2027 | Venge",
      description:
        "Baixe grátis a planilha financeira da PME (fluxo de caixa, DRE e painel) e a planilha de planejamento 2027 do gestor (metas, orçamento e calendário).",
      path: "/ferramentas/planilhas",
      jsonLd: breadcrumb([
        ["Início", "/"],
        ["Ferramentas gratuitas", "/ferramentas"],
        ["Planilhas gratuitas", "/ferramentas/planilhas"],
      ]),
    }),
  component: Page,
});

const PLANILHAS: Array<{
  origem: Origem;
  titulo: string;
  texto: string;
  arquivo: string;
  itens: string[];
}> = [
  {
    origem: "planilha-financeira",
    titulo: "Planilha financeira da PME",
    texto: "Controle o caixa do ano inteiro, veja o resultado e descubra o mês de maior aperto.",
    arquivo: "/planilha-financeira-pme-venge.xlsx",
    itens: [
      "Fluxo de caixa mensal com alerta de reserva mínima",
      "DRE simplificada que se atualiza sozinha",
      "Painel com resultado, margem e ponto de equilíbrio",
    ],
  },
  {
    origem: "planejamento-2027",
    titulo: "Planejamento 2027 do gestor",
    texto: "Defina metas, orçamento e rotina de acompanhamento do ano em uma pasta de trabalho só.",
    arquivo: "/planejamento-2027-gestor-venge.xlsx",
    itens: [
      "Metas com resultados-chave e % atingido",
      "Orçamento planejado × realizado, com desvios",
      "Calendário 2027 com dias úteis e rotina de gestão",
    ],
  },
];

function Page() {
  const [ativa, setAtiva] = useState<Origem | null>(null);
  const [liberadas, setLiberadas] = useState<Origem[]>([]);
  const cur = PLANILHAS.find((p) => p.origem === ativa);
  return (
    <SiteLayout>
      <ToolStyles />
      <PageHero
        crumbs={[
          ["Início", "/"],
          ["Ferramentas gratuitas", "/ferramentas"],
          ["Planilhas gratuitas"],
        ]}
        h1="Planilhas gratuitas para gestores"
        lead="Duas planilhas prontas em Excel, com fórmulas e exemplos. Preencha com os seus números e use."
      />
      <section className="pg tk">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="tk-grid" style={{ alignItems: "stretch" }}>
            {PLANILHAS.map((p) => (
              <div key={p.origem} className="tk-box">
                <h2 style={{ fontSize: 24, marginBottom: 8 }}>{p.titulo}</h2>
                <p style={{ marginBottom: 12 }}>{p.texto}</p>
                <div className="blk" style={{ marginBottom: 16 }}>
                  <ul>
                    {p.itens.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
                {liberadas.includes(p.origem) ? (
                  <a
                    className="btn btn-lim"
                    href={p.arquivo}
                    download
                    onClick={() => gt("download_planilha", { origem: p.origem })}
                  >
                    Baixar a planilha (.xlsx) →
                  </a>
                ) : (
                  <button className="btn btn-pet" type="button" onClick={() => setAtiva(p.origem)}>
                    Quero esta planilha →
                  </button>
                )}
              </div>
            ))}
          </div>
          {cur && !liberadas.includes(cur.origem) ? (
            <LeadGate
              origem={cur.origem}
              titulo={`Baixe: ${cur.titulo}`}
              chamada="Informe seus dados para liberar o download."
              resultado={{ planilha: cur.titulo }}
              unlocked={false}
              onUnlock={() => setLiberadas((l) => [...l, cur.origem])}
            />
          ) : null}
          <Disclaimer>
            Os valores que vêm preenchidos são exemplos inventados, só para mostrar o funcionamento:
            troque pelos seus. Para Excel ou Google Planilhas. Não substituem a contabilidade.
          </Disclaimer>
          {liberadas.length ? (
            <Bridge
              origem={liberadas[0] ?? "planilha-financeira"}
              titulo="Já organizou o financeiro? Falta organizar a segurança"
              texto="Exames, treinamentos e eSocial também têm prazo e custo. A Venge faz um diagnóstico gratuito da sua empresa."
            />
          ) : null}
        </div>
      </section>
    </SiteLayout>
  );
}
