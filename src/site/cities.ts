export type City = { slug: string; name: string; hub?: boolean; angle: string };

export const CITIES: City[] = [
  { slug: "presidente-prudente", name: "Presidente Prudente", hub: true, angle: "Presidente Prudente é a sede da Venge e o ponto de partida do atendimento no Oeste Paulista. É daqui que saem os programas, laudos, exames e treinamentos para empresas da cidade e da região." },
  { slug: "pirapozinho", name: "Pirapozinho", angle: "Em Pirapozinho o atendimento é próximo: a equipe se desloca para exames in company e treinamentos na empresa, sem que o trabalhador precise parar a operação para ir longe." },
  { slug: "regente-feijo", name: "Regente Feijó", angle: "Em Regente Feijó o atendimento é próximo: a equipe se desloca para exames in company e treinamentos na empresa, sem que o trabalhador precise parar a operação para ir longe." },
  { slug: "martinopolis", name: "Martinópolis", angle: "Em Martinópolis o atendimento é próximo: a equipe se desloca para exames in company e treinamentos na empresa, sem que o trabalhador precise parar a operação para ir longe." },
  { slug: "rancharia", name: "Rancharia", angle: "Rancharia fica na rota da indústria, do agro e dos transportes do Oeste Paulista. A Venge atende esses segmentos com PGR, laudos, exames e treinamentos conforme a atividade." },
  { slug: "dracena", name: "Dracena", angle: "Dracena fica na rota da indústria, do agro e dos transportes do Oeste Paulista. A Venge atende esses segmentos com PGR, laudos, exames e treinamentos conforme a atividade." },
  { slug: "adamantina", name: "Adamantina", angle: "Adamantina faz parte da expansão da Venge no Oeste Paulista. O atendimento é feito com agenda programada na região, o que permite organizar exames e treinamentos de várias empresas na mesma visita." },
  { slug: "osvaldo-cruz", name: "Osvaldo Cruz", angle: "Osvaldo Cruz faz parte da expansão da Venge no Oeste Paulista. O atendimento é feito com agenda programada na região, o que permite organizar exames e treinamentos de várias empresas na mesma visita." },
];

export const getCity = (slug: string) => CITIES.find((c) => c.slug === slug);

export const CITY_SERVICES = [
  { short: "PGR", text: "Programa de Gerenciamento de Riscos (NR-1), com inventário de riscos e plano de ação." },
  { short: "PCMSO e exames ocupacionais", text: "Programa de controle médico, ASO e exames admissional, periódico, de retorno, de mudança de risco e demissional." },
  { short: "LTCAT e LTIP", text: "Laudos para PPP, atividade especial, insalubridade e periculosidade." },
  { short: "Treinamentos de NR", text: "NR-35, NR-33, NR-10, NR-12, NR-6 e outras, com certificado." },
  { short: "eSocial SST", text: "Eventos S-2210, S-2220 e S-2240 enviados e conferidos." },
  { short: "FAP e RAT", text: "Análise do enquadramento e dos dados que formam a alíquota da folha." },
];
