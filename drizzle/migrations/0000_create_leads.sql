CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nome text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  cargo text,
  empresa text,
  funcionarios text,
  ramo text,
  origem text NOT NULL,
  resultado jsonb,
  consentimento boolean NOT NULL DEFAULT false,
  consentimento_em timestamptz,
  status text NOT NULL DEFAULT 'novo',
  pagina text
);

GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE INDEX leads_created_at_idx ON public.leads (created_at DESC);
CREATE INDEX leads_origem_idx ON public.leads (origem);