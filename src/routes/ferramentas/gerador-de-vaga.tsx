import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";
import { COMPETENCIAS, gerarVaga } from "@/site/tools/calc";
import { Bridge, Disclaimer, LeadGate, ToolStyles, gt } from "@/site/tools/kit";

export const Route = createFileRoute("/ferramentas/gerador-de-vaga")({
  head: () =>
    pageHead({
      title: "Gerador gratuito de anúncio de vaga e roteiro de entrevista | Venge",
      description:
        "Preencha os dados da vaga e receba um anúncio pronto, um roteiro de entrevista por competências e o checklist de contratação com exame admissional.",
      path: "/ferramentas/gerador-de-vaga",
      jsonLd: breadcrumb([
        ["Início", "/"],
        ["Ferramentas gratuitas", "/ferramentas"],
        ["Gerador de vaga e roteiro de entrevista", "/ferramentas/gerador-de-vaga"],
      ]),
    }),
  component: Page,
});

const NIVEIS = ["", "Júnior", "Pleno", "Sênior", "Operacional", "Liderança"];
const REGIMES = ["CLT", "Estágio", "Temporário", "PJ"];

function Page() {
  const [v, setV] = useState({
    empresa: "",
    sobre: "",
    cargo: "",
    nivel: "",
    area: "",
    cidade: "",
    regime: "CLT",
    jornada: "",
    faixa: "",
    atividades: "",
    requisitos: "",
    diferenciais: "",
    beneficios: "",
  });
  const [comp, setComp] = useState<string[]>(["Responsabilidade", "Organização"]);
  const [pronto, setPronto] = useState(false);
  const [liberado, setLiberado] = useState(false);
  const [copiado, setCopiado] = useState("");
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (c: string) =>
    setComp((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));
  const out = gerarVaga({ ...v, competencias: comp });
  const resultado = { cargo: v.cargo.slice(0, 80), regime: v.regime, competencias: comp.length };

  const copiar = async (k: string, t: string) => {
    try {
      await navigator.clipboard.writeText(t);
      setCopiado(k);
      setTimeout(() => setCopiado(""), 1800);
    } catch {
      setCopiado("");
    }
  };
  const bloco = (k: string, titulo: string, t: string) => (
    <div style={{ marginBottom: 24 }}>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 8 }}>
        <h3 style={{ fontSize: 20 }}>{titulo}</h3>
        <button
          className="btn btn-pet noprint"
          style={{ padding: "8px 18px", fontSize: 14 }}
          type="button"
          onClick={() => copiar(k, t)}
        >
          {copiado === k ? "Copiado!" : "Copiar"}
        </button>
      </div>
      <pre className="out">{t}</pre>
    </div>
  );

  return (
    <SiteLayout>
      <ToolStyles />
      <PageHero
        crumbs={[["Início", "/"], ["Ferramentas gratuitas", "/ferramentas"], ["Gerador de vaga"]]}
        h1="Anúncio de vaga e roteiro de entrevista em minutos"
        lead="Responda sobre a vaga e receba o anúncio pronto, o roteiro de entrevista por competências e o checklist de contratação."
      />
      <section className="pg tk">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPronto(true);
              gt("calculo_ferramenta", { origem: "gerador-vaga" });
            }}
          >
            <div className="tk-grid">
              <div>
                <label htmlFor="emp">Nome da empresa</label>
                <input id="emp" required value={v.empresa} onChange={set("empresa")} />
              </div>
              <div>
                <label htmlFor="cid">Cidade</label>
                <input id="cid" value={v.cidade} onChange={set("cidade")} />
              </div>
              <div>
                <label htmlFor="car">Cargo</label>
                <input
                  id="car"
                  required
                  value={v.cargo}
                  onChange={set("cargo")}
                  placeholder="Ex.: Auxiliar administrativo"
                />
              </div>
              <div>
                <label htmlFor="niv">Nível</label>
                <select id="niv" value={v.nivel} onChange={set("nivel")}>
                  {NIVEIS.map((o) => (
                    <option key={o} value={o}>
                      {o || "Não informar"}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="reg">Tipo de contratação</label>
                <select id="reg" value={v.regime} onChange={set("regime")}>
                  {REGIMES.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="jor">Jornada</label>
                <input
                  id="jor"
                  value={v.jornada}
                  onChange={set("jornada")}
                  placeholder="Ex.: 44h semanais, segunda a sexta"
                />
              </div>
              <div>
                <label htmlFor="fai">Remuneração (opcional)</label>
                <input
                  id="fai"
                  value={v.faixa}
                  onChange={set("faixa")}
                  placeholder="Ex.: R$ 2.500 a R$ 3.000"
                />
              </div>
            </div>
            <label htmlFor="sob">Sobre a empresa (opcional)</label>
            <textarea
              id="sob"
              value={v.sobre}
              onChange={set("sobre")}
              placeholder="Duas ou três frases sobre o que a empresa faz."
            />
            <label htmlFor="ati">O que a pessoa vai fazer (uma atividade por linha)</label>
            <textarea
              id="ati"
              required
              value={v.atividades}
              onChange={set("atividades")}
              placeholder={"Atender clientes no balcão\nEmitir notas fiscais\nControlar o estoque"}
            />
            <label htmlFor="req">O que ela precisa ter (um item por linha)</label>
            <textarea
              id="req"
              value={v.requisitos}
              onChange={set("requisitos")}
              placeholder={"Ensino médio completo\nExperiência com atendimento"}
            />
            <label htmlFor="dif">Diferenciais (um por linha)</label>
            <textarea id="dif" value={v.diferenciais} onChange={set("diferenciais")} />
            <label htmlFor="ben">Benefícios (um por linha)</label>
            <textarea
              id="ben"
              value={v.beneficios}
              onChange={set("beneficios")}
              placeholder={"Vale-refeição\nVale-transporte\nPlano de saúde"}
            />
            <label>O que avaliar na entrevista</label>
            <div className="tk-grid">
              {Object.keys(COMPETENCIAS).map((c) => (
                <label key={c} className="ck">
                  <input type="checkbox" checked={comp.includes(c)} onChange={() => toggle(c)} />
                  {c}
                </label>
              ))}
            </div>
            <button className="btn btn-lim" type="submit">
              Gerar →
            </button>
          </form>

          {pronto ? (
            <>
              <LeadGate
                origem="gerador-vaga"
                titulo="Receba o anúncio, o roteiro e o checklist"
                chamada="Informe seus dados para liberar os três materiais, prontos para copiar."
                resultado={resultado}
                unlocked={liberado}
                onUnlock={() => setLiberado(true)}
              />
              {liberado ? (
                <div className="tk-box" id="resultado">
                  {bloco("anuncio", "Anúncio da vaga", out.anuncio)}
                  {bloco("roteiro", "Roteiro de entrevista", out.roteiro)}
                  {bloco("checklist", "Checklist de contratação", out.checklist)}
                  <Disclaimer>
                    Rascunho montado a partir das suas respostas: leia, ajuste e adapte à realidade
                    da vaga antes de publicar. Não é aconselhamento jurídico.
                  </Disclaimer>
                </div>
              ) : null}
              {liberado ? (
                <Bridge
                  origem="gerador-vaga"
                  titulo="Contratou? O exame admissional vem antes do primeiro dia"
                  texto="A Venge faz o ASO admissional e os exames da função, com resultado rápido, para a contratação não travar."
                />
              ) : null}
            </>
          ) : null}
        </div>
      </section>
    </SiteLayout>
  );
}
