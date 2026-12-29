import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    "/servicos",
    "/servicos/pgr",
    "/servicos/esocial-sst",
    "/venge-essencial",
    "/contadores",
    "/sobre",
    "/contato",
    "/privacidade",
    "/blog",
    "/cidades",
    "/clientes",
    "/essencial/boas-vindas",
    "/segmentos",
    "/segmentos/industria",
    "/faq",
    "/diagnostico-gratuito",
    "/termos",
    "/checklist",
    "/conformidade",
    "/guia-2027",
    "/exames",
    "/exames/aso",
    "/cidades/dracena",
    "/exame-admissional",
    "/exame-admissional/presidente-prudente",
    "/exame-admissional/alvares-machado",
    "/tecnico-em-seguranca-do-trabalho-presidente-prudente",
    "/epi-presidente-prudente",
    "/extintor-presidente-prudente",
    "/blog/aso-admissional-periodico-e-demissional-diferencas-prazos-e-quem-paga",
  ])("matches a page for %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
