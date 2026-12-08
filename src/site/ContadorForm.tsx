import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { waLink } from "./content";

// Formulário B2B separado do lead de empresa. Por enquanto só abre o WhatsApp (nenhum dado é guardado).
export function ContadorForm() {
  const [v, setV] = useState({ n: "", e: "", q: "Até 50", s: "" });
  const set = (k: keyof typeof v) => (ev: { target: { value: string } }) => setV((x) => ({ ...x, [k]: ev.target.value }));
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const msg =
      `Olá! Sou ${v.n.trim()}, do escritório ${v.e.trim()}. Atendemos ${v.q} clientes` +
      (v.s.trim() ? ` e o maior desafio com SST é: ${v.s.trim()}` : "") +
      `. Quero conhecer a parceria para contadores. (Origem: /contadores, formulário de parceria)`;
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    gtag?.("event", "envio_formulario_contador", { page_path: "/contadores" });
    window.open(waLink(msg), "_blank", "noopener");
  };
  return (
    <form onSubmit={submit} id="parceria">
      <label htmlFor="cn">Seu nome</label>
      <input id="cn" required value={v.n} onChange={set("n")} placeholder="Como podemos te chamar?" />
      <label htmlFor="ce">Escritório de contabilidade</label>
      <input id="ce" required value={v.e} onChange={set("e")} placeholder="Nome do escritório" />
      <label htmlFor="cq">Clientes na carteira</label>
      <select id="cq" value={v.q} onChange={set("q")}>
        {["Até 50", "51 a 150", "151 a 300", "Mais de 300"].map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <label htmlFor="cs">Maior desafio com SST hoje (opcional)</label>
      <input id="cs" value={v.s} onChange={set("s")} placeholder="Ex.: eventos do eSocial, clientes sem laudo..." />
      <button className="btn btn-lim" type="submit">Quero ser parceiro →</button>
      <p className="fine">
        Ao enviar, você abre o WhatsApp com a mensagem pronta. Nenhum dado é guardado neste site. Veja os{" "}
        <Link to="/termos" style={{ textDecoration: "underline" }}>termos de uso</Link> e a{" "}
        <Link to="/privacidade" style={{ textDecoration: "underline" }}>política de privacidade</Link>.
      </p>
    </form>
  );
}
