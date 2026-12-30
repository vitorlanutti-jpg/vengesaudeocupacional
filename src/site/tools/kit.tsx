import { Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { saveLead, type ORIGENS } from "@/lib/leads.functions";
import { waLink } from "@/site/content";

export type Origem = (typeof ORIGENS)[number];

export const brl = (n: number) =>
  Number.isFinite(n)
    ? n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })
    : "–";
export const brl2 = (n: number) =>
  Number.isFinite(n) ? n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "–";
export const pct = (n: number, d = 1) =>
  Number.isFinite(n)
    ? (n * 100).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }) +
      "%"
    : "–";

export function gt(name: string, params: Record<string, unknown> = {}) {
  const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  g?.("event", name, params);
}

const CSS = `
.tk label{display:block;font-size:14px;font-weight:600;letter-spacing:0;text-transform:none;margin:0 0 6px;color:var(--ink)}
.tk input:not([type=checkbox]):not([type=radio]),.tk select,.tk textarea{width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:#fff;color:var(--ink);font:inherit;font-size:16px;margin-bottom:14px}
.tk textarea{min-height:110px;resize:vertical}
.tk input:focus,.tk select:focus,.tk textarea:focus{outline:3px solid var(--lim)}
.tk form{background:#fff;border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:30px}
.tk form .btn{width:auto}
.tk .btn-pet{background:var(--pet);color:var(--cre)}
.tk label.ck{display:flex}
.tk-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:0 18px}
.tk-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
@media(max-width:760px){.tk-grid,.tk-grid3{grid-template-columns:1fr}}
.tk-hint{font-size:13px;color:var(--mut);margin:-8px 0 14px}
.tk-box{background:#fff;border:1px solid var(--line);border-radius:20px;padding:26px;margin-bottom:30px}
.tk-gate{background:var(--pet);color:var(--cre);border-radius:24px;padding:30px;margin-bottom:30px}
.tk-gate h3{font-size:24px;margin-bottom:8px;color:var(--cre)}
.tk-gate p.lead{opacity:.85;margin-bottom:20px}
.tk-gate form{background:rgba(244,242,233,.07);border:1px solid rgba(244,242,233,.16);margin:0}
.tk-gate label{color:rgba(244,242,233,.85)}
.tk-gate label.ck{background:transparent;border:0;padding:0;margin:6px 0 16px;color:rgba(244,242,233,.85);font-size:13.5px;font-weight:400;align-items:flex-start}
.tk-gate label.ck:has(input:checked){background:transparent}
.tk-gate .fine{opacity:.7;text-align:left}
.tk-gate .err{background:#f8d7d0;color:#6b1d10;border-radius:10px;padding:10px 14px;margin-bottom:14px;font-size:14px}
.tk-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin:6px 0 22px}
.tk-kpi div{background:var(--cre);border:1px solid var(--line);border-radius:16px;padding:16px 18px}
.tk-kpi small{display:block;font-size:12.5px;color:var(--mut);font-weight:600;letter-spacing:.04em;text-transform:uppercase}
.tk-kpi b{display:block;font-size:26px;letter-spacing:-.02em;color:var(--pet);margin-top:4px}
.tk-kpi div.hot{background:var(--pet);border-color:var(--pet)}
.tk-kpi div.hot small{color:rgba(244,242,233,.75)}
.tk-kpi div.hot b{color:var(--lim)}
.tk-bridge{background:var(--lim);color:var(--pet);border-radius:20px;padding:26px 28px;margin:30px 0}
.tk-bridge h3{font-size:22px;margin-bottom:8px}
.tk-bridge p{margin-bottom:16px;color:var(--pet)}
.tk-bridge .btn{background:var(--pet);color:var(--cre)}
.tk-note{font-size:13.5px;color:var(--mut);margin-top:10px}
.tk table{border-collapse:collapse;width:100%;font-size:15px;background:#fff;border:1px solid var(--line)}
.tk th,.tk td{border:1px solid var(--line);padding:9px 12px;text-align:left;vertical-align:top}
.tk th{background:var(--pet);color:#fff}
.tk td.num,.tk th.num{text-align:right;white-space:nowrap}
.tk tr.tot td{font-weight:700;background:var(--cre)}
.tk pre.out{white-space:pre-wrap;word-break:break-word;background:var(--cre);border:1px solid var(--line);border-radius:14px;padding:18px;font:inherit;font-size:15.5px;line-height:1.6}
.tk .row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.tk .bar{height:12px;border-radius:999px;background:var(--line);overflow:hidden}
.tk .bar i{display:block;height:100%;background:var(--oli)}
`;

export function ToolStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}

export function Num({
  id,
  label,
  value,
  onChange,
  min = 0,
  step = 1,
  hint,
  suffix,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  step?: number | "any";
  hint?: string;
  suffix?: string;
}) {
  return (
    <div>
      <label htmlFor={id}>
        {label}
        {suffix ? ` (${suffix})` : ""}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        step={step}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(e.target.value === "" ? NaN : Number(e.target.value))}
      />
      {hint ? <p className="tk-hint">{hint}</p> : null}
    </div>
  );
}

const CARGOS = [
  "Sócio ou dono",
  "Diretor",
  "Gerente",
  "Coordenador ou supervisor",
  "RH ou departamento pessoal",
  "Financeiro ou administrativo",
  "Outro",
];
const PORTES = ["Só eu (sem funcionários)", "1 a 5", "6 a 19", "20 a 49", "50 a 99", "100 ou mais"];
const RAMOS = [
  "Comércio",
  "Serviços",
  "Indústria",
  "Agronegócio",
  "Construção civil",
  "Saúde e clínicas",
  "Transporte e logística",
  "Educação",
  "Outro",
];

const STORE = "venge_lead_v1";
type Stored = {
  nome: string;
  email: string;
  whatsapp: string;
  cargo: string;
  empresa: string;
  funcionarios: string;
  ramo: string;
};

function readStored(): Stored | null {
  try {
    const raw = window.localStorage.getItem(STORE);
    if (!raw) return null;
    const o = JSON.parse(raw) as Partial<Stored>;
    if (o.nome && o.email && o.whatsapp) {
      return {
        nome: o.nome,
        email: o.email,
        whatsapp: o.whatsapp,
        cargo: o.cargo ?? "",
        empresa: o.empresa ?? "",
        funcionarios: o.funcionarios ?? "",
        ramo: o.ramo ?? "",
      };
    }
    return null;
  } catch {
    return null;
  }
}
function writeStored(v: Stored) {
  try {
    window.localStorage.setItem(STORE, JSON.stringify(v));
  } catch {
    /* sem armazenamento: segue sem lembrar */
  }
}

/**
 * Libera o conteúdo depois do cadastro. Quem já se cadastrou neste navegador não vê o formulário de novo.
 * `resultado` é o resumo do que a pessoa calculou, guardado junto do lead para a abordagem comercial.
 */
export function LeadGate({
  origem,
  titulo,
  chamada,
  resultado,
  onUnlock,
  unlocked,
  compact = false,
  botao = "Liberar o resultado →",
}: {
  origem: Origem;
  titulo: string;
  chamada: string;
  resultado: Record<string, string | number | boolean | null>;
  onUnlock: () => void;
  unlocked: boolean;
  /** cadastro básico: só nome, e-mail e WhatsApp */
  compact?: boolean;
  botao?: string;
}) {
  const [auto, setAuto] = useState<"idle" | "busy" | "failed">("idle");
  useEffect(() => {
    // Quem já se cadastrou neste navegador não preenche de novo: registramos o uso desta ferramenta com os mesmos dados.
    const st = readStored();
    if (!st || unlocked) return;
    let cancel = false;
    setAuto("busy");
    saveLead({
      data: {
        ...st,
        origem,
        resultado,
        consentimento: true as const,
        pagina: window.location.pathname,
      },
    })
      .then((r) => {
        if (cancel) return;
        if (r.ok) {
          gt("lead_ferramenta", { origem, recorrente: true });
          onUnlock();
        } else setAuto("failed");
      })
      .catch(() => !cancel && setAuto("failed"));
    return () => {
      cancel = true;
    };
    // roda uma vez, quando o bloco aparece
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [v, setV] = useState({
    nome: "",
    email: "",
    whatsapp: "",
    cargo: CARGOS[0] ?? "",
    empresa: "",
    funcionarios: PORTES[1] ?? "",
    ramo: RAMOS[0] ?? "",
    site: "",
  });
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  if (unlocked) return null;
  if (auto === "busy")
    return (
      <div className="tk-box">
        <p>Liberando o seu resultado...</p>
      </div>
    );

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!ok) {
      setErr("Marque o aceite para continuar.");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const r = await saveLead({
        data: {
          ...v,
          ...(compact ? { cargo: "", empresa: "", funcionarios: "", ramo: "" } : {}),
          origem,
          resultado,
          consentimento: true as const,
          pagina: window.location.pathname,
        },
      });
      if (r.ok) {
        const { site: _isca, ...contato } = v;
        writeStored(compact ? { ...contato, cargo: "", empresa: "", funcionarios: "", ramo: "" } : contato);
        gt("lead_ferramenta", { origem });
        onUnlock();
      } else setErr(r.error);
    } catch {
      setErr("Confira os dados (e-mail e WhatsApp com DDD) e tente de novo.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="tk-gate noprint">
      <h3>{titulo}</h3>
      <p className="lead">{chamada}</p>
      <form onSubmit={submit}>
        <div className="tk-grid">
          <div>
            <label htmlFor="g-nome">Seu nome</label>
            <input id="g-nome" required value={v.nome} onChange={set("nome")} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="g-email">E-mail</label>
            <input
              id="g-email"
              type="email"
              required
              value={v.email}
              onChange={set("email")}
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="g-wa">WhatsApp com DDD</label>
            <input
              id="g-wa"
              type="tel"
              required
              value={v.whatsapp}
              onChange={set("whatsapp")}
              placeholder="(18) 99999-9999"
              autoComplete="tel"
            />
          </div>
          {!compact && (
            <>
          <div>
            <label htmlFor="g-emp">Empresa</label>
            <input
              id="g-emp"
              required={!compact}
              value={v.empresa}
              onChange={set("empresa")}
              autoComplete="organization"
            />
          </div>
          <div>
            <label htmlFor="g-cargo">Seu cargo</label>
            <select id="g-cargo" value={v.cargo} onChange={set("cargo")}>
              {CARGOS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="g-fun">Funcionários</label>
            <select id="g-fun" value={v.funcionarios} onChange={set("funcionarios")}>
              {PORTES.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="g-ramo">Ramo</label>
            <select id="g-ramo" value={v.ramo} onChange={set("ramo")}>
              {RAMOS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
            </>
          )}
        </div>
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: -9999, height: 0, overflow: "hidden" }}
        >
          <label htmlFor="g-site">Não preencha</label>
          <input
            id="g-site"
            tabIndex={-1}
            autoComplete="off"
            value={v.site}
            onChange={set("site")}
          />
        </div>
        <label className="ck">
          <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
          <span>
            Concordo em receber o resultado e conteúdos da Venge por e-mail e WhatsApp e com o
            tratamento dos meus dados conforme a{" "}
            <Link to="/privacidade" style={{ textDecoration: "underline" }}>
              política de privacidade
            </Link>
            . Posso cancelar quando quiser.
          </span>
        </label>
        {err ? (
          <div className="err" role="alert">
            {err}
          </div>
        ) : null}
        <button className="btn btn-lim" type="submit" disabled={busy}>
          {busy ? "Enviando..." : botao}
        </button>
        <p className="fine">Seus dados ficam com a Venge. Não vendemos nem repassamos contatos.</p>
      </form>
    </div>
  );
}

export function Bridge({
  origem,
  titulo,
  texto,
}: {
  origem: Origem;
  titulo: string;
  texto: string;
}) {
  const wa = waLink(
    `Olá! Usei a ferramenta gratuita do site (${origem}) e quero conversar com a Venge. (Origem: /ferramentas)`,
  );
  return (
    <div className="tk-bridge noprint">
      <h3>{titulo}</h3>
      <p>{texto}</p>
      <div className="row">
        <Link
          className="btn"
          to="/diagnostico-gratuito"
          onClick={() => gt("ponte_diagnostico", { origem })}
        >
          Pedir diagnóstico gratuito
        </Link>
        <a
          className="btn"
          style={{ background: "transparent", color: "var(--pet)", borderColor: "var(--pet)" }}
          href={wa}
          target="_blank"
          rel="noopener"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  );
}

export function Disclaimer({ children }: { children: ReactNode }) {
  return <p className="tk-note">{children}</p>;
}
