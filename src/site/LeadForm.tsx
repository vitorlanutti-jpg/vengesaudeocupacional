import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { waLink } from "./content";

// Por enquanto o formulário só abre o WhatsApp com a mensagem pronta (nenhum dado é guardado).
// Quando o banco de leads existir, é aqui que se salva o lead antes de abrir a conversa.
export function LeadForm({ source }: { source: string }) {
  const [v, setV] = useState({ n: "", e: "", q: "1 a 5", i: "", d: "" });
  const set = (k: keyof typeof v) => (ev: { target: { value: string } }) => setV((s) => ({ ...s, [k]: ev.target.value }));

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const msg =
      `Olá! Sou ${v.n.trim()}, da empresa ${v.e.trim()}. Temos ${v.q} funcionário(s)` +
      (v.i.trim() ? `, ramo: ${v.i.trim()}` : "") +
      (v.d.trim() ? `. Minha maior dor hoje: ${v.d.trim()}` : "") +
      `. Quero o diagnóstico gratuito de SST. (Origem: ${source})`;
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    gtag?.("event", "envio_formulario", { page_path: source });
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <form onSubmit={submit}>
      <label htmlFor="n">Seu nome</label>
      <input id="n" required value={v.n} onChange={set("n")} placeholder="Como podemos te chamar?" />
      <label htmlFor="e">Empresa</label>
      <input id="e" required value={v.e} onChange={set("e")} placeholder="Nome da empresa" />
      <label htmlFor="q">Número de funcionários</label>
      <select id="q" value={v.q} onChange={set("q")}>
        {["Nenhum (só eu)", "1 a 5", "6 a 19", "20 a 49", "50 a 99", "100 ou mais"].map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <label htmlFor="i">Ramo de atividade</label>
      <input id="i" value={v.i} onChange={set("i")} placeholder="Ex.: indústria, comércio, agro, clínica..." />
      <label htmlFor="d">Maior dor hoje (opcional)</label>
      <input id="d" value={v.d} onChange={set("d")} placeholder="Ex.: exame vencido, eSocial, fiscalização..." />
      <button className="btn btn-lim" type="submit">
        Enviar pelo WhatsApp →
      </button>
      <p className="fine">
        Ao enviar, você abre o WhatsApp com a mensagem pronta. Nenhum dado é guardado neste site. Ao enviar, você concorda com os{" "}
        <Link to="/termos" style={{ textDecoration: "underline" }}>
          termos de uso
        </Link>{" "}
        e com a{" "}
        <Link to="/privacidade" style={{ textDecoration: "underline" }}>
          política de privacidade
        </Link>
        .
      </p>
    </form>
  );
}
