import { createFileRoute, redirect } from "@tanstack/react-router";

// Endereço antigo do CTA principal: segue funcionando e leva à página real.
export const Route = createFileRoute("/diagnostico")({
  beforeLoad: () => {
    throw redirect({ to: "/diagnostico-gratuito", statusCode: 301 });
  },
});
