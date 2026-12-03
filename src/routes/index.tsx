import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Venge" },
      { name: "description", content: "Venge" },
      { property: "og:title", content: "Venge" },
      { property: "og:description", content: "Venge" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return "Venge";
}
