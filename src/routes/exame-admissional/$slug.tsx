import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalPage, localHead } from "@/site/LocalPage";
import { admissionalBlocks, admissionalFaq, getLocalCity } from "@/site/local";

export const Route = createFileRoute("/exame-admissional/$slug")({
  loader: ({ params }) => {
    const c = getLocalCity(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData: c }) => {
    if (!c) return {};
    const path = `/exame-admissional/${c.slug}`;
    return localHead({
      path,
      title: `Exame admissional em ${c.name}: como fazer, quem paga e o que a empresa precisa | Venge`,
      description: `Exame admissional para empresas de ${c.name}: quando fazer, quem paga, que exames podem entrar e o que registrar no eSocial. Orçamento pela função.`,
      crumbs: [["Início", "/"], ["Exame admissional", "/exame-admissional"], [c.name, path]],
      faq: admissionalFaq(c.name),
      city: c.name,
    });
  },
  component: Page,
});

function Page() {
  const c = Route.useLoaderData();
  return (
    <LocalPage
      path={`/exame-admissional/${c.slug}`}
      title=""
      description=""
      crumbs={[["Início", "/"], ["Exame admissional", "/exame-admissional"], [c.name]]}
      h1={`Exame admissional em ${c.name}`}
      lead={`Contratou alguém em ${c.name}? O exame admissional sai antes do primeiro dia de trabalho. Veja o que a empresa precisa informar, quem paga e o que registrar depois.`}
      blocks={admissionalBlocks(c.name, c.slug === "presidente-prudente")}
      faq={admissionalFaq(c.name)}
      wa={`Olá! Quero fazer o exame admissional de um funcionário da minha empresa em ${c.name}.`}
      related={[
        { to: "/exame-admissional", label: "Exame admissional em outras cidades" },
        { to: "/exames/aso", label: "ASO: o que é e quem assina" },
        { to: "/servicos/pcmso-e-exames-ocupacionais", label: "PCMSO e exames ocupacionais" },
      ]}
    />
  );
}
