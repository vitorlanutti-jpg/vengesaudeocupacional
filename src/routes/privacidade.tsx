import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { ADDRESS_LINE, BRAND, PHONE_DISPLAY } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    ...pageHead({
      title: "Política de Privacidade (LGPD) | Venge Saúde Ocupacional",
      description: "Como a Venge Saúde Ocupacional trata os dados pessoais de quem visita o site e fala com a equipe, conforme a LGPD.",
      path: "/privacidade",
      jsonLd: breadcrumb([["Início", "/"], ["Privacidade", "/privacidade"]]),
    }),
  }),
  component: () => (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Política de privacidade"]]} h1="Política de privacidade" lead="Como tratamos os dados de quem visita este site e fala com a equipe, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)." />
      <section className="pg prose">
        <div className="wrap">
          <p><em style={{ color: "var(--mut)" }}>Última atualização: 6 de dezembro de 2026.</em></p>
          <h2>Quem somos</h2>
          <p>{BRAND}, com sede em {ADDRESS_LINE}. Contato para assuntos de privacidade: WhatsApp {PHONE_DISPLAY}.</p>
          <h2>Quais dados tratamos</h2>
          <p>Os dados que você informa ao pedir um diagnóstico ou falar com a equipe: nome, empresa, número de funcionários, ramo de atividade e as informações que você escrever na conversa pelo WhatsApp.</p>
          <p>Neste momento, o formulário do site não guarda esses dados: ele apenas monta uma mensagem e abre o WhatsApp. O que você envia passa a ser tratado na conversa de WhatsApp, que é operada pela Meta, conforme os termos dela.</p>
          <h2>Para que usamos</h2>
          <ul>
            <li>Responder ao seu pedido de diagnóstico, contato ou proposta</li>
            <li>Elaborar propostas e prestar os serviços contratados</li>
            <li>Cumprir obrigações legais e regulatórias</li>
          </ul>
          <h2>Base legal</h2>
          <p>Tratamos os dados para atender a um pedido seu, para executar contrato ou procedimentos preliminares a ele e para cumprir obrigações legais, conforme o art. 7º da LGPD.</p>
          <h2>Compartilhamento</h2>
          <p>Não vendemos dados. Podemos compartilhá-los com prestadores que apoiam o atendimento, como plataformas de mensagens, e com autoridades, quando a lei exigir.</p>
          <h2>Por quanto tempo guardamos</h2>
          <p>Pelo tempo necessário para o atendimento e para cumprir obrigações legais. Dados de conversas de pedido sem contratação podem ser apagados a seu pedido.</p>
          <h2>Seus direitos</h2>
          <p>Você pode pedir confirmação do tratamento, acesso, correção, anonimização, eliminação, portabilidade e informações sobre compartilhamento, além de revogar o consentimento, conforme o art. 18 da LGPD. Basta nos chamar pelo WhatsApp.</p>
          <h2>Cookies e métricas</h2>
          <p>Se passarmos a usar ferramentas de medição de audiência ou cookies, esta política será atualizada antes e informaremos você no site.</p>
          <h2>Alterações</h2>
          <p>Esta política pode ser atualizada. A data da última revisão fica no início da página.</p>
        </div>
      </section>
    </SiteLayout>
  ),
});
