import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";
import { absenteismoRotatividade } from "@/site/tools/calc";
import { Bridge, Disclaimer, LeadGate, Num, ToolStyles, brl, pct, gt } from "@/site/tools/kit";

export const Route = createFileRoute("/ferramentas/absenteismo-rotatividade")({
  head: () =>
    pageHead({
      title: "Calculadora gratuita: custo do absenteísmo e da rotatividade | Venge",
      description:
        "Calcule quanto as faltas e as saídas de funcionários custam por ano para a sua empresa, incluindo aviso prévio, multa do FGTS, reposição e treinamento.",
      path: "/ferramentas/absenteismo-rotatividade",
      jsonLd: breadcrumb([
        ["Início", "/"],
        ["Ferramentas gratuitas", "/ferramentas"],
        ["Custo do absenteísmo e da rotatividade", "/ferramentas/absenteismo-rotatividade"],
      ]),
    }),
  component: Page,
});

function Page() {
  const [f, setF] = useState({
    funcionarios: 20,
    diasMes: 22,
    custoMensal: 4400,
    diasAusentes: 22,
    extraAusencia: 0,
    desligamentos: 4,
    salarioMedio: 3000,
    pctSemJustaCausa: 100,
    anosDeCasa: 2,
    recrutamento: 1000,
    treinamento: 500,
    mesesRampa: 2,
    produtividadeRampa: 50,
  });
  const [calculado, setCalculado] = useState(false);
  const [liberado, setLiberado] = useState(false);
  const up = (k: keyof typeof f) => (v: number) => setF((s) => ({ ...s, [k]: v }));
  const safe = Object.fromEntries(
    Object.entries(f).map(([k, v]) => [k, Number.isFinite(v) ? v : 0]),
  ) as typeof f;
  const r = absenteismoRotatividade(safe);
  const resultado = {
    funcionarios: safe.funcionarios,
    taxa_absenteismo: Number((r.taxaAbsenteismo * 100).toFixed(2)),
    taxa_rotatividade: Number((r.taxaRotatividade * 100).toFixed(1)),
    custo_absenteismo_ano: Math.round(r.custoAbsAno),
    custo_rotatividade_ano: Math.round(r.custoRotAno),
    custo_total_ano: Math.round(r.total),
  };

  return (
    <SiteLayout>
      <ToolStyles />
      <PageHero
        crumbs={[
          ["Início", "/"],
          ["Ferramentas gratuitas", "/ferramentas"],
          ["Absenteísmo e rotatividade"],
        ]}
        h1="Quanto as faltas e as saídas custam por ano?"
        lead="Dia sem a pessoa e vaga que precisa ser reposta têm custo que quase ninguém soma. Coloque os números da sua empresa e veja."
      />
      <section className="pg tk">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCalculado(true);
              gt("calculo_ferramenta", { origem: "absenteismo-rotatividade" });
            }}
          >
            <h2 style={{ fontSize: 22, marginBottom: 14 }}>Sua equipe</h2>
            <div className="tk-grid">
              <Num
                id="fun"
                label="Funcionários"
                value={f.funcionarios}
                onChange={up("funcionarios")}
              />
              <Num
                id="dm"
                label="Dias de trabalho por mês"
                value={f.diasMes}
                onChange={up("diasMes")}
              />
              <Num
                id="cm"
                label="Custo mensal total de um funcionário"
                suffix="R$"
                value={f.custoMensal}
                onChange={up("custoMensal")}
                step="any"
                hint="Salário mais encargos e benefícios. Calcule na calculadora de custo real."
              />
              <Num
                id="sm"
                label="Salário médio"
                suffix="R$"
                value={f.salarioMedio}
                onChange={up("salarioMedio")}
                step="any"
              />
            </div>
            <h2 style={{ fontSize: 22, margin: "10px 0 14px" }}>Faltas e atestados</h2>
            <div className="tk-grid">
              <Num
                id="da"
                label="Dias de ausência não planejada por mês, somando todos"
                value={f.diasAusentes}
                onChange={up("diasAusentes")}
                hint="Faltas, atestados e afastamentos curtos. Não conte férias."
              />
              <Num
                id="ea"
                label="Custo extra para cobrir a ausência"
                suffix="%"
                value={f.extraAusencia}
                onChange={up("extraAusencia")}
                step="any"
                hint="Hora extra, perda de produção, etc. Deixe 0 se não souber."
              />
            </div>
            <h2 style={{ fontSize: 22, margin: "10px 0 14px" }}>Saídas de funcionários</h2>
            <div className="tk-grid">
              <Num
                id="de"
                label="Desligamentos nos últimos 12 meses"
                value={f.desligamentos}
                onChange={up("desligamentos")}
              />
              <Num
                id="pj"
                label="Desligamentos por iniciativa da empresa"
                suffix="%"
                value={f.pctSemJustaCausa}
                onChange={up("pctSemJustaCausa")}
                hint="Sem justa causa: geram aviso prévio e multa de 40% do FGTS."
              />
              <Num
                id="ac"
                label="Tempo médio de casa de quem saiu"
                suffix="anos"
                value={f.anosDeCasa}
                onChange={up("anosDeCasa")}
                step="any"
              />
              <Num
                id="rc"
                label="Custo para recrutar e selecionar, por vaga"
                suffix="R$"
                value={f.recrutamento}
                onChange={up("recrutamento")}
                step="any"
                hint="Anúncios, agência, horas de quem entrevista, exames. Use a sua realidade."
              />
              <Num
                id="tr"
                label="Custo de treinamento e integração, por vaga"
                suffix="R$"
                value={f.treinamento}
                onChange={up("treinamento")}
                step="any"
              />
              <Num
                id="mr"
                label="Meses até a pessoa render por completo"
                value={f.mesesRampa}
                onChange={up("mesesRampa")}
                step="any"
              />
              <Num
                id="pr"
                label="Rendimento médio nesse período"
                suffix="%"
                value={f.produtividadeRampa}
                onChange={up("produtividadeRampa")}
                step="any"
                hint="Quanto da produção plena a pessoa entrega enquanto aprende."
              />
            </div>
            <button className="btn btn-lim" type="submit">
              Calcular →
            </button>
          </form>

          {calculado ? (
            <>
              <LeadGate
                origem="absenteismo-rotatividade"
                titulo="Veja o custo total por ano"
                chamada="Informe seus dados para liberar o resultado e o detalhamento."
                resultado={resultado}
                unlocked={liberado}
                onUnlock={() => setLiberado(true)}
              />
              {liberado ? (
                <div className="tk-box" id="resultado">
                  <div className="tk-kpi">
                    <div className="hot">
                      <small>Custo total por ano</small>
                      <b>{brl(r.total)}</b>
                    </div>
                    <div>
                      <small>Faltas e atestados</small>
                      <b>{brl(r.custoAbsAno)}</b>
                    </div>
                    <div>
                      <small>Rotatividade</small>
                      <b>{brl(r.custoRotAno)}</b>
                    </div>
                    <div>
                      <small>Taxa de absenteísmo</small>
                      <b>{pct(r.taxaAbsenteismo, 2)}</b>
                    </div>
                    <div>
                      <small>Taxa de rotatividade</small>
                      <b>{pct(r.taxaRotatividade, 0)}</b>
                    </div>
                    <div>
                      <small>Peso na folha anual</small>
                      <b>{pct(r.pctFolha, 1)}</b>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>Cada saída custa</th>
                        <th className="num">R$</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Aviso prévio indenizado (proporcional ao tempo de casa)</td>
                        <td className="num">{brl(r.avisoPrevio)}</td>
                      </tr>
                      <tr>
                        <td>Multa de 40% do FGTS (estimada)</td>
                        <td className="num">{brl(r.multaFgts)}</td>
                      </tr>
                      <tr>
                        <td>Recrutamento e treinamento</td>
                        <td className="num">{brl(safe.recrutamento + safe.treinamento)}</td>
                      </tr>
                      <tr>
                        <td>Perda de rendimento até a pessoa render por completo</td>
                        <td className="num">
                          {brl(
                            safe.mesesRampa *
                              safe.custoMensal *
                              (1 - safe.produtividadeRampa / 100),
                          )}
                        </td>
                      </tr>
                      <tr className="tot">
                        <td>Total por desligamento</td>
                        <td className="num">{brl(r.custoPorDesligamento)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <Disclaimer>
                    Estimativa para decisão gerencial. O aviso prévio usa 30 dias mais 3 por ano de
                    casa, até 90 (Lei 12.506/2011). O saldo do FGTS é aproximado em 8% do salário
                    por mês de casa. Os custos de recrutamento, treinamento e rendimento são
                    premissas suas: ajuste para a sua realidade. Veja também o{" "}
                    <Link
                      to="/ferramentas/custo-funcionario"
                      style={{ textDecoration: "underline" }}
                    >
                      custo real de um funcionário
                    </Link>
                    .
                  </Disclaimer>
                </div>
              ) : null}
              {liberado ? (
                <Bridge
                  origem="absenteismo-rotatividade"
                  titulo="Dá para reduzir esse custo"
                  texto="Parte das ausências e das saídas tem origem em saúde, ergonomia e segurança no trabalho. Um diagnóstico gratuito mostra onde estão os pontos de atenção da sua empresa."
                />
              ) : null}
            </>
          ) : null}
        </div>
      </section>
    </SiteLayout>
  );
}
