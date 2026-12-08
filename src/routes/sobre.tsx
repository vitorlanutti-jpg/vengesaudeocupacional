import { createFileRoute } from "@tanstack/react-router";
import imgBruno from "../../socio-bruno.jpg";
import imgVitor from "../../socio-vitor.jpg";
import imgLincoln from "../../socio-lincoln.jpg";
import { PageHero, SiteLayout } from "@/site/Layout";
import { CLIENTES, GOOGLE_REVIEWS } from "@/site/content";
import { breadcrumb, pageHead } from "@/site/seo";

const TEAM = [
  { img: imgBruno, name: "Bruno Sitolino", role: "Engenheiro e técnico em segurança do trabalho", text: "Especialista em departamento pessoal. Une a rotina trabalhista da empresa com as exigências de SST.", tags: ["Departamento pessoal", "Membro BNI"] },
  { img: imgVitor, name: "Vitor Lanutti Godoy", role: "Engenheiro e técnico em segurança do trabalho", text: "Docente de segurança do trabalho no Senac e 10 anos de SST em grandes indústrias.", tags: ["Docente Senac", "ABHO nº 2063"] },
  { img: imgLincoln, name: "Lincoln Sitolino", role: "Advogado e empresário", text: "Há 10 anos ajuda empresários a aumentar o lucro sem depender de vender mais. Mais de R$ 300 mil em lucro gerado.", tags: ["Advocacia", "Gestão e lucro"] },
];

export const Route = createFileRoute("/sobre")({
  head: () =>
    pageHead({
      title: "Sobre a Venge e os sócios | Segurança do Trabalho em Presidente Prudente",
      description:
        "Conheça a Venge Saúde Ocupacional e seus sócios: engenheiros e técnicos de segurança do trabalho e advocacia, atendendo indústria, agro, comércio e serviços do Oeste Paulista.",
      path: "/sobre",
      jsonLd: breadcrumb([["Início", "/"], ["Sobre", "/sobre"]]),
    }),
  component: () => (
    <SiteLayout>
      <PageHero
        crumbs={[["Início", "/"], ["Sobre"]]}
        h1="Técnica de campo, visão de negócio."
        lead="A Venge nasceu em Presidente Prudente para atender a indústria, o agronegócio, o comércio e os serviços do Oeste Paulista. Segurança do trabalho, departamento pessoal e inteligência tributária no mesmo time."
      />
      <section className="pg">
        <div className="wrap">
          <div className="grid g3 team">
            {TEAM.map((p) => (
              <article className="person" key={p.name}>
                <img src={p.img} alt={`${p.name}, sócio da Venge`} loading="lazy" />
                <h3>{p.name}</h3>
                <div className="role">{p.role}</div>
                <p>{p.text}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="blk" style={{ marginTop: 40, textAlign: "center" }}>
            <h2>Empresas que atendemos</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", marginTop: 16 }}>
              {CLIENTES.map((c) => (
                <span key={c.nome} style={{ background: c.bg, borderRadius: 12, width: 150, height: 96, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "1px solid var(--line)" }}>
                  <img src={c.src} alt={c.nome} loading="lazy" style={{ maxWidth: 130, maxHeight: 80, objectFit: "contain" }} />
                </span>
              ))}
            </div>
            <p style={{ marginTop: 18 }}>
              <a href={GOOGLE_REVIEWS.url} target="_blank" rel="noopener">
                <b>{GOOGLE_REVIEWS.rating} ★★★★★</b> · {GOOGLE_REVIEWS.count} avaliações no Google
              </a>
            </p>
          </div>
          <div className="badges" style={{ marginTop: 34 }}>
            <span>Presidente Prudente · SP</span>
            <span>Atendimento no Oeste Paulista</span>
            <span>ABHO nº 2063</span>
            <span>Membro BNI</span>
          </div>
        </div>
      </section>
    </SiteLayout>
  ),
});
