import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/site/Layout";
import { waLink } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

type Item = { t: string; d: string; to?: string; params?: { slug: string } };

const RAMOS = ["Comércio ou serviços", "Indústria", "Agronegócio", "Construção civil", "Transportes e logística"];
const PORTES = ["Sem empregados (só eu ou MEI sem funcionário)", "1 a 19 empregados", "20 ou mais empregados"];
const RISCOS: Array<[string, string]> = [
  ["altura", "Trabalho em altura (acima de 2 metros)"],
  ["eletric", "Serviços com eletricidade"],
  ["maq", "Máquinas e equipamentos"],
  ["confinado", "Espaços confinados, silos ou tanques"],
  ["ruido", "Ruído forte ou agentes químicos"],
  ["emp", "Empilhadeira ou movimentação de cargas"],
];

function build(ramo: string, porte: string, riscos: string[]): Item[] {
  if (porte === PORTES[0]) {
    return [
      { t: "Sem empregados, as obrigações de SST como empregador em regra não se aplicam", d: "Elas passam a valer quando você contratar. Veja o checklist de empresa nova antes da primeira contratação.", to: "/blog/$slug", params: { slug: "abri-uma-empresa-em-prudente-checklist-de-sst-para-os-primeiros-90-dias" } },
    ];
  }
  const out: Item[] = [
    { t: "PGR: gerenciamento de riscos (NR-1)", d: "Inventário de riscos e plano de ação. A NR-1 traz tratamento diferenciado para MEI, ME e EPP em situações específicas.", to: "/servicos/$slug", params: { slug: "pgr" } },
    { t: "PCMSO e ASO (NR-7)", d: "Programa de controle médico e ASO admissional, periódico, de retorno, de mudança de risco e demissional.", to: "/servicos/$slug", params: { slug: "pcmso-e-exames-ocupacionais" } },
    { t: "Eventos de SST no eSocial", d: "S-2210, S-2220 e S-2240 enviados nos prazos.", to: "/servicos/$slug", params: { slug: "esocial-sst" } },
    { t: "EPI: entrega com registro e treinamento (NR-6)", d: "Ficha de entrega assinada e orientação para o uso correto.", to: "/servicos/$slug", params: { slug: "treinamentos-nr" } },
    { t: "Comissão de prevenção ou designado (NR-5)", d: "Confira se a sua empresa precisa de CIPA ou de um designado, conforme o grau de risco e o número de empregados." },
  ];
  if (riscos.includes("altura")) out.push({ t: "Treinamento de NR-35", d: "Inicial de no mínimo 8 horas antes da atividade e reciclagem a cada 2 anos.", to: "/blog/$slug", params: { slug: "treinamento-nr-35-carga-horaria-validade-e-o-que-a-fiscalizacao-cobra" } });
  if (riscos.includes("eletric")) out.push({ t: "Treinamento de NR-10", d: "Para quem trabalha com instalações e serviços em eletricidade.", to: "/servicos/$slug", params: { slug: "treinamentos-nr" } });
  if (riscos.includes("maq")) out.push({ t: "Segurança em máquinas (NR-12)", d: "Proteções, procedimentos de operação e treinamento de quem opera.", to: "/servicos/$slug", params: { slug: "treinamentos-nr" } });
  if (riscos.includes("confinado")) out.push({ t: "Treinamento de NR-33", d: "Para quem entra em espaço confinado, silo ou tanque, com procedimentos de entrada.", to: "/servicos/$slug", params: { slug: "treinamentos-nr" } });
  if (riscos.includes("ruido")) out.push({ t: "LTCAT, LTIP e exames complementares", d: "Avaliação do ambiente para PPP e adicionais, e exames como a audiometria.", to: "/servicos/$slug", params: { slug: "ltcat-e-ltip" } });
  if (riscos.includes("emp")) out.push({ t: "Treinamento e autorização para operar (NR-11)", d: "Operador de empilhadeira precisa de capacitação e autorização formal.", to: "/segmentos/$slug", params: { slug: "transportes-e-logistica" } });
  if (ramo === RAMOS[3]) out.push({ t: "PGR da obra (NR-18)", d: "Na construção civil o gerenciamento de riscos da obra é feito pelo PGR.", to: "/segmentos/$slug", params: { slug: "construcao-civil" } });
  if (ramo === RAMOS[2]) out.push({ t: "Gerenciamento de riscos rural (NR-31)", d: "Trabalho rural tem norma própria, com riscos de máquinas, agrotóxicos e silos.", to: "/segmentos/$slug", params: { slug: "agronegocio" } });
  return out;
}

export const Route = createFileRoute("/checklist")({
  head: () =>
    pageHead({
      title: "Checklist gratuito: o que a sua empresa precisa em SST | Venge",
      description: "Responda três perguntas e veja as obrigações de segurança e saúde ocupacional que se aplicam à sua empresa: PGR, PCMSO, eSocial, NRs e laudos.",
      path: "/checklist",
      jsonLd: breadcrumb([["Início", "/"], ["Checklist gratuito", "/checklist"]]),
    }),
  component: Page,
});

function Page() {
  const [ramo, setRamo] = useState<string>(RAMOS[0] ?? "");
  const [porte, setPorte] = useState<string>(PORTES[1] ?? "");
  const [riscos, setRiscos] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const items = build(ramo, porte, riscos);
  const toggle = (k: string) => setRiscos((r) => (r.includes(k) ? r.filter((x) => x !== k) : [...r, k]));
  const wa = waLink(
    `Olá! Fiz o checklist do site. Ramo: ${ramo}. Porte: ${porte}. Riscos: ${riscos.length ? riscos.join(", ") : "nenhum marcado"}. Quero o diagnóstico gratuito. (Origem: /checklist)`,
  );
  const gt = (name: string) => {
    const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    g?.("event", name, { page_path: "/checklist" });
  };
  return (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Checklist gratuito"]]}
        h1="Descubra o que a sua empresa precisa em SST"
        lead="Responda três perguntas e veja as obrigações que costumam se aplicar ao seu negócio. É uma orientação inicial, não substitui o diagnóstico."
      />
      <section className="pg">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="blk">
            <h2>1. Qual o ramo da empresa?</h2>
            {RAMOS.map((o) => (
              <label key={o} style={{ display: "block", margin: "6px 0" }}>
                <input type="radio" name="ramo" checked={ramo === o} onChange={() => { setRamo(o); setDone(false); }} /> {o}
              </label>
            ))}
          </div>
          <div className="blk">
            <h2>2. Quantos empregados?</h2>
            {PORTES.map((o) => (
              <label key={o} style={{ display: "block", margin: "6px 0" }}>
                <input type="radio" name="porte" checked={porte === o} onChange={() => { setPorte(o); setDone(false); }} /> {o}
              </label>
            ))}
          </div>
          <div className="blk">
            <h2>3. O que existe na operação? (marque os que se aplicam)</h2>
            {RISCOS.map(([k, label]) => (
              <label key={k} style={{ display: "block", margin: "6px 0" }}>
                <input type="checkbox" checked={riscos.includes(k)} onChange={() => { toggle(k); setDone(false); }} /> {label}
              </label>
            ))}
            <button className="btn btn-lim" style={{ marginTop: 18 }} onClick={() => { setDone(true); gt("checklist_resultado"); }}>
              Ver o que se aplica →
            </button>
          </div>
          {done && (
            <div className="blk">
              <h2>O que costuma se aplicar à sua empresa</h2>
              <ul>
                {items.map((i) => (
                  <li key={i.t}>
                    <strong>{i.t}.</strong> {i.d}{" "}
                    {i.to && (
                      <Link to={i.to} params={i.params as never} style={{ textDecoration: "underline" }}>
                        Saiba mais
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <p>Este checklist é uma orientação inicial. O que de fato se aplica depende do grau de risco, das funções e do ambiente de cada empresa.</p>
              <a className="btn btn-lim" href={wa} target="_blank" rel="noopener" onClick={() => gt("click_whatsapp_checklist")}>
                Receber meu diagnóstico gratuito →
              </a>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
