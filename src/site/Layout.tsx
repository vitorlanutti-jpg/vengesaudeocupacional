import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import imgLogo from "../../venge-logo-branco.png";
import { BASE_CSS, EXTRA_CSS, POST_CSS } from "./css";
import { ADDRESS_LINE, BRAND, INSTAGRAM, NAV_MENU, PHONE_DISPLAY, PHONE_TEL, SERVICES, waLink } from "./content";

const FAB_ICON =
  "M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.18 1.6 6L4 28l7.15-1.56a12.04 12.04 0 0 0 4.89 1.03h.01C22.68 27.47 28 22.07 28 15.44 28 8.8 22.68 3 16.04 3zm0 22.4h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-3.8.83.85-3.7-.24-.38a9.97 9.97 0 0 1-1.53-5.3c0-5.5 4.5-9.97 10.03-9.97 5.53 0 9.97 4.47 9.97 9.97 0 5.5-4.5 10.17-9.8 10.17zm5.47-7.46c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z";

type GA = (...a: unknown[]) => void;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [path]);

  // Eventos de conversão por página de origem. Só dispara se o GA4 (gtag) estiver instalado.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const gtag = (window as unknown as { gtag?: GA }).gtag;
      if (!gtag) return;
      if (href.includes("wa.me")) gtag("event", "click_whatsapp", { page_path: location.pathname });
      else if (href.startsWith("tel:")) gtag("event", "click_ligacao", { page_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const wa = waLink(`Olá! Vim pela página ${path} e quero um diagnóstico gratuito.`);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + EXTRA_CSS + POST_CSS }} />
      <header>
        <div className="wrap nav">
          <Link to="/" aria-label={BRAND}>
            <img src={imgLogo} alt={BRAND} />
          </Link>
          <button className="burger" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
            ☰
          </button>
          <nav id="menu" className={open ? "open" : ""}>
            {NAV_MENU.map((g) =>
              g.items ? (
                <div className="dd" key={g.label}>
                  <button type="button" className={path.startsWith(g.to) ? "active" : ""} aria-haspopup="true">
                    {g.label} <span aria-hidden="true">▾</span>
                  </button>
                  <div className="ddm">
                    {g.items.map((i) => (
                      <Link key={i.to + i.label} to={i.to} onClick={() => setOpen(false)}>
                        {i.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={g.to} to={g.to} className={path.startsWith(g.to) ? "active" : ""} onClick={() => setOpen(false)}>
                  {g.label}
                </Link>
              ),
            )}
            <Link className="btn btn-lim" to="/diagnostico-gratuito">
              Diagnóstico grátis
            </Link>
          </nav>
        </div>
      </header>
      <main id="topo">{children}</main>
      <footer>
        <div className="wrap fgrid">
          <div className="fbrand">
            <img src={imgLogo} alt={BRAND} />
            <p style={{ marginTop: 14, maxWidth: 340 }}>
              {ADDRESS_LINE}
              <br />
              Seg a sex, 07h às 18h · Sáb, 07h às 12h
            </p>
            <a href={`tel:${PHONE_TEL}`} style={{ color: "var(--lim)" }}>{PHONE_DISPLAY}</a>
            <br />
            <a href={INSTAGRAM} target="_blank" rel="noopener" style={{ color: "var(--lim)" }}>
              @vengesaudeocupacional
            </a>
          </div>
          <div className="fcol">
            <strong style={{ color: "#F4F2E9" }}>Serviços</strong>
            {SERVICES.map((s) => (
              <Link key={s.slug} to="/servicos/$slug" params={{ slug: s.slug }}>
                {s.short}
              </Link>
            ))}
          </div>
          <div className="fcol">
            <strong style={{ color: "#F4F2E9" }}>Atendimento</strong>
            <Link to="/cidades">Cidades atendidas</Link>
            <Link to="/segmentos">Segmentos</Link>
            <Link to="/clientes">Empresas atendidas</Link>
            <Link to="/exames">Exames ocupacionais</Link>
            <Link to="/venge-essencial">Venge Essencial</Link>
          </div>
          <div className="fcol">
            <strong style={{ color: "#F4F2E9" }}>Mais</strong>
            <Link to="/blog">Blog</Link>
            <Link to="/faq">Perguntas frequentes</Link>
            <Link to="/checklist">Checklist gratuito</Link>
            <Link to="/ferramentas">Ferramentas gratuitas</Link>
            <Link to="/guia-2027">Guia SST 2027</Link>
            <Link to="/exame-admissional">Exame admissional por cidade</Link>
            <Link to="/tecnico-em-seguranca-do-trabalho-presidente-prudente">Técnico em SST</Link>
            <Link to="/epi-presidente-prudente">EPI na empresa</Link>
            <Link to="/extintor-presidente-prudente">Extintor e incêndio</Link>
            <Link to="/termos">Termos de uso</Link>
            <Link to="/privacidade">Política de privacidade</Link>
          </div>
        </div>
        <div className="wrap fcopy">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {BRAND}</span>
        </div>
      </footer>
      <a className="fab" href={wa} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
        <svg viewBox="0 0 32 32">
          <path d={FAB_ICON} />
        </svg>
      </a>
      <div className="mbar">
        <a href={`tel:${PHONE_TEL}`}>Ligar</a>
        <a href={wa} target="_blank" rel="noopener">
          WhatsApp
        </a>
        <Link to="/contato">Diagnóstico</Link>
      </div>
    </>
  );
}

export function PageHero({ crumbs, h1, lead, children }: { crumbs: Array<[string, string?]>; h1: string; lead: string; children?: ReactNode }) {
  return (
    <section className="phero">
      <div className="wrap">
        <div className="crumbs">
          {crumbs.map(([label, to], i) => (
            <span key={label}>
              {i > 0 && " / "}
              {to ? <a href={to}>{label}</a> : label}
            </span>
          ))}
        </div>
        <h1>{h1}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}
