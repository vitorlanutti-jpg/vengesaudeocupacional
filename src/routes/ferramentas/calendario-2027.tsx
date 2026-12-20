import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";
import { diaNaoUtil, diaSemana, obrigacoes2027, toIcs } from "@/site/tools/calc";
import { Bridge, Disclaimer, LeadGate, ToolStyles, gt } from "@/site/tools/kit";

export const Route = createFileRoute("/ferramentas/calendario-2027")({
  head: () =>
    pageHead({
      title: "Calendário de obrigações 2027 para empresas (fiscal, trabalhista e SST) | Venge",
      description:
        "Calendário gratuito de 2027 com DAS, FGTS, 13º, DEFIS e os prazos de SST no eSocial, filtrado para a sua empresa, com arquivo para a sua agenda.",
      path: "/ferramentas/calendario-2027",
      jsonLd: breadcrumb([
        ["Início", "/"],
        ["Ferramentas gratuitas", "/ferramentas"],
        ["Calendário de obrigações 2027", "/ferramentas/calendario-2027"],
      ]),
    }),
  component: Page,
});

const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function Page() {
  const [simples, setSimples] = useState(true);
  const [empregados, setEmpregados] = useState(true);
  const [rotina, setRotina] = useState(true);
  const [montado, setMontado] = useState(false);
  const [liberado, setLiberado] = useState(false);

  const itens = useMemo(
    () =>
      obrigacoes2027().filter(
        (o) =>
          (o.quem === "todas" ||
            (o.quem === "simples" && simples) ||
            (o.quem === "empregados" && empregados)) &&
          (rotina || o.tipo === "Obrigação"),
      ),
    [simples, empregados, rotina],
  );
  const porMes = MESES.map((_, i) => itens.filter((o) => Number(o.data.slice(5, 7)) === i + 1));
  const resultado = { regime_simples: simples, tem_empregados: empregados, itens: itens.length };

  const baixar = () => {
    const blob = new Blob([toIcs(itens)], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "obrigacoes-2027-venge.ics";
    a.click();
    URL.revokeObjectURL(a.href);
    gt("download_ics", { origem: "calendario-2027" });
  };

  return (
    <SiteLayout>
      <ToolStyles />
      <PageHero
        crumbs={[
          ["Início", "/"],
          ["Ferramentas gratuitas", "/ferramentas"],
          ["Calendário de obrigações 2027"],
        ]}
        h1="Calendário de obrigações de 2027"
        lead="Fiscal, trabalhista e de segurança do trabalho em uma lista só, filtrada para a sua empresa, com arquivo para a sua agenda."
      />
      <section className="pg tk">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMontado(true);
              gt("calculo_ferramenta", { origem: "calendario-2027" });
            }}
          >
            <label className="ck">
              <input
                type="checkbox"
                checked={simples}
                onChange={(e) => setSimples(e.target.checked)}
              />
              A empresa é do Simples Nacional (ME ou EPP)
            </label>
            <label className="ck">
              <input
                type="checkbox"
                checked={empregados}
                onChange={(e) => setEmpregados(e.target.checked)}
              />
              A empresa tem funcionários registrados (CLT)
            </label>
            <label className="ck">
              <input
                type="checkbox"
                checked={rotina}
                onChange={(e) => setRotina(e.target.checked)}
              />
              Incluir lembretes de rotina sugerida (revisões mensais)
            </label>
            <button className="btn btn-lim" type="submit">
              Montar o meu calendário →
            </button>
          </form>

          {montado ? (
            <>
              <LeadGate
                origem="calendario-2027"
                titulo="Veja o calendário completo"
                chamada="Informe seus dados para liberar a lista e o arquivo para a sua agenda (Google, Outlook e Apple)."
                resultado={resultado}
                unlocked={liberado}
                onUnlock={() => setLiberado(true)}
              />
              {liberado ? (
                <div className="tk-box" id="resultado">
                  <div className="row noprint" style={{ marginBottom: 18 }}>
                    <button className="btn btn-lim" type="button" onClick={baixar}>
                      Baixar para a minha agenda (.ics)
                    </button>
                    <button className="btn btn-pet" type="button" onClick={() => window.print()}>
                      Imprimir ou salvar em PDF
                    </button>
                  </div>
                  {!simples ? (
                    <p style={{ marginBottom: 14 }}>
                      <b>Empresa fora do Simples:</b> os prazos de IRPJ, CSLL, PIS, Cofins, DCTFWeb
                      e EFD variam conforme o regime e a atividade. Peça o calendário completo à sua
                      contabilidade.
                    </p>
                  ) : null}
                  {MESES.map((m, i) => {
                    const lista = porMes[i] ?? [];
                    if (!lista.length) return null;
                    return (
                      <div key={m} style={{ marginBottom: 22, breakInside: "avoid" }}>
                        <h3 style={{ fontSize: 20, marginBottom: 8 }}>{m} de 2027</h3>
                        <table>
                          <thead>
                            <tr>
                              <th style={{ width: 110 }}>Data</th>
                              <th>O que fazer</th>
                              <th style={{ width: 130 }}>Tipo</th>
                            </tr>
                          </thead>
                          <tbody>
                            {lista.map((o) => {
                              const nu = diaNaoUtil(o.data);
                              return (
                                <tr key={o.data + o.nome}>
                                  <td>
                                    {o.data.slice(8, 10)}/{o.data.slice(5, 7)} ({diaSemana(o.data)})
                                  </td>
                                  <td>
                                    {o.nome}
                                    <div style={{ fontSize: 13.5, color: "var(--mut)" }}>
                                      {o.nota}
                                      {nu && o.tipo === "Obrigação"
                                        ? ` Cai em ${nu}: confirme se o prazo é antecipado ou prorrogado.`
                                        : ""}
                                    </div>
                                  </td>
                                  <td>{o.tipo}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    );
                  })}
                  <Disclaimer>
                    Prazos conforme a legislação e os sistemas oficiais conhecidos em dezembro de
                    2026 (FGTS Digital, Simples Nacional, eSocial, Lei 4.749/1965). Datas podem ser
                    alteradas por norma nova, e o ajuste quando o dia cai em fim de semana ou
                    feriado varia por obrigação: confirme com a sua contabilidade. O arquivo .ics
                    cria um aviso 3 dias antes de cada data.
                  </Disclaimer>
                </div>
              ) : null}
              {liberado ? (
                <Bridge
                  origem="calendario-2027"
                  titulo="Os prazos de SST são os que mais passam despercebidos"
                  texto="Exame vencido, evento do eSocial atrasado e PGR desatualizado costumam aparecer só na fiscalização. A Venge cuida desse calendário para a sua empresa."
                />
              ) : null}
            </>
          ) : null}
        </div>
      </section>
    </SiteLayout>
  );
}
