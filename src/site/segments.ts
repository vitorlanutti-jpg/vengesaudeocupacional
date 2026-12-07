export type Segment = {
  slug: string;
  name: string;
  h1: string;
  lead: string;
  pain: string;
  services: Array<[string, string]>;
  mistakes: string[];
  faq: Array<{ q: string; a: string }>;
};

export const SEGMENTS: Segment[] = [
  {
    slug: "industria",
    name: "Indústria",
    h1: "SST para indústrias de Presidente Prudente e região",
    lead: "Máquinas, ruído, agentes químicos e eletricidade exigem documentos e treinamentos específicos. A Venge organiza tudo para a indústria passar por uma fiscalização sem susto.",
    pain: "Na indústria, a dor é a combinação de acidente e fiscalização: um acidente com máquina expõe PGR, treinamentos e laudos de uma vez.",
    services: [
      ["PGR com inventário por setor", "Riscos de máquinas, ruído, químicos e eletricidade, com plano de ação."],
      ["NR-12 e NR-10", "Treinamentos e orientação para operação segura de máquinas e instalações elétricas."],
      ["LTCAT e LTIP", "Laudos para PPP, atividade especial, insalubridade e periculosidade."],
      ["PCMSO com exames por função", "Audiometria para ruído e demais exames conforme o risco de cada função."],
      ["FAP e RAT", "Conferência dos dados que compõem a alíquota da folha."],
    ],
    mistakes: ["Máquina sem proteção ou sem procedimento de operação", "Exame de audiometria fora da periodicidade", "PPP preenchido sem LTCAT atualizado"],
    faq: [
      { q: "Quais NRs mais pesam na indústria?", a: "Depende da atividade. Costumam aparecer a NR-12 (máquinas), a NR-10 (eletricidade), a NR-6 (EPI) e a NR-15 (insalubridade), além da NR-1 e da NR-7." },
      { q: "A indústria precisa de LTCAT?", a: "Quando há exposição a agentes nocivos, como ruído ou agentes químicos, o LTCAT sustenta o PPP e o S-2240. A avaliação do ambiente diz se há exposição." },
    ],
  },
  {
    slug: "agronegocio",
    name: "Agronegócio",
    h1: "SST para o agronegócio no Oeste Paulista",
    lead: "Trabalho rural tem norma própria, a NR-31, e riscos que vão de máquinas e agrotóxicos a silos e trabalho em altura. A Venge adapta o gerenciamento de riscos à realidade da propriedade.",
    pain: "No campo, a dor é a informalidade documental: a rotina existe, mas os registros de treinamento, exame e EPI não estão no papel.",
    services: [
      ["Gerenciamento de riscos conforme a NR-31", "Levantamento dos riscos da propriedade e plano de ação."],
      ["PCMSO rural", "Exames conforme a atividade e os agentes a que o trabalhador está exposto."],
      ["NR-35, NR-33 e NR-12", "Trabalho em altura, silos e espaços confinados, e segurança em máquinas."],
      ["eSocial SST", "Eventos S-2210, S-2220 e S-2240 conferidos com os documentos."],
      ["FAP e RAT", "Análise do enquadramento e dos acidentes registrados."],
    ],
    mistakes: ["Trabalhador de safra sem exame admissional", "Aplicação de agrotóxico sem treinamento e registro de EPI", "Silo ou tanque sem procedimento de acesso"],
    faq: [
      { q: "Propriedade rural precisa de PCMSO?", a: "Quando há empregados, sim, nos termos da NR-31 e da NR-7. O conteúdo depende dos riscos da atividade." },
      { q: "Como registrar o trabalho de safra?", a: "O ASO admissional e os registros de treinamento e EPI valem para cada contratação. Reúna tudo em um arquivo por trabalhador." },
    ],
  },
  {
    slug: "comercio-e-servicos",
    name: "Comércio e serviços",
    h1: "SST para comércio e serviços em Presidente Prudente",
    lead: "Lojas, escritórios, clínicas e prestadores de serviço também precisam de PGR, PCMSO e ASO. Aqui o desafio é cumprir sem custo alto nem burocracia.",
    pain: "No comércio e nos serviços, a dor é custo e burocracia: o dono quer cumprir a lei sem montar um departamento.",
    services: [
      ["PGR adequado ao porte", "Documento proporcional à atividade, com os riscos reais do negócio."],
      ["PCMSO e ASO", "Exames admissional, periódico e demissional sem complicação."],
      ["Ergonomia e riscos de escritório", "Postura, mobiliário e organização do trabalho."],
      ["Venge Essencial", "Pacote básico de SST para pequenas empresas, por R$ 59,90."],
      ["eSocial SST", "Envio dos eventos obrigatórios com acompanhamento de prazos."],
    ],
    mistakes: ["Achar que loja pequena não precisa de nada", "ASO vencido de funcionário antigo", "Eventos de SST sem envio no eSocial"],
    faq: [
      { q: "Loja pequena também precisa de PGR?", a: "Em regra, empresas com empregados precisam gerenciar riscos. A NR-1 traz tratamento diferenciado para MEI, ME e EPP em situações específicas." },
      { q: "O que é o Venge Essencial?", a: "É o pacote básico de SST da Venge para pequenas empresas. A página do Essencial detalha o que está incluído." },
    ],
  },
  {
    slug: "construcao-civil",
    name: "Construção civil",
    h1: "SST para construção civil em Presidente Prudente e região",
    lead: "Obra concentra os riscos mais fiscalizados: altura, espaço confinado, eletricidade e máquinas. A Venge cuida do PGR da obra, dos exames e dos treinamentos in company.",
    pain: "Na obra, a dor é o volume e a rotatividade: muitos trabalhadores entrando e saindo, cada um com exame e treinamento a comprovar.",
    services: [
      ["PGR conforme a NR-18", "Gerenciamento de riscos da obra, que substituiu o PCMAT."],
      ["NR-35, NR-33 e NR-10", "Treinamentos in company, com certificado, para altura, espaço confinado e eletricidade."],
      ["Exames por obra", "ASO admissional e demais exames conforme as funções da obra."],
      ["Controle de vencimentos", "Calendário de exames e treinamentos por trabalhador."],
    ],
    mistakes: ["Trabalhador em altura sem certificado de NR-35 válido", "Andaime e proteção coletiva sem inspeção", "ASO admissional fora da data de início"],
    faq: [
      { q: "O PCMAT ainda existe?", a: "Com a revisão da NR-18, o gerenciamento de riscos da obra passou a ser feito pelo PGR." },
      { q: "Dá para fazer treinamento na obra?", a: "Sim, treinamentos in company podem ser agendados no local, respeitando a carga horária e a parte prática de cada NR." },
    ],
  },
  {
    slug: "transportes-e-logistica",
    name: "Transportes e logística",
    h1: "SST para transportadoras e logística no Oeste Paulista",
    lead: "Motoristas, ajudantes e operadores de empilhadeira têm riscos próprios: jornada, ergonomia, movimentação de cargas e acidentes. A Venge organiza o PGR, o PCMSO e os treinamentos da operação.",
    pain: "No transporte, a dor é a gestão de gente em movimento: exames e treinamentos precisam acompanhar quem está na estrada.",
    services: [
      ["PGR da operação", "Riscos de motoristas, pátio, carga e descarga."],
      ["PCMSO e ASO", "Exames conforme a função, com controle de vencimentos."],
      ["NR-11 e treinamentos de operação", "Movimentação e armazenagem de materiais, como empilhadeiras."],
      ["Ergonomia", "Postura, esforço e organização do trabalho de motoristas e ajudantes."],
      ["eSocial SST", "Eventos conferidos e enviados no prazo."],
    ],
    mistakes: ["Operador de empilhadeira sem treinamento e autorização", "Exames de motorista fora da periodicidade", "CAT sem comunicação no prazo"],
    faq: [
      { q: "Quem opera empilhadeira precisa de treinamento?", a: "Sim. A NR-11 exige capacitação e autorização formal para operar equipamentos de transporte de materiais." },
      { q: "A Venge faz exame toxicológico?", a: "Fale com a Venge pelo WhatsApp para confirmar a oferta e os requisitos do seu caso." },
    ],
  },
];

export const getSegment = (slug: string) => SEGMENTS.find((s) => s.slug === slug);
