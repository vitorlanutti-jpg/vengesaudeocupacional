// Cálculos das ferramentas gratuitas. Funções puras, sem tela, para poder testar.

// ---------- Custo real de um funcionário (CLT) ----------
export type Regime = "simples" | "simples4" | "presumido";

export type CustoIn = {
  salario: number;
  regime: Regime;
  rat: number; // 1, 2 ou 3 (%)
  fap: number; // multiplicador do FAP (0,5 a 2)
  terceiros: number; // % (Sistema S, salário-educação, Incra)
  vt: number; // custo mensal total do vale-transporte
  va: number; // vale-alimentação ou refeição, mensal
  saude: number; // plano de saúde, mensal
  outros: number; // outros benefícios, mensal
  provisaoMulta: boolean; // provisionar a multa de 40% do FGTS
};

export type CustoOut = {
  salario: number;
  decimoTerceiro: number;
  ferias: number;
  tercoFerias: number;
  base: number;
  inss: number;
  rat: number;
  terceiros: number;
  fgts: number;
  multaFgts: number;
  vtEmpresa: number;
  va: number;
  saude: number;
  outros: number;
  total: number;
  anual: number;
  multiplicador: number;
};

export function custoFuncionario(p: CustoIn): CustoOut {
  const salario = p.salario;
  const decimoTerceiro = salario / 12;
  const ferias = salario / 12;
  const tercoFerias = salario / 12 / 3;
  const base = salario + decimoTerceiro + ferias + tercoFerias;
  const patronal = p.regime !== "simples"; // Simples (anexos I, II, III e V) já inclui a CPP no DAS
  const inss = patronal ? base * 0.2 : 0;
  const ratV = patronal ? base * (p.rat / 100) * p.fap : 0;
  const terceiros = p.regime === "presumido" ? base * (p.terceiros / 100) : 0;
  const fgts = base * 0.08;
  const multaFgts = p.provisaoMulta ? fgts * 0.4 : 0;
  const vtEmpresa = Math.max(0, p.vt - Math.min(p.vt, salario * 0.06));
  const total =
    base + inss + ratV + terceiros + fgts + multaFgts + vtEmpresa + p.va + p.saude + p.outros;
  return {
    salario,
    decimoTerceiro,
    ferias,
    tercoFerias,
    base,
    inss,
    rat: ratV,
    terceiros,
    fgts,
    multaFgts,
    vtEmpresa,
    va: p.va,
    saude: p.saude,
    outros: p.outros,
    total,
    anual: total * 12,
    multiplicador: salario > 0 ? total / salario : NaN,
  };
}

// ---------- Absenteísmo e rotatividade ----------
export type AbsIn = {
  funcionarios: number;
  diasMes: number; // dias de trabalho por mês por pessoa
  custoMensal: number; // custo total mensal de um funcionário
  diasAusentes: number; // dias de ausência não planejada por mês, somando todos
  extraAusencia: number; // % extra de custo para cobrir a ausência (hora extra, perda)
  desligamentos: number; // nos últimos 12 meses
  salarioMedio: number;
  pctSemJustaCausa: number; // % dos desligamentos por iniciativa da empresa
  anosDeCasa: number; // tempo médio de casa dos desligados
  recrutamento: number; // R$ por contratação
  treinamento: number; // R$ por contratação
  mesesRampa: number;
  produtividadeRampa: number; // % da produtividade plena durante a rampa
};

export type AbsOut = {
  taxaAbsenteismo: number;
  custoAbsAno: number;
  taxaRotatividade: number;
  avisoPrevio: number;
  multaFgts: number;
  custoPorDesligamento: number;
  custoRotAno: number;
  total: number;
  folhaAno: number;
  pctFolha: number;
};

export function absenteismoRotatividade(p: AbsIn): AbsOut {
  const diasPrevistos = p.funcionarios * p.diasMes;
  const taxaAbsenteismo = diasPrevistos > 0 ? p.diasAusentes / diasPrevistos : 0;
  const custoDia = p.diasMes > 0 ? p.custoMensal / p.diasMes : 0;
  const custoAbsAno = p.diasAusentes * 12 * custoDia * (1 + p.extraAusencia / 100);
  const taxaRotatividade = p.funcionarios > 0 ? p.desligamentos / p.funcionarios : 0;
  // Aviso prévio proporcional: 30 dias + 3 dias por ano completo de serviço, até 90 (Lei 12.506/2011)
  const diasAviso = Math.min(90, 30 + 3 * Math.floor(Math.max(0, p.anosDeCasa)));
  const share = Math.min(1, Math.max(0, p.pctSemJustaCausa / 100));
  const avisoPrevio = p.salarioMedio * (diasAviso / 30) * share;
  // Multa de 40% sobre o saldo do FGTS; saldo aproximado como 8% do salário por mês de casa
  const multaFgts = 0.4 * 0.08 * p.salarioMedio * 12 * Math.max(0, p.anosDeCasa) * share;
  const rampa =
    p.mesesRampa * p.custoMensal * (1 - Math.min(100, Math.max(0, p.produtividadeRampa)) / 100);
  const custoPorDesligamento = avisoPrevio + multaFgts + p.recrutamento + p.treinamento + rampa;
  const custoRotAno = custoPorDesligamento * p.desligamentos;
  const total = custoAbsAno + custoRotAno;
  const folhaAno = p.funcionarios * p.custoMensal * 12;
  return {
    taxaAbsenteismo,
    custoAbsAno,
    taxaRotatividade,
    avisoPrevio,
    multaFgts,
    custoPorDesligamento,
    custoRotAno,
    total,
    folhaAno,
    pctFolha: folhaAno > 0 ? total / folhaAno : 0,
  };
}

// ---------- Calendário 2027 ----------
export type Obrigacao = {
  data: string; // AAAA-MM-DD
  nome: string;
  quem: "todas" | "simples" | "empregados";
  tipo: "Obrigação" | "Rotina sugerida";
  nota: string;
};

// Feriados nacionais de 2027 (Páscoa em 28/03/2027 → Sexta-feira Santa em 26/03).
export const FERIADOS_2027: Record<string, string> = {
  "2027-01-01": "Confraternização Universal",
  "2027-03-26": "Sexta-feira Santa",
  "2027-04-21": "Tiradentes",
  "2027-05-01": "Dia do Trabalho",
  "2027-09-07": "Independência do Brasil",
  "2027-10-12": "Nossa Senhora Aparecida",
  "2027-11-02": "Finados",
  "2027-11-15": "Proclamação da República",
  "2027-11-20": "Consciência Negra",
  "2027-12-25": "Natal",
};

const d2 = (n: number) => String(n).padStart(2, "0");
export const iso = (m: number, d: number) => `2027-${d2(m)}-${d2(d)}`;

export function obrigacoes2027(): Obrigacao[] {
  const out: Obrigacao[] = [];
  for (let m = 1; m <= 12; m++) {
    out.push({
      data: iso(m, 20),
      nome: "DAS do Simples Nacional",
      quem: "simples",
      tipo: "Obrigação",
      nota: "Vence todo dia 20 (competência do mês anterior).",
    });
    out.push({
      data: iso(m, 20),
      nome: "Recolhimento do FGTS (FGTS Digital)",
      quem: "empregados",
      tipo: "Obrigação",
      nota: "Vence todo dia 20, por Pix, referente ao mês anterior.",
    });
    out.push({
      data: iso(m, 15),
      nome: "eSocial SST: eventos S-2220 (exames) e S-2240 (ambiente)",
      quem: "empregados",
      tipo: "Obrigação",
      nota: "Até o dia 15 do mês seguinte ao exame, à admissão ou à mudança dos fatores ambientais.",
    });
    out.push({
      data: iso(m, 28),
      nome: "Conferir exames, treinamentos e eventos do eSocial a vencer",
      quem: "empregados",
      tipo: "Rotina sugerida",
      nota: "Revisão mensal para não deixar nada vencer: ASO, treinamentos de NR e envios.",
    });
  }
  out.push({
    data: iso(3, 31),
    nome: "DEFIS (declaração anual do Simples Nacional)",
    quem: "simples",
    tipo: "Obrigação",
    nota: "Até 31 de março, ano-calendário 2026.",
  });
  out.push({
    data: iso(11, 30),
    nome: "13º salário: 1ª parcela",
    quem: "empregados",
    tipo: "Obrigação",
    nota: "Até 30 de novembro (Lei 4.749/1965).",
  });
  out.push({
    data: iso(12, 20),
    nome: "13º salário: 2ª parcela",
    quem: "empregados",
    tipo: "Obrigação",
    nota: "Até 20 de dezembro (Lei 4.749/1965).",
  });
  out.push({
    data: iso(1, 15),
    nome: "Revisar o PGR e o PCMSO do ano",
    quem: "empregados",
    tipo: "Rotina sugerida",
    nota: "Confira a data da última revisão do PGR e a validade dos exames de cada trabalhador.",
  });
  return out.sort((a, b) =>
    a.data === b.data ? a.nome.localeCompare(b.nome) : a.data < b.data ? -1 : 1,
  );
}

export function diaNaoUtil(data: string): string | null {
  const [y, m, d] = data.split("-").map(Number);
  const dt = new Date(Date.UTC(y ?? 2027, (m ?? 1) - 1, d ?? 1));
  const dow = dt.getUTCDay();
  if (dow === 0) return "domingo";
  if (dow === 6) return "sábado";
  return FERIADOS_2027[data] ?? null;
}

// Quando o dia 20 não é útil: o FGTS Digital antecipa para o dia útil anterior (MTE/Caixa);
// o DAS do Simples Nacional prorroga para o primeiro dia útil seguinte (Resolução CGSN 140/2018).
export function ajusteNaoUtil(nome: string, data: string): { regra: string; data: string } | null {
  if (!diaNaoUtil(data)) return null;
  const antecipa = nome.startsWith("Recolhimento do FGTS");
  const prorroga = nome.startsWith("DAS");
  if (!antecipa && !prorroga) return null;
  const [y, m, d] = data.split("-").map(Number);
  const step = antecipa ? -1 : 1;
  let dt = new Date(Date.UTC(y ?? 2027, (m ?? 1) - 1, d ?? 1));
  let out = data;
  for (let i = 0; i < 10 && diaNaoUtil(out); i++) {
    dt = new Date(dt.getTime() + step * 86400000);
    out = `${dt.getUTCFullYear()}-${d2(dt.getUTCMonth() + 1)}-${d2(dt.getUTCDate())}`;
  }
  return { regra: antecipa ? "antecipado" : "prorrogado", data: out };
}

export function diaSemana(data: string): string {
  const [y, m, d] = data.split("-").map(Number);
  const dt = new Date(Date.UTC(y ?? 2027, (m ?? 1) - 1, d ?? 1));
  return ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][dt.getUTCDay()] ?? "";
}

const icsEsc = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function toIcs(items: Obrigacao[]): string {
  const stamp = "20261201T120000Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Venge Saude Ocupacional//Calendario 2027//PT-BR",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Obrigações 2027 (Venge)",
  ];
  items.forEach((o, i) => {
    const [y, m, d] = o.data.split("-").map(Number);
    const start = `${y}${d2(m ?? 1)}${d2(d ?? 1)}`;
    const next = new Date(Date.UTC(y ?? 2027, (m ?? 1) - 1, (d ?? 1) + 1));
    const end = `${next.getUTCFullYear()}${d2(next.getUTCMonth() + 1)}${d2(next.getUTCDate())}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:venge-2027-${i}-${start}@vengesaudeocupacional.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${icsEsc(o.nome)}`,
      `DESCRIPTION:${icsEsc(o.nota + " Confirme os prazos com a sua contabilidade.")}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEsc(o.nome)}`,
      "TRIGGER:-P3D",
      "END:VALARM",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

// ---------- Radar de gestão ----------
export type Pilar = { id: string; nome: string; dica: string; perguntas: [string, string, string] };

export const PILARES: Pilar[] = [
  {
    id: "fin",
    nome: "Finanças",
    dica: "Monte um fluxo de caixa de 12 meses e revise todo mês, separando o dinheiro da empresa do dinheiro dos sócios.",
    perguntas: [
      "Você sabe, hoje, quanto terá em caixa daqui a 90 dias?",
      "O dinheiro da empresa é separado do dinheiro pessoal dos sócios?",
      "Você conhece a margem de lucro de cada produto ou serviço?",
    ],
  },
  {
    id: "pes",
    nome: "Pessoas",
    dica: "Defina funções por escrito, combine metas simples com cada pessoa e converse individualmente todo mês.",
    perguntas: [
      "Cada pessoa sabe exatamente o que se espera dela e como será avaliada?",
      "Existe conversa individual de feedback pelo menos a cada trimestre?",
      "Você acompanha faltas, atestados e saídas para entender o que está acontecendo?",
    ],
  },
  {
    id: "pro",
    nome: "Processos",
    dica: "Escolha os três processos que mais dão retrabalho e escreva o passo a passo de cada um, com responsável.",
    perguntas: [
      "As tarefas principais têm passo a passo escrito?",
      "A empresa funciona bem quando o dono ou o gestor se ausenta por uma semana?",
      "Os erros e retrabalhos são registrados e discutidos?",
    ],
  },
  {
    id: "ven",
    nome: "Vendas",
    dica: "Registre cada oportunidade em um funil simples e defina uma meta mensal de contatos e propostas.",
    perguntas: [
      "Você conhece quantos clientes novos entram por mês e de onde vêm?",
      "Existe um registro das propostas enviadas e do que aconteceu com cada uma?",
      "Os clientes atuais são contatados com regularidade, e não só quando reclamam?",
    ],
  },
  {
    id: "seg",
    nome: "Segurança e compliance",
    dica: "Regularize primeiro o que a fiscalização pede: PGR, PCMSO, exames em dia, treinamentos e eventos do eSocial.",
    perguntas: [
      "Os exames ocupacionais (ASO) de todos os trabalhadores estão dentro da validade?",
      "A empresa tem PGR e PCMSO atualizados, e os treinamentos exigidos por função em dia?",
      "Os prazos fiscais e trabalhistas são acompanhados por um calendário com responsável?",
    ],
  },
];

export const RESPOSTAS: Array<[number, string]> = [
  [0, "Não"],
  [1, "Em parte"],
  [2, "Sim"],
];

export function notasPilares(
  r: Record<string, number>,
): Array<{ id: string; nome: string; nota: number }> {
  return PILARES.map((p) => {
    let soma = 0;
    p.perguntas.forEach((_, i) => {
      soma += r[`${p.id}${i}`] ?? 0;
    });
    return { id: p.id, nome: p.nome, nota: Math.round((soma / 6) * 100) };
  });
}

// ---------- Gerador de vaga e roteiro de entrevista ----------
export const COMPETENCIAS: Record<string, [string, string]> = {
  Responsabilidade: [
    "Conte uma situação em que você assumiu um erro seu. O que fez em seguida?",
    "Descreva um compromisso que você cumpriu mesmo com dificuldades.",
  ],
  "Trabalho em equipe": [
    "Conte sobre um trabalho em grupo em que houve discordância. Como foi resolvido?",
    "Quando foi a última vez que você ajudou um colega a entregar algo? O que você fez?",
  ],
  Comunicação: [
    "Dê um exemplo de quando você precisou explicar algo complicado para alguém. Como fez?",
    "Conte uma vez em que uma mensagem sua foi mal entendida. O que mudou depois?",
  ],
  "Resolução de problemas": [
    "Descreva um problema inesperado no trabalho. Como você agiu, passo a passo?",
    "Conte uma situação em que você não sabia a resposta. Como foi atrás?",
  ],
  Organização: [
    "Como você organiza o seu dia quando tem várias tarefas urgentes?",
    "Conte uma situação em que um prazo apertou. O que você priorizou e por quê?",
  ],
  "Atendimento ao cliente": [
    "Conte um atendimento difícil que você fez. Qual foi o resultado?",
    "O que você faz quando o cliente pede algo que a empresa não pode atender?",
  ],
  Liderança: [
    "Conte uma vez em que você orientou alguém menos experiente. O que aconteceu?",
    "Como você dá um retorno difícil a alguém da equipe?",
  ],
  "Cuidado com segurança e normas": [
    "Conte uma situação em que você viu algo inseguro no trabalho. O que fez?",
    "Como você lida com uma regra que acha desnecessária, mas é obrigatória?",
  ],
};

export type VagaIn = {
  empresa: string;
  sobre: string;
  cargo: string;
  nivel: string;
  area: string;
  cidade: string;
  regime: string;
  jornada: string;
  faixa: string;
  atividades: string;
  requisitos: string;
  diferenciais: string;
  beneficios: string;
  competencias: string[];
};

const linhas = (s: string) =>
  s
    .split("\n")
    .map((x) => x.replace(/^[-•*\s]+/, "").trim())
    .filter(Boolean);
const lista = (xs: string[]) => xs.map((x) => `• ${x}`).join("\n");

export function gerarVaga(v: VagaIn): { anuncio: string; roteiro: string; checklist: string } {
  const at = linhas(v.atividades),
    rq = linhas(v.requisitos),
    df = linhas(v.diferenciais),
    bn = linhas(v.beneficios);
  const titulo = `${v.cargo}${v.nivel ? ` (${v.nivel})` : ""}`;
  const partes = [
    `VAGA: ${titulo}`,
    `${v.empresa}${v.cidade ? ` · ${v.cidade}` : ""}`,
    "",
    v.sobre.trim() ? `Sobre a empresa\n${v.sobre.trim()}\n` : "",
    at.length ? `O que você vai fazer\n${lista(at)}\n` : "",
    rq.length ? `O que precisamos que você tenha\n${lista(rq)}\n` : "",
    df.length ? `Será um diferencial\n${lista(df)}\n` : "",
    bn.length ? `O que oferecemos\n${lista(bn)}\n` : "",
    `Contratação: ${v.regime}${v.jornada ? ` · Jornada: ${v.jornada}` : ""}${v.faixa.trim() ? ` · Remuneração: ${v.faixa.trim()}` : ""}`,
    "",
    "Para se candidatar, responda este anúncio com seu currículo e conte, em poucas linhas, por que essa vaga faz sentido para você.",
  ].filter((x, i, arr) => !(x === "" && arr[i - 1] === ""));
  const anuncio = partes.join("\n").trim();

  const perg: string[] = [];
  perg.push("Abertura: conte um pouco da sua trajetória e o que te chamou atenção nesta vaga.");
  at.slice(0, 4).forEach((a) =>
    perg.push(
      `Sobre "${a}": conte uma situação real em que você fez algo parecido. O que você fez e qual foi o resultado?`,
    ),
  );
  v.competencias.forEach((c) => {
    const q = COMPETENCIAS[c];
    if (q) perg.push(`[${c}] ${q[0]}`);
  });
  perg.push("Expectativas: o que você precisa de uma empresa para fazer o seu melhor trabalho?");
  perg.push("Fechamento: qual a sua disponibilidade para começar e qual pretensão salarial?");
  const roteiro = [
    `ROTEIRO DE ENTREVISTA: ${titulo}`,
    "",
    "Como conduzir: faça as mesmas perguntas a todos os candidatos, peça exemplos reais (o que fez, como fez, resultado) e anote o que a pessoa disse, não a impressão.",
    "",
    ...perg.map((p, i) => `${i + 1}. ${p}`),
    "",
    "Notas de 1 a 5 por pergunta",
    "1 = não respondeu ou deu resposta vaga · 3 = deu um exemplo, mas sem resultado claro · 5 = exemplo real, com ação própria e resultado.",
    "",
    "Pontos de atenção: culpa sempre os outros, não consegue dar exemplos, contradiz o currículo, não respeita combinados já na entrevista.",
  ].join("\n");

  const checklist = [
    "ANTES DE CONTRATAR",
    "• Confirme as referências e os documentos do candidato.",
    "• Faça o exame admissional (ASO) antes de a pessoa começar a trabalhar (NR-7).",
    "• Registre o trabalhador e deixe o contrato assinado antes do primeiro dia.",
    "• Entregue os EPIs necessários com ficha assinada e faça a integração de segurança.",
    "",
    "CUIDADOS COM O ANÚNCIO",
    "• Não exija idade, sexo, estado civil, cor ou aparência: isso pode configurar discriminação (Lei 9.029/1995).",
    "• Informe a faixa salarial só se for possível cumprir o que foi anunciado.",
  ].join("\n");
  return { anuncio, roteiro, checklist };
}
