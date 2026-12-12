import { createFileRoute } from "@tanstack/react-router";
import { LocalPage, localHead } from "@/site/LocalPage";
import { LOCAL_PAGES } from "@/site/local";

const P = LOCAL_PAGES.tecnico;

export const Route = createFileRoute("/tecnico-em-seguranca-do-trabalho-presidente-prudente")({
  head: () =>
    localHead({
      path: P.path,
      title: P.title,
      description: P.description,
      crumbs: [["Início", "/"], [P.crumb, P.path]],
      faq: P.faq,
      city: "Presidente Prudente",
    }),
  component: () => <LocalPage {...P} crumbs={[["Início", "/"], [P.crumb]]} />,
});
