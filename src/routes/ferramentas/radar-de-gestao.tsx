import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";
import { PILARES, RESPOSTAS, notasPilares } from "@/site/tools/calc";
import { Bridge, Disclaimer, LeadGate, ToolStyles, gt } from "@/site/tools/kit";

export const Route = createFileRoute("/ferramentas/radar-de-gestao")({
  head: () =>
    pageHead({
      title: "Radar de gestão: diagnóstico gratuito da sua empresa em 15 perguntas | Venge",
      description:
        "Responda 15 perguntas rápidas e veja num gráfico a maturidade da sua empresa em finanças, pessoas, processos, vendas e segurança e compliance.",
      path: "/ferramentas/radar-de-gestao",
      jsonLd: breadcrumb([
        ["Início", "/"],
        ["Ferramentas gratuitas", "/ferramentas"],
        ["Radar de gestão", "/ferramentas/radar-de-gestao"],
      ]),
    }),
  component: Page,
});

function Page() {
  const [r, setR] = useState<Record<string, number>>({});
  const [enviado, setEnviado] = useState(false);
  const [liberado, setLiberado] = useState(false);
  const total = PILARES.length * 3;
  const respondidas = Object.keys(r).length;
  const notas = notasPilares(r);
  const media = Math.round(notas.reduce((a, n) => a + n.nota, 0) / notas.length);
  const menor = [...notas].sort((a, b) => a.nota - b.nota)[0];
  const resultado: Record<string, number | string> = { media, ponto_fraco: menor?.nome ?? "" };
  notas.forEach((n) => {
    resultado[n.id] = n.nota;
  });

  return (
    <SiteLayout>
      <ToolStyles />
      <PageHero
        crumbs={[["Início", "/"], ["Ferramentas gratuitas", "/ferramentas"], ["Radar de gestão"]]}
        h1="Radar de gestão da sua empresa"
        lead="Quinze perguntas rápidas, cinco áreas do negócio. Veja onde a sua empresa está forte e onde está exposta."
      />
      <section className="pg tk">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEnviado(true);
              gt("calculo_ferramenta", { origem: "radar-gestao" });
            }}
          >
            {PILARES.map((p) => (
              <div key={p.id} style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: 22, marginBottom: 10 }}>{p.nome}</h2>
                {p.perguntas.map((q, i) => {
                  const k = `${p.id}${i}`;
                  return (
                    <fieldset key={k} style={{ border: 0, marginBottom: 14 }}>
                      <legend style={{ fontWeight: 600, marginBottom: 6 }}>{q}</legend>
                      <div className="row">
                        {RESPOSTAS.map(([val, rot]) => (
                          <label key={val} className="ck" style={{ margin: 0 }}>
                            <input
                              type="radio"
                              name={k}
                              checked={r[k] === val}
                              onChange={() => setR((s) => ({ ...s, [k]: val }))}
                              required
                            />
                            {rot}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  );
                })}
              </div>
            ))}
            <p className="tk-note" style={{ marginBottom: 14 }}>
              {respondidas} de {total} respondidas
            </p>
            <button className="btn btn-lim" type="submit" disabled={respondidas < total}>
              Ver o meu radar →
            </button>
          </form>

          {enviado ? (
            <>
              <LeadGate
                origem="radar-gestao"
                titulo="Veja o seu radar e as recomendações"
                chamada="Informe seus dados para liberar o gráfico, a nota de cada área e o que fazer primeiro."
                resultado={resultado}
                unlocked={liberado}
                onUnlock={() => setLiberado(true)}
              />
              {liberado ? (
                <div className="tk-box" id="resultado">
                  <div className="tk-kpi">
                    <div className="hot">
                      <small>Nota geral</small>
                      <b>{media} / 100</b>
                    </div>
                    <div>
                      <small>Área mais exposta</small>
                      <b style={{ fontSize: 20 }}>{menor?.nome}</b>
                    </div>
                  </div>
                  <div style={{ width: "100%", height: 340 }}>
                    <ResponsiveContainer>
                      <RadarChart data={notas} outerRadius="72%">
                        <PolarGrid stroke="#dcd9cb" />
                        <PolarAngleAxis dataKey="nome" tick={{ fill: "#16303f", fontSize: 13 }} />
                        <PolarRadiusAxis
                          angle={90}
                          domain={[0, 100]}
                          tick={{ fill: "#5b6f7b", fontSize: 11 }}
                        />
                        <Radar
                          name="Nota"
                          dataKey="nota"
                          stroke="#123047"
                          fill="#C4D82E"
                          fillOpacity={0.55}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <table style={{ marginTop: 14 }}>
                    <thead>
                      <tr>
                        <th>Área</th>
                        <th className="num">Nota</th>
                        <th>O que fazer primeiro</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PILARES.map((p) => {
                        const n = notas.find((x) => x.id === p.id)?.nota ?? 0;
                        return (
                          <tr key={p.id}>
                            <td>{p.nome}</td>
                            <td className="num">{n}</td>
                            <td>
                              {n >= 85
                                ? "Muito bem. Mantenha a rotina e revise a cada trimestre."
                                : p.dica}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <Disclaimer>
                    Autoavaliação para orientar prioridades, baseada nas suas respostas. Não é
                    auditoria nem laudo. Cada resposta vale 0 (não), 1 (em parte) ou 2 (sim); a nota
                    de cada área vai de 0 a 100.
                  </Disclaimer>
                </div>
              ) : null}
              {liberado ? (
                <Bridge
                  origem="radar-gestao"
                  titulo={
                    menor?.id === "seg"
                      ? "Segurança e compliance é o seu ponto mais exposto"
                      : "Quer saber como está a sua segurança e saúde ocupacional?"
                  }
                  texto="A Venge faz um diagnóstico gratuito de SST: o que está em dia, o que está vencido e o que a fiscalização cobraria primeiro."
                />
              ) : null}
            </>
          ) : null}
        </div>
      </section>
    </SiteLayout>
  );
}
