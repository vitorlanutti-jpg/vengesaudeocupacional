import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const ORIGENS = [
  "custo-funcionario",
  "absenteismo-rotatividade",
  "calendario-2027",
  "gerador-vaga",
  "radar-gestao",
  "planilha-financeira",
  "planejamento-2027",
  "conformidade-sst",
  "blog",
] as const;

const Resultado = z.record(
  z.string(),
  z.union([z.string().max(300), z.number(), z.boolean(), z.null()]),
);

const LeadInput = z.object({
  nome: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(160),
  whatsapp: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .pipe(z.string().min(10).max(13)),
  cargo: z.string().trim().max(80),
  empresa: z.string().trim().max(120),
  funcionarios: z.string().trim().max(40),
  ramo: z.string().trim().max(80),
  origem: z.enum(ORIGENS),
  resultado: Resultado.optional(),
  consentimento: z.literal(true),
  pagina: z.string().trim().max(200).optional(),
  // campo-isca: pessoas não veem, robôs preenchem
  site: z.string().max(200).optional(),
});

type LeadsClient = {
  from: (table: string) => {
    insert: (row: Record<string, unknown>) => Promise<{ error: { message: string } | null }>;
  };
};

export const saveLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => LeadInput.parse(data))
  .handler(async ({ data }) => {
    if (data.site) return { ok: true as const };
    // O cliente com service role só pode ser carregado dentro do handler (nunca no bundle do navegador).
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const db = supabaseAdmin as unknown as LeadsClient;
    const { error } = await db.from("leads").insert({
      nome: data.nome,
      email: data.email,
      whatsapp: data.whatsapp,
      cargo: data.cargo,
      empresa: data.empresa,
      funcionarios: data.funcionarios,
      ramo: data.ramo,
      origem: data.origem,
      resultado: data.resultado ?? null,
      consentimento: true,
      consentimento_em: new Date().toISOString(),
      status: "novo",
      pagina: data.pagina ?? null,
    });
    if (error) {
      console.error("[leads] falha ao salvar:", error.message);
      return {
        ok: false as const,
        error: "Não foi possível registrar agora. Tente de novo em instantes.",
      };
    }
    return { ok: true as const };
  });
