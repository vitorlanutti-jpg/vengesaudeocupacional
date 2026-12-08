import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { CHECKOUT_URL, RESPONSE_TIME, waLink } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

const INCLUDES = [
  "Diagnóstico em 10 minutos do que se aplica ao seu negócio",
  "Checklist de segurança por tipo de negócio",
  "Ficha de EPI e modelo de ordem de serviço",
  "Selo “Empresa assessorada” para imprimir e colocar na parede",
  "Transmissão dos eventos de SST no eSocial e alertas de prazos",
  "Tira-dúvidas mensal, com resposta em até 2 dias úteis",
  "Aviso quando uma norma que afeta o seu porte mudar",
];
const NOT = [
  "PGR, PCMSO, LTCAT, LTIP e demais documentos exigidos por lei: a Venge elabora à parte, quando o seu negócio precisar",
  "Exames ocupacionais e treinamentos de NR: contratados separadamente",
];
const COMPARE: Array<[string, string, string]> = [
  ["Diagnóstico do que se aplica ao negócio", "Incluído", "Incluído"],
  ["Checklists, ficha de EPI e modelo de ordem de serviço", "Incluído", "Conforme o escopo"],
  ["Alertas de prazo e aviso de mudança de norma", "Incluído", "Conforme o escopo"],
  ["Transmissão dos eventos de SST no eSocial", "Incluído", "Conforme o escopo"],
  ["PGR, PCMSO, LTCAT e LTIP", "Não incluído", "Elaborados por orçamento"],
  ["Exames ocupacionais e treinamentos de NR", "Não incluído", "Contratados por orçamento"],
  ["Valor", "R$ 59,90 por mês", "Sob orçamento"],
];
const FAQ = [
  ["A Venge Essencial substitui o PGR e o PCMSO?", "Não. Ela organiza a sua rotina, avisa prazos e tira dúvidas. Os documentos exigidos por lei são elaborados à parte, quando o seu negócio precisar."],
  ["Posso cancelar quando quiser?", "Sim. A assinatura é mensal e pode ser cancelada a qualquer momento."],
  ["Para quem é o Essencial?", "Para MEI, microempresas e pequenas empresas que querem uma rotina de SST organizada, com custo previsível."],
  ["Qual a diferença entre o Essencial e os serviços completos?", "O Essencial organiza a rotina, avisa prazos e tira dúvidas por R$ 59,90 ao mês. Os documentos exigidos por lei, os exames e os treinamentos são contratados à parte, por orçamento."],
  ["Como assino e pago?", CHECKOUT_URL.length > 0 ? "A contratação é online, pelo botão de assinatura desta página." : "Por enquanto, a contratação é feita pelo WhatsApp. Chame a equipe e combinamos a forma de pagamento."],
];

export const Route = createFileRoute("/venge-essencial")({
  head: () =>
    pageHead({
      title: "Venge Essencial: consultoria de SST por R$ 59,90/mês | Presidente Prudente",
      description:
        "Assinatura mensal de consultoria preventiva em SST para MEI, micro e pequenas empresas: diagnóstico, checklists, alertas de prazo e eSocial. R$ 59,90 por mês.",
      path: "/venge-essencial",
      jsonLd: [
        breadcrumb([["Início", "/"], ["Venge Essencial", "/venge-essencial"]]),
        {
          "@type": "FAQPage",
          mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        },
      ],
    }),
  component: Page,
});

function Page() {
  const wa = waLink("Olá! Quero assinar o Venge Essencial (página /venge-essencial).");
  // Com CHECKOUT_URL preenchido (content.ts), os botões levam ao pagamento online; vazio, seguem pelo WhatsApp.
  const checkout = CHECKOUT_URL.length > 0;
  const href = checkout ? CHECKOUT_URL : wa;
  return (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Venge Essencial"]]}
        h1="Venge Essencial: consultoria preventiva no seu bolso"
        lead="Para MEI, micro e pequenas empresas que querem a rotina de SST organizada, com prazos sob controle e dúvidas respondidas, por menos de R$ 2 por dia."
      >
        <a className="btn btn-lim" href={href} target="_blank" rel="noopener">
          {checkout ? "Assinar o Essencial →" : "Quero assinar o Essencial →"}
        </a>
      </PageHero>
      <section className="pg">
        <div className="wrap cols">
          <div>
            <div className="blk">
              <h2>O que está incluído</h2>
              <ul>
                {INCLUDES.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div className="blk warn">
              <h2>O que não está incluído</h2>
              <ul>
                {NOT.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p style={{ marginTop: 16 }}>
                A Venge Essencial é consultoria preventiva e organização. Precisa dos documentos? Veja os{" "}
                <Link to="/servicos" style={{ textDecoration: "underline" }}>
                  serviços completos
                </Link>
                .
              </p>
            </div>
            <div className="blk">
              <h2>Essencial x serviços completos</h2>
              <table>
                <thead>
                  <tr><th></th><th>Essencial</th><th>Serviços completos</th></tr>
                </thead>
                <tbody>
                  {COMPARE.map(([a, b, c]) => (
                    <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="blk">
              <h2>Perguntas frequentes</h2>
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="side" style={{ textAlign: "center" }}>
            <span className="tag" style={{ display: "inline-block", background: "var(--lim)", color: "var(--pet)", fontWeight: 700, fontSize: 12.5, letterSpacing: ".14em", textTransform: "uppercase", padding: "6px 14px", borderRadius: 999 }}>
              Assinatura mensal
            </span>
            <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-.03em", margin: "20px 0 4px", lineHeight: 1 }}>
              R$ 59,90<small style={{ fontSize: 18, fontWeight: 500, opacity: 0.7 }}> /mês</small>
            </div>
            <p>Menos de R$ 2 por dia. Cancele quando quiser.</p>
            {!checkout && <p style={{ fontSize: 14, opacity: 0.8 }}>Contratação pelo WhatsApp, com retorno em até {RESPONSE_TIME}.</p>}
            <a className="btn btn-lim" href={href} target="_blank" rel="noopener">
              {checkout ? "Assinar agora" : "Começar agora"}
            </a>
            <Link className="btn btn-out" to="/contato">
              Falar com um consultor
            </Link>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
