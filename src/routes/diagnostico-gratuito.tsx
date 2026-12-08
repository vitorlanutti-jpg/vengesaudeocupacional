import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { LeadForm } from "@/site/LeadForm";
import { breadcrumb, pageHead } from "@/site/seo";

const STEPS = [
  ["01", "Você conta o básico", "Nome, empresa, número de funcionários e a sua maior dor, em menos de um minuto."],
  ["02", "A conversa abre no WhatsApp", "A mensagem já vai pronta, com as suas informações e a página de origem."],
  ["03", "A Venge aponta o que falta", "Retorno em até 24 horas, com o que está pendente em PGR, PCMSO, exames, treinamentos e eSocial SST."],
];

export const Route = createFileRoute("/diagnostico-gratuito")({
  head: () =>
    pageHead({
      title: "Diagnóstico gratuito de SST para a sua empresa | Venge, Presidente Prudente",
      description: "Descubra o que falta na sua empresa em PGR, PCMSO, exames, treinamentos e eSocial SST. Diagnóstico gratuito, sem compromisso, pelo WhatsApp.",
      path: "/diagnostico-gratuito",
      jsonLd: breadcrumb([["Início", "/"], ["Diagnóstico gratuito", "/diagnostico-gratuito"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Diagnóstico gratuito"]]}
        h1="Diagnóstico gratuito de SST para a sua empresa"
        lead="Descubra o que está pendente antes que a fiscalização descubra. Sem compromisso."
      />
      <section className="pg dark" style={{ padding: "64px 0" }}>
        <div className="wrap contact">
          <div className="info contact-card">
            <div className="kicker">Como funciona</div>
            {STEPS.map(([n, t, d]) => (
              <p key={n}>
                <b>{n}. {t}.</b> {d}
              </p>
            ))}
            <p>Prefere um passo a passo próprio? Use o <a href="/checklist" style={{ textDecoration: "underline" }}>checklist gratuito</a> para ver as obrigações que se aplicam ao seu negócio.</p>
          </div>
          <LeadForm source="/diagnostico-gratuito" />
        </div>
      </section>
    </SiteLayout>
  ),
});
