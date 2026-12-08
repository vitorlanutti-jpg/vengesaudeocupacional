import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { ADDRESS_LINE, BRAND, PHONE_DISPLAY } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/termos")({
  head: () =>
    pageHead({
      title: "Termos de uso | Venge Saúde Ocupacional",
      description: "Termos de uso do site da Venge Saúde Ocupacional: finalidade das informações, formulários, links externos e contato.",
      path: "/termos",
      jsonLd: breadcrumb([["Início", "/"], ["Termos de uso", "/termos"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Termos de uso"]]} h1="Termos de uso" lead="Regras simples para o uso deste site. Última atualização: 7 de dezembro de 2026." />
      <section className="pg">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="blk">
            <h2>Quem somos</h2>
            <p>Este site é mantido pela {BRAND}, com sede em {ADDRESS_LINE}. Contato: {PHONE_DISPLAY}.</p>
          </div>
          <div className="blk">
            <h2>Finalidade das informações</h2>
            <p>O conteúdo do site (páginas de serviço, artigos, checklists e guias) tem caráter informativo. Ele não substitui a avaliação técnica de um profissional habilitado nem o diagnóstico da sua empresa. As normas mudam: confirme sempre a versão vigente antes de tomar decisões.</p>
          </div>
          <div className="blk">
            <h2>Formulários</h2>
            <p>Os formulários do site abrem uma conversa no WhatsApp com a mensagem preenchida por você. O site não guarda esses dados. O tratamento dos dados está descrito na <Link to="/privacidade" style={{ textDecoration: "underline" }}>política de privacidade</Link>.</p>
          </div>
          <div className="blk">
            <h2>Contratação de serviços</h2>
            <p>A contratação de serviços é feita por proposta própria, com escopo, prazo e valor combinados com a Venge. O que está descrito no site não é uma oferta vinculante, exceto onde houver preço publicado.</p>
          </div>
          <div className="blk">
            <h2>Propriedade intelectual</h2>
            <p>Textos, marca e materiais do site pertencem à Venge. Você pode compartilhar os links; a reprodução integral depende de autorização.</p>
          </div>
          <div className="blk">
            <h2>Links externos</h2>
            <p>O site pode apontar para páginas de terceiros, como órgãos públicos e redes sociais. A Venge não controla esses sites.</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  ),
});
