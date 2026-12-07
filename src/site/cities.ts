export type City = { slug: string; name: string; hub?: boolean };

export const CITIES: City[] = [
  { slug: "presidente-prudente", name: "Presidente Prudente", hub: true },
  { slug: "pirapozinho", name: "Pirapozinho" },
  { slug: "regente-feijo", name: "Regente Feijó" },
  { slug: "martinopolis", name: "Martinópolis" },
  { slug: "rancharia", name: "Rancharia" },
  { slug: "dracena", name: "Dracena" },
  { slug: "adamantina", name: "Adamantina" },
  { slug: "osvaldo-cruz", name: "Osvaldo Cruz" },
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
