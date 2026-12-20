import { Link } from "@tanstack/react-router";
import { CITIES } from "@/site/cities";
import { TOOL_SEO, type ToolSlug } from "./seo-content";

const OUTRAS: Array<[ToolSlug, string]> = [
  ["custo-funcionario", "Custo real de um funcionário"],
  ["absenteismo-rotatividade", "Absenteísmo e rotatividade"],
  ["calendario-2027", "Calendário de obrigações 2027"],
  ["gerador-de-vaga", "Gerador de vaga"],
  ["radar-de-gestao", "Radar de gestão"],
  ["planilhas", "Planilhas em Excel"],
];

const POST_DA_FERRAMENTA: Partial<Record<ToolSlug, [string, string]>> = {
  "custo-funcionario": [
    "quanto-custa-um-funcionario-clt-em-2027-conta-completa-com-exemplo",
    "Quanto custa um funcionário CLT em 2027: a conta completa, com exemplo",
  ],
  "calendario-2027": [
    "calendario-de-obrigacoes-2027-das-fgts-13-salario-e-esocial-sst",
    "Calendário de obrigações 2027: DAS, FGTS, 13º salário e eSocial SST",
  ],
  "absenteismo-rotatividade": [
    "absenteismo-e-rotatividade-como-calcular-quanto-custa-e-como-reduzir",
    "Absenteísmo e rotatividade: como calcular, quanto custa e como reduzir",
  ],
};

export function ToolSeo({ slug }: { slug: ToolSlug }) {
  const t = TOOL_SEO[slug];
  return (
    <section className="pg noprint" aria-label={t.h2}>
      <div className="wrap" style={{ maxWidth: 860 }}>
        <h2 style={{ fontSize: "clamp(24px,3vw,34px)", marginBottom: 16 }}>{t.h2}</h2>
        {t.paras.map((p) => (
          <p key={p} style={{ marginBottom: 14, color: "var(--mut)" }}>
            {p}
          </p>
        ))}
        {POST_DA_FERRAMENTA[slug] ? (
          <p style={{ marginTop: 6 }}>
            Leia também:{" "}
            <Link
              to="/blog/$slug"
              params={{ slug: POST_DA_FERRAMENTA[slug][0] }}
              style={{ textDecoration: "underline", fontWeight: 600 }}
            >
              {POST_DA_FERRAMENTA[slug][1]}
            </Link>
          </p>
        ) : null}
        <h3 style={{ fontSize: 22, margin: "34px 0 14px" }}>Perguntas frequentes</h3>
        {t.faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <h3 style={{ fontSize: 22, margin: "34px 0 12px" }}>Outras ferramentas gratuitas</h3>
        <p style={{ marginBottom: 10 }}>
          {slug !== "index" ? (
            <>
              <Link to="/ferramentas" style={{ textDecoration: "underline" }}>
                Todas as ferramentas
              </Link>
              {" · "}
            </>
          ) : null}
          {OUTRAS.filter(([s]) => s !== slug).map(([s, label], i, arr) => (
            <span key={s}>
              <Link to={TOOL_SEO[s].path} style={{ textDecoration: "underline" }}>
                {label}
              </Link>
              {i < arr.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
        <h3 style={{ fontSize: 22, margin: "34px 0 12px" }}>
          Segurança e saúde ocupacional em Presidente Prudente e região
        </h3>
        <p style={{ color: "var(--mut)", marginBottom: 12 }}>
          A Venge faz{" "}
          <Link
            to="/servicos/$slug"
            params={{ slug: "pgr" }}
            style={{ textDecoration: "underline" }}
          >
            PGR
          </Link>
          ,{" "}
          <Link
            to="/servicos/$slug"
            params={{ slug: "pcmso-e-exames-ocupacionais" }}
            style={{ textDecoration: "underline" }}
          >
            PCMSO e exames ocupacionais
          </Link>
          ,{" "}
          <Link
            to="/servicos/$slug"
            params={{ slug: "ltcat-e-ltip" }}
            style={{ textDecoration: "underline" }}
          >
            LTCAT e LTIP
          </Link>
          ,{" "}
          <Link
            to="/servicos/$slug"
            params={{ slug: "treinamentos-nr" }}
            style={{ textDecoration: "underline" }}
          >
            treinamentos de NR
          </Link>{" "}
          e{" "}
          <Link
            to="/servicos/$slug"
            params={{ slug: "esocial-sst" }}
            style={{ textDecoration: "underline" }}
          >
            eSocial SST
          </Link>
          . Atendemos:{" "}
          {CITIES.map((c, i) => (
            <span key={c.slug}>
              <Link
                to="/cidades/$slug"
                params={{ slug: c.slug }}
                style={{ textDecoration: "underline" }}
              >
                {c.name}
              </Link>
              {i < CITIES.length - 1 ? ", " : "."}
            </span>
          ))}{" "}
          <Link to="/diagnostico-gratuito" style={{ textDecoration: "underline", fontWeight: 600 }}>
            Peça um diagnóstico gratuito
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
