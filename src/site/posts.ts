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
  {
    slug: "quem-precisa-de-ltcat-e-ltip-e-a-mesma-coisa",
    title: "Quem precisa de LTCAT? E LTIP é a mesma coisa?",
    metaTitle: "LTCAT e LTIP: quem precisa, diferenças e quem pode assinar | Venge",
    description:
      "LTCAT e LTIP não são a mesma coisa. Entenda a finalidade de cada laudo, quem precisa de cada um, quem pode assinar e por que o PGR não substitui o LTCAT.",
    date: "2026-12-07",
    minutes: 5,
    service: "ltcat-e-ltip",
    intro:
      "O LTCAT serve à Previdência: comprova a exposição do trabalhador a agentes nocivos para fins de atividade especial e PPP. O LTIP serve à relação de trabalho: caracteriza insalubridade e periculosidade para o pagamento de adicional. São laudos diferentes, com finalidades diferentes, e o PGR não substitui nenhum dos dois.",
    body: [
      { t: "h2", v: "O que é o LTCAT?" },
      { t: "p", v: "O Laudo Técnico das Condições Ambientais do Trabalho tem base no art. 58 da Lei nº 8.213/1991. Ele caracteriza e quantifica a efetiva exposição dos trabalhadores a agentes físicos, químicos e biológicos e é a base para o reconhecimento de atividade especial na Previdência e para o preenchimento do PPP." },
      { t: "h2", v: "O que é o LTIP?" },
      { t: "p", v: "É o laudo que caracteriza ou descaracteriza a insalubridade (NR-15) e a periculosidade (NR-16). A NR-16 atribui ao empregador a responsabilidade por essa caracterização, mediante laudo elaborado por médico do trabalho ou engenheiro de segurança do trabalho, nos termos do art. 195 da CLT." },
      { t: "h2", v: "Qual a diferença na prática?" },
      { t: "table", head: ["", "LTCAT", "LTIP"], rows: [
        ["Finalidade", "Previdenciária: atividade especial, aposentadoria especial e PPP", "Trabalhista: adicional de insalubridade e de periculosidade"],
        ["Base normativa", "Lei nº 8.213/1991 e Decreto nº 3.048/1999", "NR-15, NR-16 e art. 195 da CLT"],
        ["Quem assina", "Engenheiro de segurança do trabalho ou médico do trabalho", "Engenheiro de segurança do trabalho ou médico do trabalho"],
      ] },
      { t: "p", v: "Os dois podem aproveitar as mesmas medições, mas um não substitui o outro. Ter o PGR em dia também não dispensa o LTCAT." },
      { t: "h2", v: "Quem precisa de LTCAT?" },
      { t: "p", v: "Empresas com trabalhadores expostos a agentes nocivos que possam caracterizar atividade especial, como ruído, calor, agentes químicos e biológicos. Mesmo a empresa que acredita não ter exposição precisa de levantamento técnico que sustente essa conclusão, porque o eSocial (evento S-2240) e o PPP dependem dessas informações." },
      { t: "h2", v: "Quem precisa de LTIP?" },
      { t: "p", v: "Empresas que têm atividades ou operações que podem configurar insalubridade ou periculosidade, como contato com inflamáveis, eletricidade, agentes químicos ou ruído acima dos limites. Também é comum precisar do laudo em ações trabalhistas, quando a perícia discute o direito ao adicional." },
      { t: "h2", v: "Erros que custam caro" },
      { t: "ul", v: [
        "Usar o mesmo laudo por anos sem rever depois de mudança de processo, máquina ou layout",
        "Pagar adicional sem laudo que justifique, ou deixar de pagar quando ele é devido",
        "Preencher PPP sem base em LTCAT atualizado",
        "Contratar laudo genérico, sem visita ao ambiente e sem medição quando ela é necessária",
      ] },
      { t: "cta", v: "Não sabe se a sua empresa precisa de LTCAT, LTIP ou dos dois? Conte a sua operação e a gente diz.", label: "Pedir orçamento de laudo", to: "/contato" },
    ],
    faq: [
      { q: "O PGR substitui o LTCAT?", a: "Não. O PGR gerencia riscos; o LTCAT tem finalidade previdenciária e comprova a exposição a agentes nocivos. Ter um não dispensa o outro." },
      { q: "Quem pode assinar o LTCAT?", a: "Médico do trabalho ou engenheiro de segurança do trabalho, com registro no respectivo conselho profissional." },
      { q: "LTIP e LTCAT podem ser feitos juntos?", a: "Sim, podem aproveitar as mesmas visitas e medições, mas cada laudo precisa cumprir a sua finalidade." },
    ],
  },
  {
    slug: "treinamento-nr-35-carga-horaria-validade-e-o-que-a-fiscalizacao-cobra",
    title: "Treinamento NR-35: carga horária, validade e o que a fiscalização cobra",
    metaTitle: "Treinamento NR-35: carga horária, validade e certificado | Venge",
    description:
      "NR-35 trabalho em altura: carga horária mínima de 8 horas, reciclagem a cada 2 anos, o que o certificado precisa ter e o que a empresa deve garantir antes da atividade.",
    date: "2026-12-07",
    minutes: 5,
    service: "treinamentos-nr",
    intro:
      "O treinamento inicial de NR-35 tem carga horária mínima de 8 horas, com teoria e prática, e deve ser feito antes de o trabalhador iniciar a atividade em altura. O treinamento periódico é a cada dois anos, também com no mínimo 8 horas.",
    body: [
      { t: "h2", v: "A quem a NR-35 se aplica?" },
      { t: "p", v: "A toda atividade executada acima de 2,00 metros do nível inferior, onde haja risco de queda. Isso inclui manutenção de telhados, trabalho em fachadas, estruturas, silos e plataformas, entre outros. O empregador deve garantir que o trabalhador esteja capacitado e apto antes da atividade." },
      { t: "h2", v: "Qual é a carga horária e a validade?" },
      { t: "table", head: ["Treinamento", "Carga horária mínima", "Quando"], rows: [
        ["Inicial", "8 horas, teórico e prático", "Antes de o trabalhador iniciar a atividade"],
        ["Periódico", "8 horas, conteúdo definido pelo empregador", "A cada 2 anos"],
        ["Eventual", "Definida conforme a situação", "Em situações previstas na norma e na NR-1, como mudança nos procedimentos ou retorno após ocorrência"],
      ] },
      { t: "h2", v: "O que o certificado precisa ter?" },
      { t: "p", v: "Ao fim dos treinamentos, deve ser emitido certificado com, no mínimo, o nome e a assinatura do trabalhador, o conteúdo programático, a carga horária, a data e o local de realização. Guarde os certificados e a lista de presença: são o que a fiscalização pede primeiro." },
      { t: "h2", v: "O treinamento pode ser online?" },
      { t: "p", v: "A parte prática precisa ser presencial, porque envolve a conferência de equipamentos, nós e procedimentos de resgate. Sobre a modalidade da parte teórica, as regras mudaram recentemente: confirme na versão vigente da norma e na NR-1 antes de contratar um curso." },
      { t: "h2", v: "Só o curso basta?" },
      { t: "p", v: "Não. Além da capacitação, o trabalhador precisa ter o ASO com a aptidão para o trabalho em altura, e a atividade precisa ter análise de risco e procedimentos. Treinar e esquecer o restante é um erro comum." },
      { t: "ul", v: [
        "Certificado de cada trabalhador dentro do prazo de dois anos",
        "ASO com aptidão para trabalho em altura",
        "Análise de risco e procedimento da atividade",
        "Equipamentos de proteção e ancoragem adequados e inspecionados",
        "Registro de treinamentos arquivado e acessível",
      ] },
      { t: "cta", v: "Quer agendar turma de NR-35 na sua empresa ou controlar os vencimentos da equipe?", label: "Falar sobre treinamentos", to: "/contato" },
    ],
    faq: [
      { q: "Qual a validade do certificado de NR-35?", a: "O treinamento periódico deve ser feito a cada dois anos, com carga horária mínima de oito horas." },
      { q: "Quem precisa fazer NR-35?", a: "Todo trabalhador que executa atividade em altura, isto é, acima de 2,00 metros do nível inferior com risco de queda." },
      { q: "O treinamento vale se eu trocar de empresa?", a: "O empregador é responsável por garantir a capacitação para as atividades que o trabalhador vai executar na sua empresa. Confirme com o responsável técnico o que se aplica ao caso." },
    ],
  },
  {
    slug: "exames-ocupacionais-audiometria-espirometria-e-complementares-quando-cada-um-e-exigido",
    title: "Exames ocupacionais: audiometria, espirometria e complementares, quando cada um é exigido",
    metaTitle: "Exames ocupacionais: audiometria, espirometria e complementares | Venge",
    description:
      "Quando a audiometria, a espirometria e outros exames complementares são exigidos pela NR-7, como o PCMSO define a lista de cada função e o que muda nos exames admissional e demissional.",
    date: "2026-12-07",
    minutes: 5,
    service: "pcmso-e-exames-ocupacionais",
    intro:
      "Todo exame ocupacional tem o exame clínico. Os complementares, como audiometria e espirometria, só entram quando o risco da função exige. Quem define a lista de cada cargo é o PCMSO, com base nos riscos identificados no PGR e nos anexos da NR-7.",
    body: [
      { t: "p", v: "A NR-7 determina que os exames ocupacionais compreendem o exame clínico e os exames complementares, realizados conforme a própria norma e outras NRs. Pedir exame demais gera custo sem necessidade; pedir de menos deixa a empresa exposta." },
      { t: "h2", v: "Quando a audiometria é exigida?" },
      { t: "p", v: "Para trabalhadores expostos a ruído acima do nível de ação, conforme o anexo da NR-7 dedicado à avaliação da audição. Funções como operação de máquinas, marcenaria, serralheria e linhas de produção costumam entrar aqui, mas a decisão depende da medição do ruído e da classificação feita no PGR." },
      { t: "h2", v: "Quando a espirometria é exigida?" },
      { t: "p", v: "Para trabalhadores expostos a poeiras que afetam o pulmão, como aerodispersóides fibrogênicos, e em outras situações previstas nos anexos da NR-7, geralmente junto com outros exames respiratórios. A periodicidade segue o anexo aplicável." },
      { t: "h2", v: "E os exames laboratoriais?" },
      { t: "p", v: "Para agentes químicos monitorados por indicadores biológicos, a NR-7 define exames como dosagens em sangue ou urina, em intervalos próprios (a norma prevê, em geral, seis meses, com possibilidade de ajuste pelo médico responsável mediante justificativa técnica). Exames de rotina sem relação com o risco da função devem ser decididos pelo médico, não por hábito." },
      { t: "h2", v: "Todos os exames entram em todos os tipos de ASO?" },
      { t: "p", v: "Não. Os exames de monitoração de agentes químicos do Quadro 1 do Anexo I da NR-7 não são obrigatórios nos exames admissional, de retorno ao trabalho, de mudança de risco e demissional. No admissional, o médico responsável pode aceitar, a seu critério, exames complementares realizados nos 90 dias anteriores, exceto quando os anexos definirem prazo diferente." },
      { t: "h2", v: "Como saber o que a minha empresa precisa?" },
      { t: "ul", v: [
        "Peça o quadro de exames por função, que deve constar no PCMSO",
        "Confira se cada exame tem relação com um risco do PGR",
        "Controle a data do próximo exame de cada trabalhador",
        "Confira se cada ASO foi enviado ao eSocial no prazo",
      ] },
      { t: "cta", v: "Quer revisar o quadro de exames da sua empresa e parar de pagar por exame que não precisa?", label: "Pedir diagnóstico gratuito", to: "/contato" },
    ],
    faq: [
      { q: "Quem define quais exames complementares o trabalhador faz?", a: "O PCMSO, coordenado por médico do trabalho, com base nos riscos identificados no PGR e nos anexos da NR-7." },
      { q: "O candidato pode levar exame feito em outro lugar?", a: "No admissional, o médico responsável pode aceitar, a seu critério, exames complementares feitos nos 90 dias anteriores, exceto quando a norma definir prazo diferente. A decisão é do médico." },
      { q: "A empresa pode pedir exames além dos previstos?", a: "O que vale é o PCMSO e a avaliação do médico responsável. Exames sem relação com o risco da função devem ser evitados." },
    ],
  },
  {
    slug: "fap-e-rat-como-a-gestao-de-sst-reduz-o-custo-da-folha",
    title: "FAP e RAT: como a gestão de SST reduz o custo da folha",
    metaTitle: "FAP e RAT: como a gestão de SST reduz o custo da folha | Venge",
    description:
      "Entenda o que são RAT e FAP, como o multiplicador altera a contribuição sobre a folha, o que mudou no FAP 2027 e como gestão de SST e conferência de dados ajudam a pagar menos.",
    date: "2026-12-07",
    minutes: 5,
    service: "fap-rat-e-gestao-sst",
    intro:
      "O RAT é uma contribuição sobre a folha de 1%, 2% ou 3%, conforme o risco da atividade. O FAP é um multiplicador de 0,5 a 2,0 aplicado sobre essa alíquota, que reflete o histórico de acidentes e doenças da empresa. Quem previne acidentes e confere seus dados pode pagar menos.",
    body: [
      { t: "h2", v: "Como o FAP altera o que a empresa paga?" },
      { t: "p", v: "O FAP é calculado por estabelecimento (CNPJ completo) e multiplica a alíquota do RAT. Um FAP de 1,0 mantém a alíquota; abaixo de 1,0 reduz; acima de 1,0 aumenta." },
      { t: "table", head: ["RAT", "FAP", "Alíquota resultante"], rows: [
        ["2%", "0,5", "1%"],
        ["2%", "1,0", "2%"],
        ["2%", "1,5", "3%"],
        ["2%", "2,0", "4%"],
      ] },
      { t: "h2", v: "O que mudou no FAP 2027?" },
      { t: "p", v: "O resultado do FAP com vigência em 2027 foi disponibilizado em 30 de setembro de 2026, e o prazo de contestação foi de 1º a 30 de novembro de 2026, portanto já encerrou. Nos últimos ciclos, a divulgação seguiu o mesmo calendário, mas confirme sempre a portaria do ano. A consulta, a contestação e o recurso são feitos pelo sistema FAPWeb, com acesso autenticado." },
      { t: "h2", v: "Como a gestão de SST entra nisso?" },
      { t: "p", v: "O FAP reflete a frequência, a gravidade e o custo dos acidentes e doenças ocupacionais. Prevenção reduz acidentes ao longo do tempo. Conferência de dados evita que registros incorretos entrem no cálculo, por exemplo uma CAT lançada de forma errada ou um benefício classificado de modo incorreto." },
      { t: "h2", v: "O que fazer agora?" },
      { t: "ul", v: [
        "Consulte o FAP de cada estabelecimento e compare com a alíquota que a folha está aplicando",
        "Confira se o enquadramento do RAT, que depende da atividade econômica preponderante, está correto",
        "Revise os acidentes e afastamentos registrados nos últimos anos",
        "Trate a causa de cada acidente, não só o registro",
        "Agende a conferência do próximo ciclo antes do início do prazo de contestação",
      ] },
      { t: "p", v: "Não prometemos redução de FAP: ela depende dos dados reais da sua empresa. O que a análise faz é garantir que você não pague por erro." },
      { t: "cta", v: "Quer que a gente analise o FAP e o RAT da sua empresa e aponte o que vale conferir?", label: "Pedir análise de FAP", to: "/contato" },
    ],
    faq: [
      { q: "Qual a faixa do FAP?", a: "O FAP varia de 0,5 a 2,0 e é multiplicado pela alíquota do RAT, que é de 1%, 2% ou 3%, conforme a atividade." },
      { q: "Como consultar e contestar o FAP?", a: "Pelo sistema eletrônico FAPWeb, com autenticação, que também é usado para o recurso de segunda instância. O prazo de contestação é definido a cada ano." },
      { q: "O FAP é o mesmo para todos os CNPJs da empresa?", a: "Não. O FAP é calculado por estabelecimento, identificado pelo CNPJ completo." },
    ],
  },
  {
    slug: "portaria-mte-2002-2026-por-que-a-fiscalizacao-de-sst-vai-triplicar-e-como-se-preparar",
    title: "Portaria MTE nº 2.002/2026: por que a fiscalização de SST vai triplicar e como se preparar",
    metaTitle: "Portaria MTE 2.002/2026: meta de 32.342 ações fiscais em SST | Venge",
    description:
      "A Portaria MTE 2.002/2026 fixa a meta de 32.342 ações fiscais diretas em SST em 2027, contra 10.784 em 2025. Entenda o que isso significa e o checklist para a sua empresa.",
    date: "2026-12-07",
    minutes: 5,
    service: "pgr",
    intro:
      "A Portaria MTE nº 2.002, de 12 de novembro de 2026, ajusta o Plano Estratégico do Ministério do Trabalho e fixa a meta de 32.342 ações fiscais diretas em segurança e saúde no trabalho (SST) em 2027. Em 2025, o número de referência foi 10.784. Na prática, a meta é cerca de três vezes maior.",
    body: [
      { t: "h2", v: "O que a Portaria diz, exatamente?" },
      { t: "p", v: "A Portaria 2.002/2026 altera os anexos do Plano Estratégico do MTE e desdobra as metas anuais da Secretaria de Inspeção do Trabalho em metas trimestrais. Entre os indicadores está o número de ações fiscais diretas em SST com redução de riscos." },
      { t: "table", head: ["Ano", "Meta de ações fiscais diretas em SST"], rows: [
        ["2023", "6.080"],
        ["2024", "6.740"],
        ["2025", "10.784"],
        ["2026", "20.008"],
        ["2027", "32.342"],
      ] },
      { t: "h2", v: "Isso quer dizer que haverá multa para todo mundo?" },
      { t: "p", v: "Não. É uma meta de atuação do órgão, não uma lista de empresas nem uma previsão de autos de infração. O que ela indica é a direção: mais ações de fiscalização em SST, ano após ano. Quanto mais ações, maior a chance de a sua empresa ser visitada ou notificada." },
      { t: "h2", v: "O que a fiscalização costuma pedir primeiro?" },
      { t: "ul", v: [
        "PGR com inventário de riscos e plano de ação atualizados",
        "PCMSO e ASO de cada trabalhador dentro da validade",
        "Certificados de treinamentos exigidos pela atividade, como NR-35 e NR-12",
        "Evidências de entrega de EPI e de treinamento para o uso",
        "Eventos de SST enviados ao eSocial, sem divergência com os documentos",
      ] },
      { t: "h2", v: "Checklist de preparação para 2027" },
      { t: "ul", v: [
        "Confirme a data de elaboração e a última revisão do PGR",
        "Liste os trabalhadores com exame vencido ou a vencer",
        "Cruze os treinamentos exigidos por função com os certificados que a empresa tem",
        "Compare o que foi enviado ao eSocial com os ASO e laudos arquivados",
        "Nomeie quem recebe a fiscalização e onde ficam os documentos",
      ] },
      { t: "p", v: "A meta é um indicador interno do Ministério. Para saber o que se aplica à sua atividade, o caminho é revisar os documentos e treinamentos antes que alguém peça." },
      { t: "cta", v: "Quer saber se a sua empresa está pronta para uma fiscalização em SST? O diagnóstico é gratuito.", label: "Pedir diagnóstico gratuito", to: "/contato" },
    ],
    faq: [
      { q: "A Portaria 2.002/2026 cria novas obrigações para as empresas?", a: "Não. Ela trata das metas do Plano Estratégico do MTE e da Secretaria de Inspeção do Trabalho. As obrigações das empresas continuam nas NRs e na legislação." },
      { q: "Os 32.342 são multas ou visitas?", a: "São a meta de ações fiscais diretas em SST com redução de riscos, que é um indicador do Ministério. Não é um número de multas." },
      { q: "Pequenas empresas também são fiscalizadas?", a: "Sim, a fiscalização pode alcançar empresas de qualquer porte. O que muda é o enquadramento de cada obrigação, que o PGR e o PCMSO definem." },
    ],
  },
  {
    slug: "contador-sua-responsabilidade-no-esocial-sst-dos-clientes-e-como-se-proteger",
    title: "Contador: sua responsabilidade no eSocial SST dos clientes (e como se proteger)",
    metaTitle: "Contador e eSocial SST: responsabilidade e como se proteger | Venge",
    description:
      "A responsabilidade pelos eventos S-2210, S-2220 e S-2240 é do empregador. Entenda o que o contador pode assumir, o que precisa constar em contrato e como se proteger.",
    date: "2026-12-07",
    minutes: 5,
    service: "esocial-sst",
    intro:
      "A responsabilidade pelas informações de SST no eSocial é do empregador, que pode delegar o envio a terceiros, inclusive ao escritório contábil. O que o contador deve fazer é definir por escrito o que assume e o que depende de documento técnico do cliente.",
    body: [
      { t: "h2", v: "Quais são os eventos de SST no eSocial?" },
      { t: "ul", v: [
        "S-2210: comunicação de acidente de trabalho (CAT)",
        "S-2220: monitoramento da saúde do trabalhador (exames e ASO)",
        "S-2240: condições ambientais do trabalho e agentes nocivos",
      ] },
      { t: "h2", v: "De quem é a responsabilidade?" },
      { t: "p", v: "Do empregador. Ele pode outorgar o envio a terceiros, como clínica de medicina do trabalho, consultoria de SST ou o próprio escritório contábil. A entidade da categoria contábil orienta os escritórios a não assumirem obrigações de SST que não fazem parte da atividade contábil." },
      { t: "h2", v: "Por que o problema chega ao contador?" },
      { t: "p", v: "O escritório já envia os eventos de vínculo e remuneração, e o cliente tende a presumir que os de SST também estão ali. O contador depende de informação que não produz: ASO, laudos, CAT e dados do PGR e do PCMSO." },
      { t: "h2", v: "Como se proteger" },
      { t: "ul", v: [
        "Deixe no contrato o que o escritório faz e o que não faz em SST",
        "Exija que o cliente entregue os documentos técnicos (ASO, PGR, PCMSO, laudos) com prazo",
        "Registre por escrito as solicitações e as respostas",
        "Indique um parceiro técnico para elaborar e conferir os documentos",
        "Combine o fluxo de acidente: quem comunica a CAT e em quanto tempo",
      ] },
      { t: "p", v: "O S-2240, por exemplo, depende de informações técnicas que só o responsável por PGR e laudos tem. Sem esse dado, o evento sai errado ou nem sai." },
      { t: "cta", v: "Quer um parceiro técnico para o SST dos seus clientes? Conheça a parceria da Venge com escritórios contábeis.", label: "Conhecer a parceria", to: "/contadores" },
    ],
    faq: [
      { q: "O contador é obrigado a enviar os eventos de SST?", a: "A responsabilidade legal é do empregador. O contador só envia se for contratado e o contrato definir isso." },
      { q: "Quem fornece as informações do S-2240?", a: "Quem elabora o PGR e os laudos técnicos, como o LTCAT, a partir da avaliação dos riscos da empresa." },
      { q: "Como evitar que o cliente me culpe por multa?", a: "Com contrato claro, prazo para o cliente enviar os documentos e registro por escrito das solicitações." },
    ],
  },
  {
    slug: "abri-uma-empresa-em-prudente-checklist-de-sst-para-os-primeiros-90-dias",
    title: "Abri uma empresa em Prudente: checklist de SST para os primeiros 90 dias",
    metaTitle: "Abri uma empresa: checklist de SST para os primeiros 90 dias | Venge",
    description:
      "Checklist de segurança e saúde ocupacional para quem abriu empresa em Presidente Prudente: PGR, PCMSO, ASO admissional, treinamentos, EPI e eSocial, na ordem prática.",
    date: "2026-12-07",
    minutes: 4,
    service: "pgr",
    intro:
      "Quem abre uma empresa e contrata o primeiro funcionário precisa ter, nesta ordem: o ASO admissional antes de o trabalhador começar, o PGR da empresa, o PCMSO e os treinamentos que a função exige. Os 90 dias abaixo são uma sugestão prática de organização, não um prazo legal.",
    body: [
      { t: "h2", v: "Antes de contratar" },
      { t: "ul", v: [
        "Identifique o grau de risco e a atividade da empresa, que definem as obrigações",
        "Procure um médico do trabalho para o PCMSO e um profissional de SST para o PGR",
        "Defina a função e os riscos do primeiro cargo",
      ] },
      { t: "h2", v: "Na contratação" },
      { t: "ul", v: [
        "Faça o ASO admissional antes de o trabalhador iniciar as atividades",
        "Entregue os EPIs necessários e registre a entrega",
        "Faça os treinamentos de integração e os exigidos pela função",
      ] },
      { t: "h2", v: "No primeiro mês" },
      { t: "ul", v: [
        "Tenha o PGR com inventário de riscos e plano de ação",
        "Tenha o PCMSO com a lista de exames por função",
        "Confira os eventos de SST no eSocial, como o S-2220 e o S-2240",
      ] },
      { t: "h2", v: "Do segundo ao terceiro mês" },
      { t: "ul", v: [
        "Organize um arquivo único com ASO, certificados e fichas de EPI",
        "Marque no calendário os vencimentos de exames e treinamentos",
        "Revise o PGR se houver mudança de função, máquina ou local",
      ] },
      { t: "p", v: "A NR-1 traz tratamento diferenciado para MEI, microempresas e empresas de pequeno porte em situações específicas. O enquadramento depende do grau de risco da atividade e deve ser confirmado antes de abrir mão de qualquer documento." },
      { t: "cta", v: "O Venge Essencial reúne o básico de SST para pequenas empresas por R$ 59,90. Veja o que está incluído.", label: "Conhecer o Venge Essencial", to: "/venge-essencial" },
    ],
    faq: [
      { q: "Preciso de PGR se tenho um único funcionário?", a: "Em regra, empresas com empregados precisam gerenciar riscos. A NR-1 prevê tratamento diferenciado para MEI, ME e EPP em situações específicas; confirme o seu enquadramento." },
      { q: "O ASO admissional pode ser feito depois que o funcionário começa?", a: "Não. O exame admissional deve ser feito antes de o trabalhador assumir suas atividades." },
      { q: "Quem faz o PCMSO?", a: "O PCMSO é coordenado por médico do trabalho, a partir dos riscos identificados no PGR." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
