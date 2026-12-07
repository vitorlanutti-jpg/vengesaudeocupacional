import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import imgLogo from "../../venge-logo-branco.png";
import imgIcone from "../../venge-icone-branco.png";
import imgFavicon from "../../favicon-venge.png";
import imgBruno from "../../socio-bruno.jpg";
import imgVitor from "../../socio-vitor.jpg";
import imgLincoln from "../../socio-lincoln.jpg";
import { SiteLayout } from "@/site/Layout";
import { HOME_BODY } from "@/site/home-body";
import { waLink } from "@/site/content";
import { pageHead } from "@/site/seo";

const ASSETS: Array<[string, string]> = [
  ["/venge-logo-branco.png", imgLogo],
  ["/venge-icone-branco.png", imgIcone],
  ["/socio-bruno.jpg", imgBruno],
  ["/socio-vitor.jpg", imgVitor],
  ["/socio-lincoln.jpg", imgLincoln],
];
const fix = (s: string) => ASSETS.reduce((a, [k, v]) => a.split(k).join(v), s);
const BODY = fix(HOME_BODY);

const TITLE = "Venge Saúde Ocupacional | Segurança do Trabalho em Presidente Prudente e Oeste Paulista";
const DESC =
  "Blindagem para empresas do Oeste Paulista: PGR, PCMSO, LTCAT, treinamentos de NRs e eSocial SST em dia. Diagnóstico gratuito pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => {
    const h = pageHead({ title: TITLE, description: DESC, path: "/" });
    return {
      ...h,
      links: [
        ...h.links,
        { rel: "icon", href: imgFavicon },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" },
      ],
    };
  },
  component: Index,
});

function Index() {
  useEffect(() => {
    const y = document.getElementById("y");
    if (y) y.textContent = String(new Date().getFullYear());
    (window as unknown as { send: (ev: Event) => boolean }).send = (ev: Event) => {
      ev.preventDefault();
      const g = (i: string) => (document.getElementById(i) as HTMLInputElement).value.trim();
      const t =
        "Olá! Sou " + g("n") + ", da empresa " + g("e") + ". Temos " + g("q") + " funcionário(s)" +
        (g("i") ? ", ramo: " + g("i") : "") + ". Quero o diagnóstico gratuito de SST. (Origem: /)";
      window.open(waLink(t), "_blank", "noopener");
      return false;
    };
  }, []);
  return (
    <SiteLayout>
      <div dangerouslySetInnerHTML={{ __html: BODY }} />
    </SiteLayout>
  );
}
