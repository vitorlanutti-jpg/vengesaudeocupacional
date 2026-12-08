// Dados centrais do site da Venge. Mudou domínio, telefone ou endereço? Altere só aqui.
// Pendente: SITE_URL ainda aponta para o endereço do Lovable; trocar quando o domínio próprio estiver ativo
// (e atualizar também public/sitemap.xml e public/robots.txt).
export const SITE_URL = "https://vengesaudeocupacional.lovable.app";
export const BRAND = "Venge Saúde Ocupacional";
export const PHONE_DISPLAY = "(18) 99188-3701";
export const PHONE_TEL = "+5518991883701";
export const RESPONSE_TIME = "24 horas";
export const GOOGLE_REVIEWS = {
  rating: "5,0",
  count: 12,
  url: "https://share.google/Ad2qCyakQR4dAlp7v",
};
// Checkout online do Essencial: preencher com o link de pagamento quando existir (vazio = contratação pelo WhatsApp)
export const CHECKOUT_URL = "";
export const CLIENTES: Array<{ nome: string; src: string; mono: string; bg: string }> = [
  { nome: "Sitolino Embalagens", src: "/clientes/sitolino-embalagens.png", mono: "/clientes/sitolino-embalagens-branco.png", bg: "#fff" },
  { nome: "Dr. Embalagem", src: "/clientes/dr-embalagem.png", mono: "/clientes/dr-embalagem-branco.png", bg: "#fff" },
  { nome: "Gasparim Sementes e Nutrição Animal", src: "/clientes/gasparim.png", mono: "/clientes/gasparim-branco.png", bg: "#123047" },
  { nome: "Parcelamos Tudo", src: "/clientes/parcelamos-tudo.png", mono: "/clientes/parcelamos-tudo-branco.png", bg: "#fff" },
  { nome: "Colégio Atlas", src: "/clientes/colegio-atlas.png", mono: "/clientes/colegio-atlas-branco.png", bg: "#fff" },
  { nome: "Dra. Bia", src: "/clientes/dra-bia.png", mono: "/clientes/dra-bia-branco.png", bg: "#fff" },
  { nome: "Feba Uniformes", src: "/clientes/cliente-uniformes.png", mono: "/clientes/cliente-uniformes-branco.png", bg: "#123047" },
];
export const WA_NUMBER = "5518991883701";
export const INSTAGRAM = "https://instagram.com/vengesaudeocupacional";
export const ADDRESS = {
  street: "Rua Maria Fernandes, 189",
  district: "Jardim Alto da Boa Vista",
  city: "Presidente Prudente",
  region: "SP",
  country: "BR",
};
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.district}, ${ADDRESS.city} - ${ADDRESS.region}`;
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_LINE + ", Brasil")}&output=embed`;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`;

export const waLink = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  short: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  what: string[];
  who: string[];
  includes: string[];
  deliverables: string[];
  deadlines: string[];
  mistakes: string[];
  faq: Faq[];
  cta: string;
};

export const SERVICES: Service[] = [
  {
    slug: "pgr",
    short: "PGR e gerenciamento de riscos",
    h1: "PGR em Presidente Prudente e Oeste Paulista",
    metaTitle: "PGR em Presidente Prudente | Programa de Gerenciamento de Riscos | Venge",
    metaDescription:
      "Elaboração e atualização do PGR (NR-1) para empresas de Presidente Prudente e Oeste Paulista: inventário de riscos e plano de ação feitos por engenheiro e técnico de segurança do trabalho.",
    lead: "O PGR é o documento que mostra à fiscalização que a sua empresa identifica os riscos do trabalho e tem um plano para controlá-los. Feito sob medida, deixa de ser papel de gaveta e vira rotina.",
    what: [
      "O Programa de Gerenciamento de Riscos (PGR) é exigido pela NR-1 e reúne o inventário de riscos ocupacionais e o plano de ação da empresa. Ele descreve os perigos de cada função e ambiente, avalia a gravidade e a probabilidade e define as medidas de controle, com responsáveis e prazos.",
      "É a base para outros documentos de SST: o PCMSO, os laudos e os eventos de saúde e segurança enviados ao eSocial partem das informações levantadas no PGR.",
    ],
    who: [
      "Empresas com empregados registrados, de qualquer porte e atividade",
      "MEI, microempresas e empresas de pequeno porte têm tratamento simplificado em determinadas condições, que variam conforme o grau de risco e os agentes presentes. Avaliamos o seu caso antes de qualquer proposta",
      "Empresas que abriram, mudaram de endereço, de processo ou de atividade e precisam atualizar o documento",
    ],
    includes: [
      "Visita técnica ou levantamento remoto das funções e dos ambientes",
      "Identificação dos perigos e avaliação dos riscos físicos, químicos, biológicos, ergonômicos e de acidentes",
      "Inventário de riscos e plano de ação com prioridades",
      "Orientações sobre EPI, treinamentos e medidas de controle aplicáveis",
      "Revisão do programa quando houver mudança relevante na operação",
    ],
    deliverables: [
      "Documento do PGR assinado pelo responsável técnico",
      "Inventário de riscos por função e por setor",
      "Plano de ação com responsáveis e prazos",
      "Orientação para a integração com PCMSO e eSocial",
    ],
    deadlines: [
      "O PGR deve refletir a operação real e ser revisto quando houver mudança de processo, máquina, local ou função que altere os riscos",
      "O plano de ação define prazos e responsáveis para cada medida de controle",
      "Os dados do PGR sustentam o evento S-2240 do eSocial",
    ],
    mistakes: [
      "Copiar o PGR de outra empresa ou usar um modelo genérico que não descreve a sua operação",
      "Fazer o documento uma vez e nunca revisar, mesmo após mudança de processo, máquina ou função",
      "Ter o inventário de riscos sem plano de ação, ou plano sem acompanhamento",
      "Deixar o PGR desalinhado do PCMSO, o que a fiscalização cruza com facilidade",
    ],
    faq: [
      {
        q: "O PGR é obrigatório para empresa pequena?",
        a: "Se a empresa tem empregados registrados, a NR-1 se aplica. Existem regras simplificadas para MEI, microempresas e empresas de pequeno porte em algumas condições. O diagnóstico gratuito mostra o que vale para o seu caso.",
      },
      {
        q: "Qual a diferença entre PGR e PCMSO?",
        a: "O PGR trata dos riscos do ambiente de trabalho e das medidas para controlá-los. O PCMSO trata da saúde dos trabalhadores, com os exames ocupacionais. Os dois precisam conversar entre si.",
      },
      {
        q: "Quem pode assinar o PGR?",
        a: "O documento deve ser elaborado por profissional habilitado em segurança do trabalho. Na Venge, o trabalho é conduzido por engenheiro e técnico de segurança do trabalho.",
      },
      {
        q: "Com que frequência o PGR precisa ser revisado?",
        a: "O programa deve ser mantido atualizado e revisado periodicamente, e sempre que houver mudança relevante, como novo processo, máquina, função ou ocorrência de acidente. Conferimos o prazo aplicável à sua empresa na versão vigente da norma.",
      },
    ],
    cta: "Quero o PGR da minha empresa",
  },
  {
    slug: "pcmso-e-exames-ocupacionais",
    short: "PCMSO e exames ocupacionais",
    h1: "PCMSO e exames ocupacionais em Presidente Prudente",
    metaTitle: "PCMSO e ASO em Presidente Prudente | Exames Ocupacionais | Venge",
    metaDescription:
      "PCMSO e gestão de exames ocupacionais (ASO admissional, periódico e demissional, audiometria, espirometria e complementares) para empresas de Presidente Prudente e Oeste Paulista.",
    lead: "Exame admissional, periódico, demissional e complementares sem perder prazo: o PCMSO organiza a saúde dos seus trabalhadores e a Venge acompanha os vencimentos para você.",
    what: [
      "O Programa de Controle Médico de Saúde Ocupacional (PCMSO) é exigido pela NR-7. Ele define quais exames cada função precisa fazer, de acordo com os riscos identificados no PGR, e é coordenado por médico do trabalho.",
      "O resultado de cada exame é registrado no Atestado de Saúde Ocupacional (ASO), documento que comprova que o trabalhador está apto para a função e que alimenta os eventos de saúde do eSocial.",
    ],
    who: [
      "Empresas com empregados registrados, inclusive as de pequeno porte",
      "RH e departamento pessoal que precisam organizar a agenda de exames de admissão, periódicos e demissões",
      "Empresas que recebem notificação ou querem se adequar antes de uma fiscalização",
    ],
    includes: [
      "Elaboração e atualização do PCMSO a partir do PGR",
      "Definição dos exames por função: clínico e complementares conforme o risco",
      "Controle de vencimentos dos exames periódicos com alerta antecipado",
      "Apoio na organização de ASO admissional, periódico, de retorno ao trabalho, de mudança de função e demissional",
      "Integração dos dados com os eventos de saúde do eSocial",
    ],
    deliverables: [
      "Documento do PCMSO",
      "Quadro de exames por função",
      "Calendário de vencimentos da empresa",
      "Orientação para o envio do ASO e do evento S-2220",
    ],
    deadlines: [
      "Admissional: antes de o trabalhador começar a trabalhar",
      "Periódico: no intervalo definido pelo PCMSO, em geral a cada ano ou a cada dois anos, conforme os riscos da função",
      "Demissional: pode ser dispensado se o exame ocupacional mais recente foi feito há menos de 135 dias (grau de risco 1 e 2) ou 90 dias (grau de risco 3 e 4)",
      "Envio do ASO ao eSocial (S-2220): até o dia 15 do mês seguinte ao do exame",
    ],
    mistakes: [
      "Admitir sem o exame admissional realizado antes do início das atividades",
      "Deixar vencer o exame periódico por falta de controle",
      "Pedir exames complementares sem relação com os riscos reais da função",
      "Ter PCMSO que não bate com o PGR ou com os riscos que a empresa de fato tem",
    ],
    faq: [
      {
        q: "Quais exames o trabalhador precisa fazer?",
        a: "Depende da função e dos riscos. Há o exame clínico em todos os casos e, quando o risco exige, exames complementares como audiometria, espirometria, acuidade visual e exames laboratoriais. O PCMSO define isso para cada função.",
      },
      {
        q: "Quem paga os exames ocupacionais?",
        a: "Os exames ocupacionais previstos no PCMSO são custeados pela empresa, sem custo para o trabalhador.",
      },
      {
        q: "O que é o ASO?",
        a: "É o Atestado de Saúde Ocupacional: o documento emitido após o exame que informa se o trabalhador está apto para a função. Ele é exigido nas admissões, nos exames periódicos, na mudança de função, no retorno ao trabalho e na demissão.",
      },
      {
        q: "Meu PCMSO precisa de médico coordenador?",
        a: "Sim. A NR-7 prevê a coordenação do programa por médico do trabalho. Cuidamos da elaboração e do acompanhamento junto com o profissional responsável.",
      },
    ],
    cta: "Quero organizar os exames da minha empresa",
  },
  {
    slug: "ltcat-e-ltip",
    short: "LTCAT e LTIP",
    h1: "LTCAT e LTIP em Presidente Prudente e Oeste Paulista",
    metaTitle: "LTCAT e LTIP em Presidente Prudente | Insalubridade e Periculosidade | Venge",
    metaDescription:
      "LTCAT para aposentadoria especial e LTIP para insalubridade e periculosidade, com respaldo técnico, para empresas de Presidente Prudente e Oeste Paulista.",
    lead: "Laudos técnicos que sustentam o PPP, a aposentadoria especial e os adicionais de insalubridade e periculosidade, com avaliação feita no seu ambiente de trabalho.",
    what: [
      "O LTCAT (Laudo Técnico das Condições Ambientais do Trabalho) documenta a exposição dos trabalhadores a agentes nocivos e serve de base para o PPP e para o reconhecimento de atividade especial na Previdência.",
      "O LTIP é o laudo que caracteriza insalubridade (NR-15) e periculosidade (NR-16). Ele define se há direito ao adicional e em qual grau, e protege a empresa de pagar a mais ou de ser surpreendida em ação trabalhista.",
    ],
    who: [
      "Empresas que expõem trabalhadores a ruído, calor, agentes químicos, biológicos ou a atividades perigosas, como inflamáveis e eletricidade",
      "Empresas que precisam emitir ou corrigir o PPP dos seus empregados",
      "Empresas com ação trabalhista envolvendo adicional de insalubridade ou periculosidade",
    ],
    includes: [
      "Reconhecimento dos agentes e das funções expostas",
      "Medições e avaliações quando aplicáveis, com equipamentos calibrados",
      "Análise do enquadramento nas normas e na legislação previdenciária",
      "Recomendações de controle para reduzir ou eliminar a exposição",
    ],
    deliverables: [
      "Laudo assinado pelo profissional habilitado",
      "Conclusão por função e por agente",
      "Subsídio para o PPP e para os eventos de condições ambientais do eSocial",
    ],
    deadlines: [
      "Os laudos devem ser atualizados quando mudar o ambiente, o processo ou a exposição dos trabalhadores",
      "O LTCAT sustenta o PPP e o evento S-2240 do eSocial",
    ],
    mistakes: [
      "Usar o mesmo laudo por anos sem revisar depois de mudança de layout, processo ou equipamento",
      "Pagar adicional sem laudo que justifique, ou deixar de pagar quando ele é devido",
      "Preencher PPP sem base em LTCAT atualizado",
      "Contratar laudo genérico, sem medição nem visita ao ambiente",
    ],
    faq: [
      {
        q: "LTCAT e LTIP são a mesma coisa?",
        a: "Não. O LTCAT é voltado à Previdência e à aposentadoria especial. O LTIP caracteriza insalubridade e periculosidade para fins de adicional trabalhista. Podem ser feitos em conjunto, mas têm finalidades diferentes.",
      },
      {
        q: "Quem precisa de LTCAT?",
        a: "Empresas com trabalhadores expostos a agentes nocivos que possam caracterizar atividade especial. O diagnóstico mostra se esse é o caso do seu negócio.",
      },
      {
        q: "O laudo precisa ser atualizado?",
        a: "Sim, quando houver mudança que altere a exposição, como novo processo, máquina, produto ou layout. Avaliamos a necessidade em cada caso.",
      },
      {
        q: "Quem pode assinar o laudo?",
        a: "Profissional habilitado, engenheiro de segurança do trabalho ou médico do trabalho, conforme a norma aplicável.",
      },
    ],
    cta: "Quero um orçamento de laudo",
  },
  {
    slug: "treinamentos-nr",
    short: "Treinamentos de NR",
    h1: "Treinamentos de NR em Presidente Prudente e Oeste Paulista",
    metaTitle: "Treinamento NR-35, NR-33, NR-10 e NR-12 em Presidente Prudente | Venge",
    metaDescription:
      "Treinamentos de NR-35, NR-33, NR-10, NR-12, NR-6 e outras NRs para sua equipe, com certificado, em Presidente Prudente e Oeste Paulista, inclusive in company.",
    lead: "Capacitação da equipe com instrutor que conhece o chão de fábrica e o campo, e certificado válido para a fiscalização.",
    what: [
      "Várias normas regulamentadoras exigem que o trabalhador seja treinado antes de executar a atividade e reciclado de tempos em tempos. Sem o treinamento e o certificado, a empresa fica exposta a autuação e, pior, a acidente grave.",
      "A Venge ministra treinamentos para trabalho em altura (NR-35), espaços confinados (NR-33), segurança em instalações elétricas (NR-10), máquinas e equipamentos (NR-12) e uso de EPI (NR-6), além de outras NRs sob demanda.",
    ],
    who: [
      "Indústrias, usinas, armazéns e fazendas com equipes em altura, espaço confinado, eletricidade ou máquinas",
      "Empresas de construção, manutenção e serviços que precisam de turmas para novos contratados",
      "Empresas com certificados vencidos que precisam reciclar",
    ],
    includes: [
      "Turmas na empresa (in company) ou em local combinado",
      "Conteúdo teórico e prático adequado à realidade da sua operação",
      "Lista de presença, avaliação e certificado",
      "Controle dos vencimentos para você agendar a reciclagem a tempo",
    ],
    deliverables: [
      "Certificado individual de cada participante",
      "Conteúdo programático e registro de presença",
      "Relatório da turma, quando solicitado",
    ],
    deadlines: [
      "NR-35: treinamento inicial de no mínimo 8 horas antes de iniciar a atividade em altura e reciclagem a cada 2 anos, também com no mínimo 8 horas",
      "Demais NRs: carga horária e periodicidade conforme cada norma, informadas no orçamento",
    ],
    mistakes: [
      "Deixar o certificado vencer e manter o trabalhador na atividade",
      "Aceitar curso apenas teórico para atividade que exige prática",
      "Treinar sem avaliar a função real do trabalhador",
      "Não manter registro dos treinamentos, que a fiscalização pede",
    ],
    faq: [
      {
        q: "Qual a carga horária e a validade do treinamento de NR-35?",
        a: "O curso básico de trabalho em altura tem carga horária mínima de 8 horas, com teoria e prática, e a reciclagem é exigida a cada dois anos, além de nos casos previstos na norma. Confirmamos sempre a versão vigente.",
      },
      {
        q: "O treinamento de NR-33 também precisa ser reciclado?",
        a: "Sim. Trabalhadores e vigias de espaço confinado têm reciclagem periódica, em geral anual, e os supervisores têm formação própria, mais longa. Detalhamos o que se aplica à sua equipe.",
      },
      {
        q: "Vocês fazem o treinamento na minha empresa?",
        a: "Sim, o in company é uma das modalidades. Consulte pelo WhatsApp a sua cidade e o tamanho da turma.",
      },
      {
        q: "Outras NRs além das citadas?",
        a: "Sim, sob demanda. Conte o que a sua equipe precisa no diagnóstico gratuito.",
      },
    ],
    cta: "Quero treinar minha equipe",
  },
  {
    slug: "esocial-sst",
    short: "eSocial SST",
    h1: "eSocial SST em Presidente Prudente e Oeste Paulista",
    metaTitle: "eSocial SST em Presidente Prudente | S-2210, S-2220 e S-2240 | Venge",
    metaDescription:
      "Transmissão e regularização dos eventos de SST no eSocial (S-2210, S-2220 e S-2240) para empresas e escritórios de contabilidade de Presidente Prudente e Oeste Paulista.",
    lead: "Os eventos de saúde e segurança no eSocial cruzam com o PGR e o PCMSO. A Venge cuida da transmissão e dos prazos, para a sua empresa não ser multada por erro de envio.",
    what: [
      "Os eventos de SST do eSocial informam ao governo a saúde dos trabalhadores e as condições do ambiente de trabalho. Os principais são o S-2210 (Comunicação de Acidente de Trabalho), o S-2220 (monitoramento da saúde do trabalhador, com os dados do ASO) e o S-2240 (condições ambientais do trabalho, com os agentes de exposição).",
      "Esses eventos são cruzados com outras informações da empresa. Dados inconsistentes, atrasados ou ausentes podem gerar autuação e problemas na aposentadoria dos trabalhadores.",
    ],
    who: [
      "Empresas que precisam enviar os eventos de SST e não têm quem faça",
      "Escritórios de contabilidade que atendem clientes com obrigação de SST e querem apoio técnico",
      "Empresas com eventos pendentes, rejeitados ou enviados com erro",
    ],
    includes: [
      "Análise do que a empresa já enviou e das pendências",
      "Montagem e transmissão dos eventos S-2210, S-2220 e S-2240",
      "Calendário e alertas de prazo",
      "Correção e saneamento de eventos rejeitados ou inconsistentes",
      "Apoio ao contador na ponte entre SST e eSocial",
    ],
    deliverables: [
      "Eventos transmitidos e conferidos",
      "Relatório de pendências e correções",
      "Calendário de obrigações da empresa",
    ],
    deadlines: [
      "S-2210 (acidente de trabalho): até o primeiro dia útil seguinte ao da ocorrência; em caso de morte, a comunicação é imediata",
      "S-2220 (exames): até o dia 15 do mês seguinte ao do exame",
      "S-2240 (condições ambientais): até o dia 15 do mês seguinte à admissão ou à alteração dos fatores ambientais",
    ],
    mistakes: [
      "Enviar o S-2240 sem base em PGR ou LTCAT atualizados",
      "Perder o prazo da CAT, que tem regra própria e curta",
      "Não conferir se o ASO realizado virou evento S-2220",
      "Deixar a SST de um lado e o departamento pessoal de outro, sem conversar",
    ],
    faq: [
      {
        q: "O que são S-2210, S-2220 e S-2240?",
        a: "S-2210 é a comunicação de acidente de trabalho. S-2220 é o monitoramento da saúde do trabalhador, com os dados do exame. S-2240 informa as condições ambientais do trabalho e os agentes de exposição.",
      },
      {
        q: "Qual o prazo para comunicar um acidente de trabalho?",
        a: "A CAT tem prazo curto: até o primeiro dia útil seguinte ao da ocorrência e, em caso de morte, de imediato. Cada evento tem prazo próprio, e o calendário da Venge acompanha todos.",
      },
      {
        q: "Sou contador. Como a Venge ajuda?",
        a: "Você mantém o relacionamento com o cliente e a Venge entrega a parte técnica de SST, com a ponte para o eSocial. Veja a página de parceria para contadores.",
      },
      {
        q: "E se meus eventos foram enviados errados?",
        a: "Fazemos a análise e o saneamento dos eventos com erro ou pendência.",
      },
    ],
    cta: "Quero o eSocial SST em dia",
  },
  {
    slug: "fap-rat-e-gestao-sst",
    short: "Inteligência tributária (FAP e RAT)",
    h1: "FAP, RAT e gestão contínua de SST",
    metaTitle: "FAP e RAT: reduza custo da folha com gestão de SST | Venge Presidente Prudente",
    metaDescription:
      "Análise do FAP e do enquadramento de RAT para identificar onde sua empresa paga mais do que deveria, com gestão contínua de SST e calendário de obrigações.",
    lead: "Acidentes e afastamentos aumentam o seu FAP e encarecem a folha. Revisamos os números e a gestão de SST para você pagar o que deve, e nada além.",
    what: [
      "O RAT (Riscos Ambientais do Trabalho) é a contribuição previdenciária que a empresa paga conforme o grau de risco da atividade. Sobre ela incide o FAP (Fator Acidentário de Prevenção), um multiplicador calculado com base no histórico de acidentes e afastamentos da empresa.",
      "Enquadramento errado e dados de acidente inconsistentes podem fazer a empresa pagar mais do que deveria. Quando há erro nos dados, é possível contestar administrativamente.",
    ],
    who: [
      "Empresas que querem entender por que a alíquota de RAT/FAP está alta",
      "Empresas com histórico de acidentes ou afastamentos previdenciários",
      "Gestores que querem transformar SST em redução de custo, e não só em obrigação",
    ],
    includes: [
      "Análise do FAP e do enquadramento de RAT da empresa",
      "Conferência dos dados de acidentes e benefícios que compõem o cálculo",
      "Indicação de oportunidades de contestação quando cabíveis",
      "Gestão contínua de SST, indicadores e calendário de obrigações",
    ],
    deliverables: [
      "Relatório de análise do FAP e do RAT",
      "Lista de inconsistências e recomendações",
      "Calendário anual de obrigações de SST",
    ],
    deadlines: [
      "O FAP com vigência em 2027 foi disponibilizado em 30 de setembro de 2026 e a contestação ocorreu de 1º a 30 de novembro de 2026",
      "O prazo do próximo ciclo é definido a cada ano pela portaria; a Venge acompanha o calendário",
    ],
    mistakes: [
      "Não conferir o FAP divulgado a cada ano",
      "Deixar passar o prazo de contestação por falta de acompanhamento",
      "Registrar acidentes sem tratar a causa, o que repete o problema e piora o fator",
      "Tratar SST como custo, sem medir o efeito na folha",
    ],
    faq: [
      {
        q: "O que é FAP?",
        a: "É o Fator Acidentário de Prevenção, um multiplicador aplicado à alíquota de RAT. Ele reflete a frequência, a gravidade e o custo dos acidentes e afastamentos da empresa em relação ao seu setor.",
      },
      {
        q: "É possível reduzir o FAP?",
        a: "A longo prazo, com prevenção de acidentes e boa gestão de SST. No curto prazo, quando há erro nos dados que compõem o cálculo, existe a possibilidade de contestação administrativa. Avaliamos caso a caso, sem prometer resultado.",
      },
      {
        q: "A análise é gratuita?",
        a: "O diagnóstico inicial é gratuito. A análise completa do FAP e do RAT tem proposta própria.",
      },
      {
        q: "Isso substitui o contador?",
        a: "Não. Trabalhamos junto com o seu contador, que continua responsável pela folha e pelos recolhimentos.",
      },
    ],
    cta: "Quero analisar meu FAP e RAT",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const NAV = [
  { to: "/servicos", label: "Serviços" },
  { to: "/venge-essencial", label: "Venge Essencial" },
  { to: "/contadores", label: "Contadores" },
  { to: "/blog", label: "Blog" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
] as const;

export const NAV_MENU: Array<{ label: string; to: string; items?: Array<{ to: string; label: string }> }> = [
  {
    label: "Serviços",
    to: "/servicos",
    items: [
      { to: "/servicos", label: "Todos os serviços" },
      { to: "/exames", label: "Exames ocupacionais" },
      { to: "/venge-essencial", label: "Venge Essencial" },
      { to: "/diagnostico-gratuito", label: "Diagnóstico gratuito" },
    ],
  },
  {
    label: "Atendimento",
    to: "/cidades",
    items: [
      { to: "/cidades", label: "Cidades atendidas" },
      { to: "/segmentos", label: "Segmentos" },
      { to: "/clientes", label: "Empresas atendidas" },
    ],
  },
  {
    label: "Conteúdo",
    to: "/blog",
    items: [
      { to: "/blog", label: "Blog" },
      { to: "/faq", label: "Perguntas frequentes" },
      { to: "/checklist", label: "Checklist gratuito" },
      { to: "/guia-2027", label: "Guia SST 2027" },
    ],
  },
  { label: "Contadores", to: "/contadores" },
  { label: "Sobre", to: "/sobre" },
  { label: "Contato", to: "/contato" },
];
