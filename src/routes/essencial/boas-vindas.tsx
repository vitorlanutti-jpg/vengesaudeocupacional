import { Link, createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { PageHero, SiteLayout } from "@/site/Layout";
import { waLink } from "@/site/content";
import { pageHead } from "@/site/seo";

// Página de entrega do Venge Essencial. O link só é enviado a quem compra (Cakto) e a página não é indexada.
const VENGE_CNPJ = "70.437.977/0001-56";

export const Route = createFileRoute("/essencial/boas-vindas")({
  head: () => {
    const h = pageHead({
      title: "Bem-vindo ao Venge Essencial | Venge Saúde Ocupacional",
      description: "Comece o Venge Essencial: dados da empresa, procuração eletrônica, documentos e selo Empresa assessorada.",
      path: "/essencial/boas-vindas",
    });
    return { ...h, meta: [...h.meta, { name: "robots", content: "noindex, nofollow" }] };
  },
  component: Page,
});

const TIPOS = ["Comércio", "Serviços", "Alimentação (açougue, padaria, restaurante)", "Oficina ou indústria", "Construção", "Agro", "Outro"];
const PORTES = ["Só eu (MEI)", "1 funcionário", "2 a 5", "6 a 10", "Mais de 10"];

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) {
      out.push(line);
      line = w;
    } else line = t;
  }
  if (line) out.push(line);
  return out.slice(0, 3);
}

function makeSeal(company: string): string {
  const c = document.createElement("canvas");
  c.width = 1000;
  c.height = 1000;
  const x = c.getContext("2d")!;
  x.fillStyle = "#123047";
  x.beginPath();
  x.roundRect(0, 0, 1000, 1000, 90);
  x.fill();
  x.strokeStyle = "#C4D82E";
  x.lineWidth = 10;
  x.beginPath();
  x.roundRect(40, 40, 920, 920, 60);
  x.stroke();
  x.textAlign = "center";
  x.fillStyle = "#C4D82E";
  x.font = "700 54px Poppins, Arial, sans-serif";
  x.fillText("EMPRESA ASSESSORADA", 500, 230);
  x.fillStyle = "#F4F2E9";
  x.font = "800 84px Poppins, Arial, sans-serif";
  const lines = wrapLines(x, company.toUpperCase(), 800);
  const y0 = 500 - ((lines.length - 1) * 50);
  lines.forEach((l, i) => x.fillText(l, 500, y0 + i * 100));
  x.fillStyle = "#F4F2E9";
  x.font = "400 46px Poppins, Arial, sans-serif";
  x.fillText("pela Venge Saúde Ocupacional", 500, 780);
  x.fillStyle = "#C4D82E";
  x.font = "600 40px Poppins, Arial, sans-serif";
  x.fillText(`Presidente Prudente · ${new Date().getFullYear()}`, 500, 850);
  return c.toDataURL("image/png");
}

function Page() {
  const [v, setV] = useState({ n: "", e: "", c: "", t: TIPOS[0], p: PORTES[0], w: "", m: "", o: "" });
  const [seal, setSeal] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const sealRef = useRef<HTMLDivElement>(null);
  const set = (k: keyof typeof v) => (ev: { target: { value: string } }) => setV((x) => ({ ...x, [k]: ev.target.value }));

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const msg =
      `Olá! Acabei de assinar o Venge Essencial. Seguem os dados da empresa:\n` +
      `Responsável: ${v.n.trim()}\nEmpresa: ${v.e.trim()}\nCNPJ: ${v.c.trim()}\nTipo de negócio: ${v.t}\nPorte: ${v.p}\n` +
      `WhatsApp: ${v.w.trim()}\nE-mail: ${v.m.trim()}` +
      (v.o.trim() ? `\nEscritório contábil: ${v.o.trim()}` : "") +
      `\n(Origem: /essencial/boas-vindas)`;
    setSeal(makeSeal(v.e.trim()));
    setTimeout(() => sealRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
    window.open(waLink(msg), "_blank", "noopener");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(VENGE_CNPJ);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const docsLink = waLink("Olá! Sou cliente do Venge Essencial e vou enviar o PCMSO e o LTCAT da minha empresa.");
  const noDocsLink = waLink("Olá! Sou cliente do Venge Essencial e minha empresa não tem PCMSO e/ou LTCAT. Pode me ajudar a elaborar?");
  const doubtLink = waLink("Olá! Sou cliente do Venge Essencial e tenho uma dúvida:");

  return (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Boas-vindas ao Essencial"]]}
        h1="Bem-vindo ao Venge Essencial"
        lead="Sua assinatura está confirmada. Siga os 4 passos abaixo para começarmos a cuidar da rotina de SST da sua empresa."
      />
      <section className="pg">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <div className="blk">
            <h2>1. Conte sobre a sua empresa</h2>
            <div style={{ background: "var(--pet)", borderRadius: 28, padding: 10, marginTop: 16 }}>
            <form onSubmit={submit}>
              <label htmlFor="bn">Seu nome</label>
              <input id="bn" required value={v.n} onChange={set("n")} />
              <label htmlFor="be">Nome da empresa</label>
              <input id="be" required value={v.e} onChange={set("e")} />
              <label htmlFor="bc">CNPJ</label>
              <input id="bc" required inputMode="numeric" value={v.c} onChange={set("c")} placeholder="00.000.000/0000-00" />
              <label htmlFor="bt">Tipo de negócio</label>
              <select id="bt" value={v.t} onChange={set("t")}>
                {TIPOS.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <label htmlFor="bp">Quantas pessoas trabalham na empresa</label>
              <select id="bp" value={v.p} onChange={set("p")}>
                {PORTES.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <label htmlFor="bw">WhatsApp</label>
              <input id="bw" required type="tel" value={v.w} onChange={set("w")} placeholder="(18) 99999-9999" />
              <label htmlFor="bm">E-mail</label>
              <input id="bm" required type="email" value={v.m} onChange={set("m")} />
              <label htmlFor="bo">Escritório de contabilidade (opcional)</label>
              <input id="bo" value={v.o} onChange={set("o")} placeholder="Nome do escritório" />
              <button className="btn btn-lim" type="submit">Enviar dados e gerar meu selo →</button>
              <p className="fine">
                Ao enviar, abrimos o WhatsApp com a mensagem pronta para a Venge. Nenhum dado fica guardado neste site. Veja a{" "}
                <Link to="/privacidade" style={{ textDecoration: "underline" }}>política de privacidade</Link>.
              </p>
            </form>
            </div>
          </div>

          <div className="blk">
            <h2>2. Dê a procuração eletrônica à Venge</h2>
            <p>
              A transmissão dos eventos de SST no eSocial depende dela. Ela é feita no e-CAC, da Receita Federal. Você não precisa
              entregar certificado digital nem senha à Venge.
            </p>
            <ul>
              <li>Acesse o e-CAC, da Receita Federal, com a sua conta gov.br.</li>
              <li>Abra "Autorizações de Acesso (Procurações)" e clique em "+ Nova Autorização".</li>
              <li>
                Informe o CNPJ da Venge: <b>{VENGE_CNPJ}</b> e a validade.
              </li>
              <li>Em serviços, selecione "eSocial – Grupo SST" e assine.</li>
              <li>Avise a Venge pelo WhatsApp: a autorização só passa a valer depois que a Venge a aceitar no e-CAC.</li>
            </ul>
            <button className="btn btn-out" type="button" onClick={copy}>
              {copied ? "CNPJ copiado" : "Copiar CNPJ da Venge"}
            </button>
          </div>

          <div className="blk">
            <h2>3. Envie o PCMSO e o LTCAT</h2>
            <p>
              Precisamos dos documentos atuais da empresa para transmitir os eventos. Envie em até 2 dias úteis, em PDF ou foto, pelo
              WhatsApp.
            </p>
            <a className="btn btn-lim" href={docsLink} target="_blank" rel="noopener">Enviar documentos →</a>{" "}
            <a className="btn btn-out" href={noDocsLink} target="_blank" rel="noopener">Minha empresa não tem</a>
            <p className="fine" style={{ marginTop: 12 }}>
              Sem PCMSO ou LTCAT, a Venge elabora à parte. Veja os <Link to="/servicos" style={{ textDecoration: "underline" }}>serviços completos</Link>.
            </p>
          </div>

          <div className="blk" ref={sealRef}>
            <h2>4. Baixe o seu selo “Empresa assessorada”</h2>
            {seal ? (
              <>
                <img src={seal} alt="Selo Empresa assessorada pela Venge Saúde Ocupacional" style={{ width: 280, maxWidth: "100%", borderRadius: 24 }} />
                <p style={{ marginTop: 16 }}>
                  <a className="btn btn-lim" href={seal} download="selo-empresa-assessorada-venge.png">Baixar o selo (PNG)</a>
                </p>
                <p className="fine">Imprima e coloque em local visível. O selo indica que a empresa é assessorada pela Venge, não é certificação.</p>
              </>
            ) : (
              <p>Preencha o passo 1 e o seu selo, com o nome da empresa, aparece aqui para baixar.</p>
            )}
          </div>

          <div className="blk">
            <h2>E agora?</h2>
            <p>
              A equipe da Venge confirma a procuração e retorna pelo WhatsApp com o diagnóstico, o checklist do seu tipo de negócio, a
              ficha de EPI e o modelo de ordem de serviço. Durante a assinatura, mande suas dúvidas quando precisar: respondemos em até 2
              dias úteis.
            </p>
            <a className="btn btn-lim" href={doubtLink} target="_blank" rel="noopener">Tirar uma dúvida →</a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}