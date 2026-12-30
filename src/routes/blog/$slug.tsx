import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/site/Layout";
import { SITE_URL, BRAND, getService } from "@/site/content";
import { POSTS, getPost } from "@/site/posts";
import { breadcrumb, pageHead } from "@/site/seo";
import { LeadGate, ToolStyles } from "@/site/tools/kit";
import { useState, type ReactNode } from "react";

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const p = getPost(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) => {
    if (!p) return {};
    const path = `/blog/${p.slug}`;
    return pageHead({
      title: p.metaTitle,
      description: p.description,
      path,
      jsonLd: [
        breadcrumb([["Início", "/"], ["Blog", "/blog"], [p.title, path]]),
        {
          "@type": "Article",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.date,
          inLanguage: "pt-BR",
          mainEntityOfPage: SITE_URL + path,
          author: { "@type": "Organization", name: BRAND },
          publisher: { "@id": `${SITE_URL}/#org` },
          ...(p.body.some((b) => b.t === "gate")
            ? {
                isAccessibleForFree: false,
                hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: ".gated" },
              }
            : {}),
        },
        {
          "@type": "FAQPage",
          mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    });
  },
  component: PostPage,
});

function PostPage() {
  const p = Route.useLoaderData();
  const [unlocked, setUnlocked] = useState(false);
  const svc = getService(p.service);
  const others = POSTS.filter((o) => o.slug !== p.slug);
  return (
    <SiteLayout>
      <PageHero crumbs={[["Início", "/"], ["Blog", "/blog"], ["Artigo"]]} h1={p.title} lead={p.intro}>
        <div className="meta">{BRAND} · {fmt(p.date)} · {p.minutes} min de leitura</div>
      </PageHero>
      <section className="pg">
        <div className="wrap">
          <article className="post">
            {p.image && (
              <figure className="pfig">
                <img src={p.image.src} alt={p.image.alt} width={1200} height={800} loading="eager" />
                <figcaption>{p.image.caption} <b>{p.image.credit}</b></figcaption>
              </figure>
            )}
            {(() => {
              const gi = p.body.findIndex((b) => b.t === "gate");
              const gate = gi >= 0 ? p.body[gi] : null;
              const before = gi >= 0 ? p.body.slice(0, gi) : p.body;
              const after = gi >= 0 ? p.body.slice(gi + 1) : [];
              const render = (list: typeof p.body, off: number): ReactNode[] =>
                list.map((b, k) => {
                  const i = off + k;
                  if (b.t === "h2") return <h2 key={i}>{b.v}</h2>;
                  if (b.t === "p") return <p key={i}>{b.v}</p>;
                  if (b.t === "ul") return <ul key={i}>{b.v.map((x) => <li key={x}>{x}</li>)}</ul>;
                  if (b.t === "table")
                    return (
                      <div className="tbl" key={i}>
                        <table>
                          <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                          <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                        </table>
                      </div>
                    );
                  if (b.t === "cta")
                    return (
                      <div className="pcta" key={i}>
                        <p>{b.v}</p>
                        <Link className="btn btn-lim" to={b.to}>{b.label} →</Link>
                      </div>
                    );
                  return null;
                });
              return (
                <>
                  {render(before, 0)}
                  {gate && gate.t === "gate" && !unlocked && (
                    <div className="tk">
                      <ToolStyles />
                      <LeadGate
                        origem="blog"
                        compact
                        botao="Continuar lendo →"
                        titulo={gate.titulo}
                        chamada={gate.chamada}
                        resultado={{ post: p.slug }}
                        unlocked={unlocked}
                        onUnlock={() => setUnlocked(true)}
                      />
                    </div>
                  )}
                  <div className={`gated${gate && !unlocked ? " lock" : ""}`} aria-hidden={gate && !unlocked ? true : undefined}>
                    {render(after, gi + 1)}
                    <h2>Perguntas frequentes</h2>
            {p.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
                  </div>
                </>
              );
            })()}
            {p.sources && (
              <p className="psrc">
                <strong>Fonte:</strong> {p.sources.join(" ")}
              </p>
            )}
            {svc && (
              <p style={{ marginTop: 28 }}>
                Serviço relacionado:{" "}
                <Link to="/servicos/$slug" params={{ slug: svc.slug }} style={{ textDecoration: "underline", fontWeight: 600 }}>{svc.short}</Link>
              </p>
            )}
            {others.length > 0 && (
              <>
                <h2>Leia também</h2>
                <ul>
                  {others.map((o) => (
                    <li key={o.slug}><Link to="/blog/$slug" params={{ slug: o.slug }} style={{ textDecoration: "underline" }}>{o.title}</Link></li>
                  ))}
                </ul>
              </>
            )}
            <p className="disc2">Conteúdo informativo, com base nas normas vigentes na data de publicação. Cada empresa tem particularidades: confirme o seu caso com um profissional de segurança do trabalho.</p>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
