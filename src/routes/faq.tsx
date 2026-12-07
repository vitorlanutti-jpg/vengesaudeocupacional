import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { breadcrumb, pageHead } from "@/site/seo";

const FAQ = [
  { q: "O que é o PGR e quem precisa ter?", a: "O Programa de Gerenciamento de Riscos (NR-1) reúne o inventário de riscos e o plano de ação da empresa. Em regra, toda empresa com empregados precisa gerenciar riscos ocupacionais; a NR-1 prevê tratamento diferenciado para MEI, ME e EPP em situações específicas." },
  { q: "O que é o PCMSO?", a: "É o Programa de Controle Médico de Saúde Ocupacional (NR-7), coordenado por médico do trabalho. Define os exames de cada função com base nos riscos do PGR." },
  { q: "Quais exames ocupacionais existem?", a: "Admissional, periódico, de retorno ao trabalho, de mudança de risco e demissional. Cada um resulta em um ASO." },
  { q: "O ASO admissional precisa ser feito antes de o trabalhador começar?", a: "Sim. O exame admissional deve ser feito antes de o trabalhador assumir suas atividades." },
  { q: "O que é LTCAT?", a: "É o laudo técnico das condições ambientais do trabalho, com base na Lei 8.213/1991. Comprova a exposição a agentes nocivos e sustenta o PPP e a atividade especial." },
  { q: "LTCAT e LTIP são a mesma coisa?", a: "Não. O LTCAT tem finalidade previdenciária; o LTIP caracteriza insalubridade e periculosidade para fins de adicional trabalhista." },
  { q: "Quais eventos de SST vão para o eSocial?", a: "O S-2210 (acidente de trabalho), o S-2220 (monitoramento da saúde do trabalhador) e o S-2240 (condições ambientais do trabalho)." },
  { q: "O contador é responsável pelo eSocial SST?", a: "A responsabilidade legal é do empregador. O envio pode ser delegado, inclusive ao escritório contábil, desde que combinado em contrato." },
  { q: "Qual a validade do treinamento de NR-35?", a: "O treinamento inicial tem no mínimo 8 horas e o periódico é a cada 2 anos, também com no mínimo 8 horas." },
  { q: "Quais treinamentos de NR a Venge faz?", a: "NR-35, NR-33, NR-10, NR-12, NR-6 e outros, para a equipe da empresa, com certificado." },
  { q: "O que são FAP e RAT?", a: "O RAT é uma contribuição sobre a folha de 1%, 2% ou 3%, conforme o risco da atividade. O FAP é um multiplicador de 0,5 a 2,0 aplicado sobre ele, com base no histórico de acidentes e doenças da empresa." },
  { q: "Em quais cidades a Venge atende?", a: "Presidente Prudente, Pirapozinho, Regente Feijó, Martinópolis, Rancharia, Dracena, Adamantina e Osvaldo Cruz, com laudos, programas, exames e treinamentos." },
  { q: "Como funciona o diagnóstico gratuito?", a: "Você conta o básico da empresa (ramo, número de funcionários e o que já tem) e a Venge aponta o que está pendente, sem compromisso." },
  { q: "Como peço um orçamento?", a: "Pelo WhatsApp (18) 99188-3701 ou pelo formulário da página de contato." },
];

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead({
      title: "Perguntas frequentes sobre SST: PGR, PCMSO, LTCAT, eSocial e NR | Venge",
      description: "Respostas diretas sobre PGR, PCMSO, ASO, LTCAT, LTIP, eSocial SST, NR-35, FAP e RAT, e sobre o atendimento da Venge no Oeste Paulista.",
      path: "/faq",
      jsonLd: [
        breadcrumb([["Início", "/"], ["Perguntas frequentes", "/faq"]]),
        { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      ],
    }),
  component: () => (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Perguntas frequentes"]]} h1="Perguntas frequentes sobre SST" lead="Respostas diretas sobre as obrigações de segurança e saúde ocupacional da sua empresa." />
      <section className="pg">
        <div className="wrap">
          <div className="blk">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p>
            Não achou a sua dúvida? <Link to="/contato">Fale com a Venge</Link>.
          </p>
        </div>
      </section>
    </SiteLayout>
  ),
});
