import type { Faq } from "./content";

export type Exam = {
  slug: string;
  name: string;
  h1: string;
  lead: string;
  what: string;
  when: string[];
  company: string[];
  faq: Faq[];
};

export const EXAMS: Exam[] = [
  {
    slug: "aso",
    name: "ASO",
    h1: "ASO: Atestado de Saúde Ocupacional em Presidente Prudente",
    lead: "O ASO é o documento em que o médico conclui se o trabalhador está apto ou inapto para a função. Toda empresa com empregados precisa tê-lo em dia.",
    what: "O Atestado de Saúde Ocupacional é emitido a cada exame ocupacional. Ele registra os riscos da função, os exames realizados e a conclusão médica, e é assinado pelo médico responsável. Os dados do ASO alimentam o evento S-2220 do eSocial.",
    when: [
      "Admissional: antes de o trabalhador começar a trabalhar",
      "Periódico: no intervalo definido pelo PCMSO, conforme os riscos da função",
      "Retorno ao trabalho: após afastamentos, conforme a NR-7",
      "Mudança de risco: quando a função ou o ambiente passam a ter outros riscos",
      "Demissional: até a data da homologação, com possibilidade de dispensa nas condições da NR-7",
    ],
    company: [
      "Guardar o ASO de cada trabalhador no prazo exigido pela norma",
      "Controlar a data do próximo exame de cada pessoa",
      "Conferir se cada ASO virou evento S-2220 no eSocial",
    ],
    faq: [
      { q: "Quem paga o ASO?", a: "O custo dos exames ocupacionais é do empregador, e não pode ser repassado ao trabalhador." },
      { q: "O ASO tem validade de 135 ou 90 dias?", a: "Não. Esses prazos são a regra para dispensar o exame demissional. A data do próximo periódico é definida pelo PCMSO." },
      { q: "Quem assina o ASO?", a: "O médico responsável pelo exame, com identificação e registro no CRM." },
    ],
  },
  {
    slug: "audiometria",
    name: "Audiometria",
    h1: "Audiometria ocupacional em Presidente Prudente",
    lead: "A audiometria avalia a audição do trabalhador exposto a ruído. É um dos exames complementares mais comuns em indústrias, marcenarias e oficinas.",
    what: "O exame mede a capacidade de ouvir diferentes frequências e permite acompanhar se há perda auditiva ao longo do tempo. A NR-7 trata a avaliação da audição em anexo próprio.",
    when: [
      "Para trabalhadores expostos a ruído acima do nível de ação definido nas normas",
      "No admissional, no periódico e no demissional das funções com exposição, conforme o PCMSO",
      "A periodicidade segue o anexo da NR-7 aplicável e a decisão do médico responsável",
    ],
    company: [
      "Medir o ruído para saber quem entra no programa de audição",
      "Orientar o trabalhador a cumprir o repouso auditivo indicado pela clínica antes do exame",
      "Guardar os resultados e acompanhar mudanças ao longo do tempo",
    ],
    faq: [
      { q: "Todo mundo na empresa precisa fazer audiometria?", a: "Não. Só as funções expostas a ruído acima do nível de ação, conforme a avaliação do PGR e o PCMSO." },
      { q: "Como saber se há exposição ao ruído?", a: "Pela avaliação do ambiente, com medição quando necessária. O resultado também alimenta o LTCAT e o S-2240." },
    ],
  },
  {
    slug: "espirometria",
    name: "Espirometria",
    h1: "Espirometria ocupacional em Presidente Prudente",
    lead: "A espirometria avalia a função dos pulmões. Entra no PCMSO de quem trabalha exposto a poeiras e outros agentes que afetam a respiração.",
    what: "O exame mede o volume e a velocidade do ar que o trabalhador consegue expirar. Ajuda o médico a identificar alterações respiratórias, em geral junto com outros exames, como o raio X de tórax, quando o PCMSO indica.",
    when: [
      "Para trabalhadores expostos a poeiras minerais, fumos e outros agentes que afetam o pulmão",
      "Quando o PGR identifica o risco e o médico responsável inclui o exame no PCMSO",
      "A periodicidade segue a norma aplicável ao agente e a decisão do médico",
    ],
    company: [
      "Identificar no PGR quem está exposto a poeiras e agentes respiratórios",
      "Informar o trabalhador sobre o preparo orientado pela clínica",
      "Manter EPI respiratório adequado, com treinamento para o uso",
    ],
    faq: [
      { q: "Espirometria é obrigatória para todos?", a: "Não. É exigida quando o risco da função e o PCMSO indicam." },
      { q: "A espirometria substitui o raio X de tórax?", a: "Não. São exames diferentes, e o médico responsável define quais cabem em cada caso." },
    ],
  },
  {
    slug: "acuidade-visual",
    name: "Acuidade visual",
    h1: "Exame de acuidade visual ocupacional em Presidente Prudente",
    lead: "O exame de acuidade visual avalia a visão do trabalhador. É indicado para funções em que enxergar bem faz parte da segurança da atividade.",
    what: "O exame mede a capacidade de enxergar de perto e de longe. O médico do trabalho decide, a partir dos riscos e das exigências da função, quando ele entra no PCMSO.",
    when: [
      "Para funções que dependem da visão, como condução de veículos e operação de máquinas",
      "Quando o médico responsável o inclui no PCMSO para a função",
      "No admissional e nos exames seguintes, conforme o PCMSO",
    ],
    company: [
      "Informar à clínica as exigências visuais de cada função",
      "Controlar o vencimento do exame de cada trabalhador",
    ],
    faq: [
      { q: "A empresa pode exigir acuidade visual de toda a equipe?", a: "O exame deve ter relação com o risco e a exigência da função. Quem define é o médico responsável pelo PCMSO." },
    ],
  },
  {
    slug: "exames-laboratoriais",
    name: "Exames laboratoriais",
    h1: "Exames laboratoriais ocupacionais em Presidente Prudente",
    lead: "Exames de sangue e urina entram no PCMSO quando há risco que justifique, principalmente em exposição a agentes químicos.",
    what: "Os exames laboratoriais ocupacionais acompanham indicadores biológicos de exposição. A NR-7 define os exames e os intervalos para agentes químicos e permite ajustes pelo médico responsável, com justificativa técnica.",
    when: [
      "Quando o trabalhador está exposto a agentes químicos que exigem monitoramento biológico",
      "Quando o médico responsável inclui o exame no PCMSO para a função",
      "Exames de rotina sem relação com o risco da função devem ser decididos pelo médico, não por hábito",
    ],
    company: [
      "Listar os agentes químicos a que cada função está exposta",
      "Conferir se o PCMSO prevê só o que tem relação com o risco",
      "Manter os resultados arquivados e o controle de vencimentos",
    ],
    faq: [
      { q: "Todo ASO leva exame de sangue?", a: "Não. Só quando o risco da função e o PCMSO indicam." },
      { q: "No exame demissional os exames de agentes químicos são obrigatórios?", a: "Os exames de monitoração de agentes químicos do Quadro 1 do Anexo I da NR-7 não são obrigatórios nos exames admissional, de retorno, de mudança de risco e demissional." },
    ],
  },
];

export const getExam = (slug: string) => EXAMS.find((e) => e.slug === slug);
