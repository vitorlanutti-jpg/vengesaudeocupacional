import type { Faq } from "./content";
import { CITIES } from "./cities";

export type LocalCity = { slug: string; name: string; near: boolean };

// Cidades já atendidas (cities.ts) + vizinhas de Presidente Prudente, na ordem de proximidade da região.
const NEAR: Array<[string, string]> = [
  ["alvares-machado", "Álvares Machado"],
  ["presidente-bernardes", "Presidente Bernardes"],
  ["santo-anastacio", "Santo Anastácio"],
  ["presidente-venceslau", "Presidente Venceslau"],
  ["presidente-epitacio", "Presidente Epitácio"],
  ["teodoro-sampaio", "Teodoro Sampaio"],
  ["mirante-do-paranapanema", "Mirante do Paranapanema"],
  ["narandiba", "Narandiba"],
  ["taciba", "Taciba"],
  ["anhumas", "Anhumas"],
  ["indiana", "Indiana"],
  ["caiabu", "Caiabu"],
  ["sandovalina", "Sandovalina"],
  ["tarabai", "Tarabaí"],
  ["estrela-do-norte", "Estrela do Norte"],
  ["emilianopolis", "Emilianópolis"],
  ["santo-expedito", "Santo Expedito"],
  ["piquerobi", "Piquerobi"],
  ["maraba-paulista", "Marabá Paulista"],
  ["caiua", "Caiuá"],
];

export const LOCAL_CITIES: LocalCity[] = [
  ...CITIES.map((c) => ({ slug: c.slug, name: c.name, near: false })),
  ...NEAR.map(([slug, name]) => ({ slug, name, near: true })),
];

export const getLocalCity = (slug: string) => LOCAL_CITIES.find((c) => c.slug === slug);

export type LocalBlock = { h2: string; paras?: string[]; list?: string[] };

export type LocalPageData = {
  path: string;
  title: string;
  description: string;
  crumb: string;
  h1: string;
  lead: string;
  blocks: LocalBlock[];
  faq: Faq[];
  wa: string;
  related: Array<{ to: string; label: string }>;
};

export const admissionalBlocks = (city: string, isHub: boolean): LocalBlock[] => [
  {
    h2: `O que é o exame admissional`,
    paras: [
      `É o exame médico feito antes de o trabalhador começar a trabalhar na empresa. Ele faz parte do PCMSO (NR-7) e termina no ASO, o atestado em que o médico conclui se a pessoa está apta ou inapta para a função, considerando os riscos daquele cargo.`,
      `Esta página é para a empresa de ${city} que vai contratar. Se você é candidato aprovado em concurso público, o exame é marcado pelo órgão que está convocando, e a orientação vem do edital.`,
    ],
  },
  {
    h2: `Quando fazer em ${city}`,
    paras: [
      `Antes do primeiro dia de trabalho. Contratar e deixar o exame "para depois" é uma das infrações mais comuns na fiscalização, e o trabalhador não deve começar a atuar sem o ASO.`,
    ],
  },
  {
    h2: "Quem paga",
    paras: [`A empresa. O custo do exame ocupacional é do empregador e não pode ser descontado nem cobrado do candidato.`],
  },
  {
    h2: "O que a empresa precisa informar para marcar",
    list: [
      "Nome e documento do candidato, e a função para a qual será contratado",
      "Os riscos do cargo (ruído, trabalho em altura, produtos químicos, máquinas e outros), que definem os exames complementares",
      "A data prevista de início, para o exame sair antes dela",
    ],
  },
  {
    h2: "Exames que podem entrar além da consulta",
    paras: [
      `A consulta clínica é a base. Audiometria, espirometria, acuidade visual e exames de laboratório entram só quando o risco da função pede, conforme o PCMSO. Não existe pacote igual para todo cargo, e por isso o valor muda de uma função para outra.`,
    ],
  },
  {
    h2: "O que fica para a empresa depois do exame",
    list: [
      "Guardar o ASO do trabalhador, conforme os prazos da norma",
      "Registrar o exame no eSocial (evento S-2220) dentro do prazo",
      "Controlar a data do próximo exame periódico, definida pelo PCMSO",
    ],
  },
  ...(isHub
    ? []
    : [
        {
          h2: `Atendimento para empresas de ${city}`,
          paras: [
            `A Venge organiza o exame admissional dentro do PCMSO da empresa e acompanha o ASO e o eSocial. Para ${city}, a forma de atendimento (no local ou com agenda programada) é combinada no orçamento, conforme o número de contratações.`,
          ],
        },
      ]),
];

export const admissionalFaq = (city: string): Faq[] => [
  { q: `O exame admissional é obrigatório em ${city}?`, a: "Sim, em qualquer cidade. A obrigação vem da NR-7 e vale para toda empresa com empregados celetistas, antes de o trabalhador assumir a função." },
  { q: "Quem paga o exame admissional?", a: "O empregador. O custo não pode ser repassado ao candidato." },
  { q: "Qual o valor do exame admissional?", a: "Depende da função e dos exames complementares exigidos pelos riscos do cargo. Por isso o orçamento é feito pela função, e não por um preço único." },
  { q: "O candidato pode começar a trabalhar sem o ASO?", a: "Não. O ASO admissional deve estar emitido antes do início das atividades." },
  { q: "Preciso do exame admissional se o trabalhador acabou de sair de outro emprego?", a: "Sim. O exame é feito para a função e os riscos da nova empresa, mesmo que a pessoa tenha um exame recente de outro empregador." },
];

export const LOCAL_PAGES: Record<"tecnico" | "epi" | "extintor", LocalPageData> = {
  tecnico: {
    path: "/tecnico-em-seguranca-do-trabalho-presidente-prudente",
    title: "Técnico em segurança do trabalho em Presidente Prudente | Venge",
    description: "Quando a empresa precisa de um técnico em segurança do trabalho, o que ele faz e como contratar o serviço em Presidente Prudente e região.",
    crumb: "Técnico em segurança do trabalho",
    h1: "Técnico em segurança do trabalho em Presidente Prudente",
    lead: "Entenda quando a sua empresa precisa de um técnico em segurança do trabalho, o que ele faz no dia a dia e como contratar esse serviço sem pagar por mais do que a lei exige.",
    blocks: [
      {
        h2: "Quando a empresa precisa de um técnico",
        paras: [
          "A NR-4 define o SESMT, o serviço de segurança e medicina do trabalho. Ele depende do grau de risco da atividade (pelo CNAE) e do número de empregados, e o dimensionamento está no quadro da própria norma.",
          "Empresas menores muitas vezes não chegam ao mínimo do SESMT, mas continuam obrigadas a ter o PGR, o PCMSO e os treinamentos. Nesse caso, a empresa contrata o serviço de forma terceirizada, sem criar um cargo fixo.",
        ],
      },
      {
        h2: "O que o técnico faz",
        list: [
          "Inspeciona o ambiente e atualiza o inventário de riscos do PGR",
          "Define os EPIs por função e acompanha a entrega e o uso",
          "Orienta a CIPA ou o designado e participa da investigação de acidentes",
          "Programa e acompanha os treinamentos de NR",
          "Apoia o eSocial SST, com os eventos de SST e o controle dos exames",
        ],
      },
      {
        h2: "Como a Venge atua",
        paras: ["Você conta o ramo, o número de funcionários e o que já existe na empresa. A Venge indica se o caso pede acompanhamento por visitas programadas ou se bastam os programas e laudos, para a empresa não pagar por mais do que precisa."],
      },
    ],
    faq: [
      { q: "Toda empresa precisa ter um técnico em segurança do trabalho?", a: "Não. A obrigação de ter SESMT depende do grau de risco e do número de empregados (NR-4). Mesmo sem SESMT, a empresa precisa cumprir o PGR, o PCMSO e os treinamentos." },
      { q: "Posso contratar um técnico só por algumas horas por mês?", a: "Sim, quando a empresa não é obrigada a manter SESMT próprio. O formato é combinado conforme o risco e o porte." },
      { q: "A empresa com poucos funcionários precisa de PGR?", a: "Sim. O PGR vale para toda empresa com empregados. Os microempreendedores e as pequenas empresas têm regras simplificadas em parte dos casos, e o diagnóstico mostra o que se aplica." },
    ],
    wa: "Olá! Quero saber como funciona ter um técnico em segurança do trabalho na minha empresa (Presidente Prudente).",
    related: [
      { to: "/servicos/pgr", label: "PGR e gerenciamento de riscos" },
      { to: "/servicos/treinamentos-nr", label: "Treinamentos de NR" },
      { to: "/epi-presidente-prudente", label: "EPI: obrigações da empresa" },
    ],
  },
  epi: {
    path: "/epi-presidente-prudente",
    title: "EPI em Presidente Prudente: o que a empresa deve fornecer | Venge",
    description: "NR-6 explicada: quem paga o EPI, como escolher por função, CA, ficha de entrega e treinamento. Para empresas de Presidente Prudente e região.",
    crumb: "EPI",
    h1: "EPI em Presidente Prudente: o que a empresa precisa fornecer e comprovar",
    lead: "Comprar o EPI é só uma parte. A NR-6 exige o EPI certo para o risco, com CA válido, entrega registrada e treinamento. Veja o que a empresa precisa cumprir.",
    blocks: [
      {
        h2: "O que a NR-6 exige da empresa",
        list: [
          "Fornecer o EPI gratuitamente, adequado ao risco de cada função e em bom estado",
          "Usar apenas EPI com Certificado de Aprovação (CA) válido",
          "Treinar o trabalhador e tornar o uso obrigatório",
          "Substituir imediatamente o EPI danificado ou extraviado",
          "Cuidar da higienização e da manutenção periódica",
          "Registrar o fornecimento a cada trabalhador (ficha, livro ou sistema eletrônico)",
        ],
      },
      {
        h2: "Como saber qual EPI comprar para cada função",
        paras: [
          "O EPI correto sai do inventário de riscos do PGR: ruído pede protetor auricular, poeira e produtos químicos pedem respirador, queda pede cinto e trava-quedas, e assim por diante. Comprar por catálogo, sem o inventário, é o erro mais comum.",
          "O EPI também é a última barreira. O PGR primeiro procura eliminar ou reduzir o risco na origem, e usa o EPI quando isso não basta.",
        ],
      },
      {
        h2: "Como conferir o CA",
        paras: ["O CA é consultado no sistema CAEPI do governo federal, que mostra a validade e a descrição do equipamento. EPI com CA vencido não vale na fiscalização."],
      },
      {
        h2: "Quem paga e o que o trabalhador deve fazer",
        paras: ["O empregador paga o EPI, sempre. Ao trabalhador cabe usar, guardar, conservar e avisar quando o equipamento estiver danificado."],
      },
    ],
    faq: [
      { q: "A ficha de EPI é obrigatória?", a: "O registro da entrega é obrigatório. Pode ser em ficha, livro ou sistema eletrônico, e deve identificar o trabalhador, o EPI e o CA." },
      { q: "O trabalhador pode ser descontado se perder o EPI?", a: "O fornecimento é gratuito e a empresa deve substituir o equipamento danificado ou extraviado. Descontos dependem de regras específicas da lei trabalhista, e por isso convém consultar antes de aplicar." },
      { q: "De quanto em quanto tempo o EPI deve ser trocado?", a: "Não há prazo único. A troca depende do desgaste, da validade indicada pelo fabricante e das condições de uso." },
      { q: "Onde fica a lista de EPIs por função?", a: "No PGR, ligada ao inventário de riscos de cada função." },
    ],
    wa: "Olá! Quero orientação sobre quais EPIs a minha empresa (Presidente Prudente) precisa fornecer por função.",
    related: [
      { to: "/servicos/pgr", label: "PGR e gerenciamento de riscos" },
      { to: "/servicos/treinamentos-nr", label: "Treinamentos de NR (inclui uso de EPI)" },
      { to: "/extintor-presidente-prudente", label: "Extintor: o que a empresa precisa" },
    ],
  },
  extintor: {
    path: "/extintor-presidente-prudente",
    title: "Extintor de incêndio em Presidente Prudente: o que a empresa precisa | Venge",
    description: "Extintor na empresa: regras do Corpo de Bombeiros de SP e da NR-23, manutenção, sinalização e treinamento. Guia para empresas de Presidente Prudente.",
    crumb: "Extintor",
    h1: "Extintor de incêndio em Presidente Prudente: o que a empresa precisa ter e manter",
    lead: "Ter o extintor na parede não basta. Ele precisa ser do tipo certo, estar sinalizado, ter manutenção em dia e os trabalhadores precisam saber usar.",
    blocks: [
      {
        h2: "Quais normas valem",
        paras: [
          "Em São Paulo, o Corpo de Bombeiros regula a proteção contra incêndio (Decreto Estadual 63.911/2018 e Instruções Técnicas, entre elas a que trata de extintores). Do lado trabalhista, a NR-23 trata da proteção contra incêndios nos locais de trabalho.",
          "O tipo e a quantidade de extintores dependem da área, da atividade e da classe de fogo mais provável (papel e madeira, líquidos inflamáveis, equipamentos elétricos), e o projeto do imóvel define o que está exigido.",
        ],
      },
      {
        h2: "O que a empresa deve manter em dia",
        list: [
          "Extintores nos tipos e quantidade exigidos, desobstruídos e sinalizados",
          "Manutenção periódica e recarga por empresa habilitada, conforme a ABNT NBR 12962",
          "Etiqueta e selo de manutenção visíveis em cada aparelho",
          "Inspeção visual regular pela própria empresa (lacre, pressão e acesso)",
          "Trabalhadores treinados no uso e no plano de emergência",
        ],
      },
      {
        h2: "O papel da SST",
        paras: [
          "O PGR deve considerar o risco de incêndio da atividade, e o treinamento dos trabalhadores faz parte das medidas de prevenção. A Venge cuida da parte de SST: avaliação do risco, treinamentos e documentação. A venda e a manutenção do aparelho são feitas por empresa específica de extintores.",
        ],
      },
    ],
    faq: [
      { q: "De quanto em quanto tempo o extintor precisa de manutenção?", a: "A manutenção segue a ABNT NBR 12962, com prazos de inspeção, recarga e teste hidrostático. Confira a data na etiqueta do aparelho e com a empresa que faz a manutenção." },
      { q: "Quantos extintores minha empresa precisa?", a: "Depende da área, da atividade e da classe de fogo, conforme as regras do Corpo de Bombeiros. O projeto de prevenção do imóvel traz a quantidade exigida." },
      { q: "Preciso treinar os funcionários para usar o extintor?", a: "Sim. O trabalhador precisa saber usar o equipamento e seguir o plano de emergência. A necessidade de brigada de incêndio depende da edificação e da atividade." },
    ],
    wa: "Olá! Quero orientação de SST sobre extintor e prevenção de incêndio na minha empresa (Presidente Prudente).",
    related: [
      { to: "/servicos/treinamentos-nr", label: "Treinamentos de NR" },
      { to: "/servicos/pgr", label: "PGR e gerenciamento de riscos" },
      { to: "/epi-presidente-prudente", label: "EPI: obrigações da empresa" },
    ],
  },
};
