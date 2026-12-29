import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { SiteLayout } from "@/site/Layout";
import { waLink } from "@/site/content";
import { pageHead } from "@/site/seo";

type Q = { id: string; q: string; hint: string; why: string; okOpt?: string };

// Cada pergunta é uma obrigação real de SST. "Sim" é a única resposta que fecha a lacuna
// (ou a opção okOpt, quando existe, como "não houve acidente").
const QUESTIONS: Q[] = [
  { id: "pgr", q: "A empresa tem o PGR (NR-1) atualizado, com inventário de riscos e plano de ação?", hint: "É o documento-base da segurança do trabalho.", why: "Sem PGR a empresa não tem inventário de riscos nem plano de ação, e PCMSO e laudos ficam sem referência. A NR-1 traz regras simplificadas para MEI, ME e EPP em alguns casos." },
  { id: "pcmso", q: "Existe PCMSO (NR-7) em vigor, cobrindo todos os cargos da empresa?", hint: "É o programa que define quais exames cada função faz.", why: "O PCMSO define os exames de cada função. Sem ele, os ASO não têm base e o evento S-2220 do eSocial fica sem sustentação." },
  { id: "adm", q: "Todo funcionário fez o exame admissional ANTES de começar a trabalhar, e o ASO está arquivado?", hint: "Vale para todos os que estão na empresa hoje.", why: "O trabalhador não deve começar a trabalhar sem o ASO admissional. Sem ele, a empresa não consegue comprovar a aptidão da pessoa para a função." },
  { id: "per", q: "Nenhum funcionário está com o exame periódico vencido?", hint: "A data de cada um é definida pelo PCMSO.", why: "ASO vencido deixa o trabalhador sem aptidão comprovada para a função, e o controle das datas é responsabilidade da empresa." },
  { id: "esocial", q: "A empresa envia os eventos de SST no eSocial (S-2220 de exames e S-2240 de condições de trabalho)?", hint: "Não basta ter o exame: ele precisa ser enviado no prazo.", why: "Esses eventos informam ao governo os exames e a exposição a riscos. Omissão e atraso podem gerar autuação." },
  { id: "trein", q: "Quem trabalha em altura, com eletricidade, máquinas ou empilhadeira tem o treinamento da NR com certificado válido?", hint: "NR-35, NR-10, NR-12, NR-11 e outras, conforme a função. Se a empresa não tem essas atividades, marque Sim.", why: "Essas funções exigem treinamento com certificado e reciclagem. Sem ele, em caso de acidente a empresa tem pouca defesa." },
  { id: "epi", q: "Cada funcionário que usa EPI assinou a ficha de entrega, e os EPIs têm CA válido?", hint: "A ficha é o registro de entrega exigido pela NR-6.", why: "Sem a ficha assinada, a empresa não prova que entregou o EPI. Em ação trabalhista ou acidente, essa prova é central." },
  { id: "cipa", q: "A empresa tem CIPA ou um designado de CIPA formalizado, conforme o número de empregados (NR-5)?", hint: "Se a NR-5 não exige para o seu caso, marque Sim.", why: "Dependendo do número de empregados e do grau de risco, a empresa precisa de CIPA ou de um designado formalizado. Algumas empresas de baixo risco têm regras simplificadas." },
  { id: "cat", q: "Todo acidente de trabalho já teve a CAT emitida até o 1º dia útil seguinte?", hint: "Vale também para acidente de trajeto.", why: "A CAT deve ser emitida até o primeiro dia útil seguinte ao acidente. O atraso gera multa e pode prejudicar o benefício do trabalhador.", okOpt: "Nunca houve acidente" },
  { id: "fap", q: "Alguém já conferiu o RAT e o FAP que a empresa paga na folha, para ver se estão corretos?", hint: "É a alíquota de acidente de trabalho cobrada junto com o INSS.", why: "O FAP pode aumentar ou reduzir a alíquota do RAT. Quem nunca conferiu pode estar pagando mais do que deveria, e existe prazo para contestar." },
];

const SIZES = ["1 a 5", "6 a 19", "20 a 49", "50 a 99", "100 ou mais"];

const gt = (name: string, extra?: Record<string, unknown>) => {
  const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  g?.("event", name, { page_path: "/conformidade", ...extra });
};

export const Route = createFileRoute("/conformidade")({
  head: () => {
    const h = pageHead({
      title: "Sua empresa está em dia com a segurança do trabalho? Teste de 2 minutos | Venge",
      description: "Responda 10 perguntas sobre as obrigações mínimas de segurança do trabalho e veja onde a sua empresa está exposta. Gratuito.",
      path: "/conformidade",
    });
    return { ...h, meta: [...h.meta, { name: "robots", content: "noindex, follow" }] };
  },
  component: Page,
});

function Page() {
  const [step, setStep] = useState<"intro" | "quiz" | "result" | "none">("intro");
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Record<string, string>>({});
  const [origin, setOrigin] = useState("video");
  const [f, setF] = useState({ n: "", e: "", q: SIZES[0] ?? "" });

  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      setOrigin(p.get("utm_source") || p.get("origem") || "video");
    } catch {
      /* ignore */
    }
  }, []);

  const q = QUESTIONS[i];
  const gaps = QUESTIONS.filter((x) => {
    const a = ans[x.id];
    return a !== "ok" && a !== undefined;
  });
  const answer = (v: "ok" | "no" | "dk") => {
    if (!q) return;
    const next = { ...ans, [q.id]: v };
    setAns(next);
    if (i + 1 >= QUESTIONS.length) {
      setStep("result");
      gt("conformidade_resultado", { pendencias: QUESTIONS.filter((x) => next[x.id] !== "ok").length });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else setI(i + 1);
  };

  const n = gaps.length;
  const level = n === 0 ? "Sem pendências nos itens básicos" : n <= 3 ? "Atenção: há lacunas a corrigir" : n <= 7 ? "Risco alto de autuação" : "Risco crítico de autuação";
  const list = gaps.map((x) => `- ${x.q.replace(/\?$/, "")} (${ans[x.id] === "dk" ? "não sei" : "não"})`).join("\n");

  const send = (ev: FormEvent) => {
    ev.preventDefault();
    const msg =
      `Olá! Sou ${f.n.trim()}, da empresa ${f.e.trim()} (${f.q} funcionários). Fiz o teste de conformidade em SST e ficaram ${n} pendência(s):\n${list}\n\nQuero o diagnóstico gratuito. (Origem: ${origin} /conformidade)`;
    gt("conformidade_whatsapp", { pendencias: n });
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <SiteLayout>
      <section className="cf">
        <div className="cfw">
          {step === "intro" && (
            <div className="cfc">
              <p className="cfk">Teste gratuito · 2 minutos</p>
              <h1>Sua empresa está em dia com a segurança do trabalho?</h1>
              <p className="cfl">São 10 perguntas sobre as obrigações mínimas que a fiscalização cobra. No final você vê onde a empresa está exposta.</p>
              <button className="btn btn-lim" onClick={() => { setStep("quiz"); gt("conformidade_inicio"); }}>
                Começar o teste →
              </button>
              <button className="cfs" onClick={() => setStep("none")}>
                Minha empresa não tem funcionários registrados
              </button>
              <p className="cfn">Sem cadastro para começar. Nenhuma resposta é guardada neste site.</p>
            </div>
          )}

          {step === "none" && (
            <div className="cfc">
              <h1>Sem empregados, a maior parte das obrigações não se aplica</h1>
              <p className="cfl">As obrigações de SST como empregador, como PGR, PCMSO e eSocial SST, passam a valer quando você contrata o primeiro funcionário. Quem planeja contratar pode se antecipar.</p>
              <Link className="btn btn-lim" to="/blog/$slug" params={{ slug: "abri-uma-empresa-em-prudente-checklist-de-sst-para-os-primeiros-90-dias" }}>
                Ver o checklist de empresa nova →
              </Link>
              <button className="cfs" onClick={() => setStep("intro")}>Voltar</button>
            </div>
          )}

          {step === "quiz" && q && (
            <div className="cfc">
              <div className="cfp">
                <div style={{ width: `${(i / QUESTIONS.length) * 100}%` }} />
              </div>
              <p className="cfk">Pergunta {i + 1} de {QUESTIONS.length}</p>
              <h2 className="cfq">{q.q}</h2>
              <p className="cfh">{q.hint}</p>
              <div className="cfo">
                <button className="cfy" onClick={() => answer("ok")}>{q.okOpt ?? "Sim"}</button>
                <button className="cfno" onClick={() => answer("no")}>Não</button>
                <button className="cfdk" onClick={() => answer("dk")}>Não sei</button>
              </div>
              {i > 0 && (
                <button className="cfs" onClick={() => setI(i - 1)}>← Voltar</button>
              )}
            </div>
          )}

          {step === "result" && (
            <div className="cfr">
              <p className="cfk">Seu resultado</p>
              <h1>{n === 0 ? "Parabéns: nenhuma pendência nos itens básicos" : `${n} de ${QUESTIONS.length} itens estão pendentes`}</h1>
              <p className={`cfb ${n === 0 ? "g" : n <= 3 ? "y" : "r"}`}>{level}</p>
              {n > 0 && (
                <ul className="cfg">
                  {gaps.map((x) => (
                    <li key={x.id}>
                      <strong>{x.q}</strong>
                      <span>{ans[x.id] === "dk" ? "Você respondeu: não sei" : "Você respondeu: não"}</span>
                      <p>{x.why}</p>
                    </li>
                  ))}
                </ul>
              )}
              <p className="cfn" style={{ textAlign: "left" }}>
                Este teste cobre só os itens mínimos. O que de fato se aplica depende do grau de risco, das funções e do porte da empresa, e algumas empresas pequenas têm regras simplificadas.
              </p>
              <div className="cfform">
                <h2>{n === 0 ? "Quer conferir o resto com a Venge?" : "Quer corrigir isso? Receba o diagnóstico gratuito"}</h2>
                <p>Retorno em até 24 horas. A conversa abre no WhatsApp já com o seu resultado.</p>
                <form onSubmit={send}>
                  <label htmlFor="cn">Seu nome</label>
                  <input id="cn" required value={f.n} onChange={(e) => setF({ ...f, n: e.target.value })} placeholder="Como podemos te chamar?" />
                  <label htmlFor="ce">Empresa</label>
                  <input id="ce" required value={f.e} onChange={(e) => setF({ ...f, e: e.target.value })} placeholder="Nome da empresa" />
                  <label htmlFor="cq">Número de funcionários</label>
                  <select id="cq" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })}>
                    {SIZES.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <button className="btn btn-lim" type="submit">Enviar pelo WhatsApp →</button>
                  <p className="fine">
                    Ao enviar, você abre o WhatsApp com a mensagem pronta. Nenhum dado é guardado neste site. Veja os <Link to="/termos" style={{ textDecoration: "underline" }}>termos</Link> e a <Link to="/privacidade" style={{ textDecoration: "underline" }}>política de privacidade</Link>.
                  </p>
                </form>
              </div>
              <button className="cfs" onClick={() => { setAns({}); setI(0); setStep("quiz"); }}>Refazer o teste</button>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
