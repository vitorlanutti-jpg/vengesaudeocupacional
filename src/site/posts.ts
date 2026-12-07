import type { Faq } from "./content";

export type Block =
  | { t: "h2"; v: string }
  | { t: "p"; v: string }
  | { t: "ul"; v: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "cta"; v: string; label: string; to: string };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string; // AAAA-MM-DD
  minutes: number;
  service: string; // slug do serviço relacionado
  intro: string;
  body: Block[];
  faq: Faq[];
};

export const POSTS: Post[] = [
  {
    slug: "pgr-e-pcmso-em-presidente-prudente-o-que-sua-empresa-precisa-ter-em-2027",
    title: "PGR e PCMSO em Presidente Prudente: o que sua empresa precisa ter em 2027",
    metaTitle: "PGR e PCMSO em Presidente Prudente: o que sua empresa precisa ter em 2027 | Venge",
    description:
      "Entenda o que são o PGR e o PCMSO, quem precisa de cada um, o que mudou na NR-1 em 2026 e quais documentos e eventos sua empresa deve manter em dia.",
    date: "2026-12-07",
    minutes: 6,
    service: "pgr",
    intro:
      "Se a sua empresa tem empregados registrados, ela precisa gerenciar os riscos do trabalho (PGR, pela NR-1) e controlar a saúde da equipe (PCMSO, pela NR-7). Empresas pequenas têm regras simplificadas em algumas condições, mas a responsabilidade de gerenciar os riscos continua.",
    body: [
      { t: "p", v: "O PGR (Programa de Gerenciamento de Riscos) mostra quais perigos existem em cada função e o que a empresa faz para controlá-los. O PCMSO (Programa de Controle Médico de Saúde Ocupacional) define os exames que cada trabalhador faz, de acordo com esses riscos. Um alimenta o outro: o PCMSO parte do que está no PGR." },
      { t: "h2", v: "O que o PGR precisa ter?" },
      { t: "p", v: "O PGR reúne o inventário de riscos ocupacionais e o plano de ação. No inventário entram os perigos de cada função e ambiente, com a avaliação de gravidade e probabilidade. No plano de ação ficam as medidas de controle, com responsáveis e prazos. O documento deve refletir a sua operação real, não um modelo copiado de outra empresa." },
      { t: "h2", v: "O que mudou na NR-1 em 2026?" },
      { t: "p", v: "A atualização da NR-1 que incluiu expressamente os fatores de risco psicossociais relacionados ao trabalho no gerenciamento de riscos entrou em vigor em 26 de maio de 2026. Na prática, a análise de riscos passa a considerar também fatores como organização do trabalho, sobrecarga e relações no ambiente de trabalho. O Ministério do Trabalho publicou um guia de perguntas e respostas sobre o tema, e vale acompanhá-lo." },
      { t: "h2", v: "Minha empresa pequena precisa do PGR?" },
      { t: "p", v: "Depende do enquadramento. O MEI é dispensado de elaborar o PGR, mas continua responsável por gerenciar os riscos do seu estabelecimento. Microempresas e empresas de pequeno porte de grau de risco 1 e 2, sem exposição a agentes físicos, químicos e biológicos, podem ficar dispensadas do documento, desde que declarem as informações em formato digital pela ferramenta do Ministério do Trabalho. O grau de risco vem da NR-4, de acordo com a atividade (CNAE) da empresa." },
      { t: "p", v: "Para ME e EPP dispensadas do PGR, o Ministério do Trabalho orienta que a Avaliação Ergonômica Preliminar passa a ser o documento que evidencia a gestão desse processo. Confirme o seu caso antes de assumir que está dispensado." },
      { t: "h2", v: "O que o PCMSO precisa ter?" },
      { t: "p", v: "O PCMSO deve ser coordenado por médico do trabalho e prever os exames clínicos e complementares de cada função: admissional, periódico, de retorno ao trabalho, de mudança de risco e demissional. Cada exame gera um ASO (Atestado de Saúde Ocupacional). Os exames são custeados pela empresa." },
      { t: "h2", v: "Checklist: o que ter em dia" },
      { t: "ul", v: [
        "PGR com inventário de riscos e plano de ação atualizados (ou declaração digital, se você se enquadra na dispensa)",
        "PCMSO coerente com o PGR, com os exames definidos para cada função",
        "ASO de todos os trabalhadores, com exames periódicos dentro do prazo",
        "Treinamentos de NR exigidos pelas funções, com certificados válidos",
        "Eventos de SST do eSocial (S-2210, S-2220 e S-2240) enviados nos prazos",
        "Registros organizados para apresentar à fiscalização",
      ] },
      { t: "p", v: "Exemplo ilustrativo: uma serralheria de Presidente Prudente com oito funcionários tem soldagem, corte e esmerilhamento. Os riscos de ruído, faíscas e posturas entram no PGR, o PCMSO prevê audiometria e os demais exames conforme esses riscos, e os eventos de SST precisam refletir exatamente isso. Se um documento diz uma coisa e outro diz outra, a fiscalização percebe." },
      { t: "cta", v: "Quer saber o que se aplica ao seu caso? O diagnóstico é gratuito e sem compromisso.", label: "Pedir diagnóstico gratuito", to: "/contato" },
    ],
    faq: [
      { q: "PGR e PCMSO são a mesma coisa?", a: "Não. O PGR trata dos riscos do ambiente de trabalho e das medidas de controle. O PCMSO trata da saúde dos trabalhadores, com os exames ocupacionais. Os dois precisam estar alinhados." },
      { q: "Quem pode elaborar o PGR e o PCMSO?", a: "O PGR deve ser elaborado por profissional habilitado em segurança do trabalho. O PCMSO é coordenado por médico do trabalho." },
      { q: "O MEI precisa de PGR?", a: "O MEI é dispensado de elaborar o PGR, mas continua obrigado a gerenciar os riscos do seu estabelecimento." },
    ],
  },
  {
    slug: "aso-admissional-periodico-e-demissional-diferencas-prazos-e-quem-paga",
    title: "ASO admissional, periódico e demissional: diferenças, prazos e quem paga",
    metaTitle: "ASO admissional, periódico e demissional: prazos e quem paga | Venge",
    description:
      "Entenda os tipos de ASO, quando cada exame ocupacional deve ser feito, o prazo do exame demissional, a regra dos 135 e 90 dias e quem arca com o custo.",
    date: "2026-12-07",
    minutes: 6,
    service: "pcmso-e-exames-ocupacionais",
    intro:
      "O ASO (Atestado de Saúde Ocupacional) é emitido após cada exame ocupacional. O admissional é feito antes de o empregado assumir as atividades, o periódico segue o intervalo definido no PCMSO, o demissional é feito em até 10 dias após o término do contrato, e todos são pagos pela empresa.",
    body: [
      { t: "p", v: "A NR-7 prevê cinco tipos de exame ocupacional: admissional, periódico, de retorno ao trabalho, de mudança de riscos ocupacionais e demissional. Todos compreendem exame clínico e, quando o PCMSO exige, exames complementares." },
      { t: "h2", v: "Quando cada exame deve ser feito?" },
      { t: "table", head: ["Exame", "Quando fazer"], rows: [
        ["Admissional", "Antes de o empregado assumir suas atividades"],
        ["Periódico", "Conforme o intervalo do PCMSO. Para quem está exposto a riscos identificados no PGR e para quem tem doença crônica, a cada ano ou em intervalos menores; para os demais, a cada dois anos"],
        ["Retorno ao trabalho", "Quando o empregado volta de afastamento de 30 dias ou mais por doença, acidente ou parto"],
        ["Mudança de risco", "Antes de o trabalhador passar a exercer função com risco ocupacional diferente"],
        ["Demissional", "Em até 10 dias contados do término do contrato"],
      ] },
      { t: "h2", v: "Quando o exame demissional pode ser dispensado?" },
      { t: "p", v: "O exame clínico demissional pode ser dispensado quando o exame ocupacional mais recente do trabalhador foi feito há menos de 135 dias, em empresas de grau de risco 1 e 2, ou há menos de 90 dias, em empresas de grau de risco 3 e 4. O grau de risco vem da NR-4, conforme a atividade da empresa." },
      { t: "h2", v: "O ASO tem validade de 135 ou 90 dias?" },
      { t: "p", v: "Essa é uma confusão comum. Os prazos de 135 e 90 dias são a regra para dispensar o demissional, e não a validade do ASO. A data do próximo exame periódico é definida pelo PCMSO, conforme os riscos da função." },
      { t: "h2", v: "Quem paga os exames ocupacionais?" },
      { t: "p", v: "A empresa. Os exames previstos no PCMSO não podem ser cobrados do trabalhador. Isso vale para o exame clínico e para os complementares exigidos pela função, como audiometria e espirometria." },
      { t: "h2", v: "Posso aproveitar exames complementares recentes na admissão?" },
      { t: "p", v: "A NR-7 permite que, no admissional, o médico responsável aceite, a seu critério, exames complementares feitos nos 90 dias anteriores, exceto quando os anexos da norma definirem prazo diferente. A decisão é do médico, não da empresa nem do candidato." },
      { t: "h2", v: "E o eSocial?" },
      { t: "p", v: "O ASO alimenta o evento S-2220 do eSocial, que informa a saúde do trabalhador. O prazo de envio é até o dia 15 do mês seguinte ao do exame. No admissional, a referência é o dia 15 do mês seguinte à admissão. Exame feito e evento não enviado é um problema à parte." },
      { t: "ul", v: [
        "Admitiu? Garanta o ASO admissional antes do primeiro dia de trabalho",
        "Controle a data do próximo periódico de cada trabalhador",
        "Trocou alguém de função com outro risco? Faça o exame de mudança de risco antes",
        "Vai demitir? Confira a data do último exame antes de agendar o demissional",
        "Confira se cada ASO virou evento S-2220 no prazo",
      ] },
      { t: "cta", v: "Quer controlar os vencimentos de exame da sua equipe sem planilha?", label: "Organizar meus exames", to: "/contato" },
    ],
    faq: [
      { q: "O que acontece se eu admitir sem o exame admissional?", a: "A empresa descumpre a NR-7 e fica sujeita a autuação na fiscalização. Além disso, não há registro de que o trabalhador estava apto para a função quando começou." },
      { q: "O trabalhador paga o exame demissional?", a: "Não. Todos os exames ocupacionais previstos no PCMSO são custeados pela empresa." },
      { q: "Como saber o intervalo do exame periódico de cada função?", a: "Ele é definido no PCMSO, conforme os riscos da função e as regras da NR-7. Peça o quadro de exames por função ao médico coordenador." },
    ],
  },
  {
    slug: "multas-do-esocial-sst-s-2210-s-2220-e-s-2240-explicados-sem-juridiques",
    title: "Multas do eSocial SST: S-2210, S-2220 e S-2240 explicados sem juridiquês",
    metaTitle: "eSocial SST: S-2210, S-2220 e S-2240, prazos e multas explicados | Venge",
    description:
      "O que são os eventos S-2210, S-2220 e S-2240 do eSocial SST, quais os prazos de envio, os erros que geram problema na fiscalização e como se proteger.",
    date: "2026-12-07",
    minutes: 6,
    service: "esocial-sst",
    intro:
      "Os eventos de SST do eSocial são três: S-2210 (acidente de trabalho), S-2220 (exames de saúde) e S-2240 (condições do ambiente). Cada um tem prazo próprio, e o risco de multa está em enviar atrasado, não enviar ou enviar dados que não batem com o PGR, o PCMSO e os laudos.",
    body: [
      { t: "p", v: "O eSocial leva ao governo informações que a empresa já deveria ter na sua rotina de SST. A diferença é que agora elas podem ser cruzadas: o que o exame diz, o que o laudo diz e o que foi enviado precisam contar a mesma história." },
      { t: "h2", v: "O que é cada evento?" },
      { t: "table", head: ["Evento", "O que informa", "Prazo de envio"], rows: [
        ["S-2210", "Comunicação de Acidente de Trabalho (CAT)", "Até o primeiro dia útil seguinte ao da ocorrência; em caso de morte, de imediato"],
        ["S-2220", "Monitoramento da saúde do trabalhador (dados do ASO e dos exames)", "Até o dia 15 do mês seguinte ao do exame; no admissional, até o dia 15 do mês seguinte à admissão"],
        ["S-2240", "Condições ambientais do trabalho e agentes nocivos", "Até o dia 15 do mês seguinte à admissão ou à alteração dos fatores ambientais"],
      ] },
      { t: "h2", v: "Quais erros costumam gerar problema?" },
      { t: "ul", v: [
        "Perder o prazo da CAT, que é curto e tem regra própria para morte",
        "Fazer o exame e não enviar o S-2220",
        "Enviar o S-2240 sem base em PGR ou LTCAT atualizados",
        "Informar no S-2240 uma condição diferente da que consta nos laudos",
        "Não enviar novo S-2240 quando a função, o processo ou o ambiente muda",
        "Deixar a SST de um lado e o departamento pessoal de outro, sem conversar",
      ] },
      { t: "h2", v: "O S-2240 vale só para quem trabalha exposto a agente nocivo?" },
      { t: "p", v: "Não. O evento também informa a situação do trabalhador não exposto a agentes nocivos. Por isso a empresa precisa ter o levantamento de riscos das funções em dia, e não apenas dos setores mais perigosos." },
      { t: "h2", v: "Quais são as multas?" },
      { t: "p", v: "As penalidades dependem da infração, da gravidade e do porte da empresa, e os valores são reajustados periodicamente. Por isso não vamos citar um número que pode estar desatualizado. No caso da CAT, a Lei nº 8.213/1991 prevê multa variável pelo atraso na comunicação, com valor maior em caso de reincidência. Além da multa, a informação errada ou ausente pode prejudicar o trabalhador, por exemplo no PPP e na aposentadoria especial, e gerar passivo trabalhista." },
      { t: "h2", v: "Sou contador. Tenho responsabilidade?" },
      { t: "p", v: "O contador costuma ser quem transmite os eventos, mas as informações de SST vêm do PGR, do PCMSO e dos laudos. Se o dado chega errado, o evento sai errado. Por isso a parceria com quem produz a parte técnica reduz o risco para o escritório." },
      { t: "cta", v: "Quer saber se os eventos de SST da sua empresa estão certos e no prazo?", label: "Pedir diagnóstico de eSocial", to: "/contato" },
    ],
    faq: [
      { q: "Qual o prazo do S-2220?", a: "Até o dia 15 do mês seguinte ao do exame. No exame admissional, a referência é o dia 15 do mês seguinte à admissão." },
      { q: "Qual o prazo para comunicar um acidente de trabalho?", a: "Até o primeiro dia útil seguinte ao da ocorrência. Em caso de morte, a comunicação é imediata." },
      { q: "Preciso enviar o S-2240 se ninguém está exposto a agente nocivo?", a: "Sim. O evento também informa a condição do trabalhador não exposto. Confirme com o responsável técnico o que se aplica à sua empresa." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
