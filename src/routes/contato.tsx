import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { LeadForm } from "@/site/LeadForm";
import { ADDRESS_LINE, INSTAGRAM, MAP_EMBED, MAP_LINK, PHONE_DISPLAY, PHONE_TEL } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/contato")({
  head: () =>
    pageHead({
      title: "Contato e diagnóstico gratuito | Venge Saúde Ocupacional em Presidente Prudente",
      description:
        "Fale com a Venge: endereço, mapa, telefone e WhatsApp. Peça seu diagnóstico gratuito de SST em Presidente Prudente e Oeste Paulista.",
      path: "/contato",
      jsonLd: breadcrumb([["Início", "/"], ["Contato", "/contato"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Contato"]]}
        h1="Peça seu diagnóstico gratuito"
        lead="Preencha o formulário e a conversa abre no WhatsApp já com as suas informações. Sem compromisso."
      />
      <section className="pg dark" style={{ padding: "64px 0" }}>
        <div className="wrap contact">
          <div className="info contact-card">
            <div className="kicker">Fale com a Venge</div>
            <p><b>WhatsApp e telefone:</b> <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
            <p><b>Endereço:</b> {ADDRESS_LINE}</p>
            <p><b>Atendimento:</b> horário comercial. Respostas pelo WhatsApp, no mesmo dia útil na maioria dos casos.</p>
            <p><b>Região atendida:</b> Presidente Prudente e todo o Oeste Paulista</p>
            <p>
              <b>Instagram:</b>{" "}
              <a href={INSTAGRAM} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>@vengesaudeocupacional</a>
            </p>
            <div className="mapbox">
              <iframe title="Mapa da Venge em Presidente Prudente" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <p style={{ marginTop: 12 }}>
              <a href={MAP_LINK} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>Abrir rota no Google Maps</a>
            </p>
          </div>
          <LeadForm source="/contato" />
        </div>
      </section>
    </SiteLayout>
  ),
});
