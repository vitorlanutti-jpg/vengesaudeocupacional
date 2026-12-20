import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";
import { custoFuncionario, type Regime } from "@/site/tools/calc";
import { Bridge, Disclaimer, LeadGate, Num, ToolStyles, brl, brl2, gt } from "@/site/tools/kit";

export const Route = createFileRoute("/ferramentas/custo-funcionario")({
  head: () =>
    pageHead({
      title: "Calculadora gratuita: custo real de um funcionário CLT | Venge",
      description:
        "Descubra quanto um funcionário CLT custa de verdade por mês e por ano: salário, 13º, férias, FGTS, encargos e benefícios, por regime tributário.",
      path: "/ferramentas/custo-funcionario",
      jsonLd: breadcrumb([
        ["Início", "/"],
        ["Ferramentas gratuitas", "/ferramentas"],
        ["Custo real de um funcionário", "/ferramentas/custo-funcionario"],
      ]),
    }),
  component: Page,
});

const REGIMES: Array<[Regime, string]> = [
  ["simples", "Simples Nacional (anexos I, II, III e V)"],
  ["simples4", "Simples Nacional (anexo IV)"],
  ["presumido", "Lucro Presumido ou Lucro Real"],
];

function Page() {
  const [salario, setSalario] = useState(3000);
  const [regime, setRegime] = useState<Regime>("simples");
  const [rat, setRat] = useState(2);
  const [fap, setFap] = useState(1);
  const [terceiros, setTerceiros] = useState(5.8);
  const [vt, setVt] = useState(0);
  const [va, setVa] = useState(0);
  const [saude, setSaude] = useState(0);
  const [outros, setOutros] = useState(0);
  const [multa, setMulta] = useState(true);
  const [calculado, setCalculado] = useState(false);
  const [liberado, setLiberado] = useState(false);

  const n = (x: number) => (Number.isFinite(x) ? x : 0);
  const r = custoFuncionario({
    salario: n(salario),
    regime,
    rat,
    fap: n(fap),
    terceiros: n(terceiros),
    vt: n(vt),
    va: n(va),
    saude: n(saude),
    outros: n(outros),
    provisaoMulta: multa,
  });
  const patronal = regime !== "simples";
  const linhas: Array<[string, number, string?]> = [
    ["Salário", r.salario],
    ["13º salário (1/12 por mês)", r.decimoTerceiro],
    ["Férias (1/12 por mês)", r.ferias],
    ["1/3 constitucional de férias", r.tercoFerias],
    ...(patronal
      ? ([
          ["INSS patronal (20%)", r.inss],
          ["RAT/SAT ajustado pelo FAP", r.rat],
        ] as Array<[string, number]>)
      : []),
    ...(regime === "presumido"
      ? ([["Terceiros (Sistema S, salário-educação, Incra)", r.terceiros]] as Array<
          [string, number]
        >)
      : []),
    ["FGTS (8%)", r.fgts],
    ...(multa
      ? ([["Provisão da multa de 40% do FGTS", r.multaFgts]] as Array<[string, number]>)
      : []),
    ["Vale-transporte (parte da empresa)", r.vtEmpresa],
    ["Alimentação ou refeição", r.va],
    ["Plano de saúde", r.saude],
    ["Outros benefícios", r.outros],
  ];
  const resultado = {
    custo_mensal: Math.round(r.total),
    custo_anual: Math.round(r.anual),
    salario: n(salario),
    multiplicador: Number(n(r.multiplicador).toFixed(2)),
    regime,
  };

  const calcular = () => {
    setCalculado(true);
    gt("calculo_ferramenta", { origem: "custo-funcionario" });
  };

  return (
    <SiteLayout>
      <ToolStyles />
      <PageHero
        crumbs={[
          ["Início", "/"],
          ["Ferramentas gratuitas", "/ferramentas"],
          ["Custo real de um funcionário"],
        ]}
        h1="Quanto um funcionário custa de verdade?"
        lead="Salário é só uma parte. Some 13º, férias, FGTS, encargos e benefícios e veja o custo real por mês e por ano."
      />
      <section className="pg tk">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              calcular();
            }}
          >
            <div className="tk-grid">
              <Num
                id="sal"
                label="Salário bruto mensal"
                suffix="R$"
                value={salario}
                onChange={setSalario}
                step="any"
              />
              <div>
                <label htmlFor="reg">Regime tributário da empresa</label>
                <select
                  id="reg"
                  value={regime}
                  onChange={(e) => setRegime(e.target.value as Regime)}
                >
                  {REGIMES.map(([k, l]) => (
                    <option key={k} value={k}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              {patronal ? (
                <>
                  <div>
                    <label htmlFor="rat">Alíquota de RAT/SAT (grau de risco)</label>
                    <select id="rat" value={rat} onChange={(e) => setRat(Number(e.target.value))}>
                      <option value={1}>1% (risco leve)</option>
                      <option value={2}>2% (risco médio)</option>
                      <option value={3}>3% (risco grave)</option>
                    </select>
                    <p className="tk-hint">
                      Depende do CNAE da empresa. Confirme com a sua contabilidade.
                    </p>
                  </div>
                  <Num
                    id="fap"
                    label="Multiplicador do FAP"
                    value={fap}
                    onChange={setFap}
                    step="any"
                    hint="Entre 0,5 e 2. Se não souber, deixe 1."
                  />
                </>
              ) : null}
              {regime === "presumido" ? (
                <Num
                  id="ter"
                  label="Terceiros"
                  suffix="%"
                  value={terceiros}
                  onChange={setTerceiros}
                  step="any"
                  hint="Varia conforme a atividade. 5,8% é um valor frequente: confirme com a sua contabilidade."
                />
              ) : null}
              <Num
                id="vt"
                label="Vale-transporte: custo mensal total"
                suffix="R$"
                value={vt}
                onChange={setVt}
                step="any"
                hint="O funcionário contribui com até 6% do salário; a empresa paga o restante."
              />
              <Num
                id="va"
                label="Alimentação ou refeição"
                suffix="R$/mês"
                value={va}
                onChange={setVa}
                step="any"
              />
              <Num
                id="sau"
                label="Plano de saúde"
                suffix="R$/mês"
                value={saude}
                onChange={setSaude}
                step="any"
              />
              <Num
                id="out"
                label="Outros benefícios"
                suffix="R$/mês"
                value={outros}
                onChange={setOutros}
                step="any"
              />
            </div>
            <label className="ck">
              <input type="checkbox" checked={multa} onChange={(e) => setMulta(e.target.checked)} />
              Provisionar a multa de 40% do FGTS (para o caso de dispensa sem justa causa)
            </label>
            <button className="btn btn-lim" type="submit">
              Calcular →
            </button>
          </form>

          {calculado ? (
            <>
              <LeadGate
                origem="custo-funcionario"
                titulo="Veja o custo real e o detalhamento"
                chamada="Informe seus dados para liberar o resultado completo. Leva menos de um minuto."
                resultado={resultado}
                unlocked={liberado}
                onUnlock={() => setLiberado(true)}
              />
              {liberado ? (
                <div className="tk-box" id="resultado">
                  <div className="tk-kpi">
                    <div className="hot">
                      <small>Custo mensal</small>
                      <b>{brl2(r.total)}</b>
                    </div>
                    <div>
                      <small>Custo por ano</small>
                      <b>{brl(r.anual)}</b>
                    </div>
                    <div>
                      <small>Quanto o salário se multiplica</small>
                      <b>
                        {n(r.multiplicador).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}x
                      </b>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th className="num">Por mês</th>
                      </tr>
                    </thead>
                    <tbody>
                      {linhas.map(([l, v]) => (
                        <tr key={l}>
                          <td>{l}</td>
                          <td className="num">{brl2(v)}</td>
                        </tr>
                      ))}
                      <tr className="tot">
                        <td>Custo total mensal</td>
                        <td className="num">{brl2(r.total)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <Disclaimer>
                    Estimativa para planejamento, não substitui o cálculo da folha. 13º, férias e
                    1/3 entram como provisão mensal (1/12 cada) e os encargos incidem sobre elas. No
                    Simples (anexos I, II, III e V) a contribuição previdenciária patronal já está
                    dentro do DAS. Confirme alíquotas e regime com a sua contabilidade.
                  </Disclaimer>
                </div>
              ) : null}
              {liberado ? (
                <Bridge
                  origem="custo-funcionario"
                  titulo="Parte desse custo pode virar multa ou afastamento"
                  texto="Exame vencido, treinamento faltando e eSocial atrasado custam caro e aparecem quando a fiscalização chega ou alguém se afasta. A Venge faz um diagnóstico gratuito da sua empresa."
                />
              ) : null}
            </>
          ) : null}
        </div>
      </section>
    </SiteLayout>
  );
}
