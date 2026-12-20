export type ToolSlug =
  | "index"
  | "custo-funcionario"
  | "absenteismo-rotatividade"
  | "calendario-2027"
  | "gerador-de-vaga"
  | "radar-de-gestao"
  | "planilhas";

export type Faq = { q: string; a: string };

export type ToolSeoInfo = {
  path: string;
  title: string;
  description: string;
  name: string;
  crumb: string;
  h2: string;
  paras: string[];
  faq: Faq[];
};

const LOCAL = "Presidente Prudente";

export const TOOL_SEO: Record<ToolSlug, ToolSeoInfo> = {
  index: {
    path: "/ferramentas",
    title: `Ferramentas gratuitas para empresas de ${LOCAL} e região | Venge`,
    description: `Calculadoras e planilhas grátis para gestores de ${LOCAL} e Oeste Paulista: custo de funcionário, absenteísmo, calendário 2027, vaga e planilhas em Excel.`,
    name: "Ferramentas gratuitas para gestores",
    crumb: "Ferramentas gratuitas",
    h2: `Ferramentas gratuitas para empresas de ${LOCAL} e Oeste Paulista`,
    paras: [
      `A Venge Saúde Ocupacional atende empresas de ${LOCAL} e do Oeste Paulista com segurança e saúde ocupacional. Estas ferramentas nasceram da rotina de quem gere uma empresa na região: contratar, pagar a folha, cumprir prazos e decidir com número.`,
      `Todas são gratuitas e mostram as premissas de cada conta. Os cálculos são estimativas para planejamento; a conferência final é sempre com a contabilidade da empresa.`,
    ],
    faq: [
      {
        q: "As ferramentas são realmente gratuitas?",
        a: "Sim. Você usa a calculadora ou baixa a planilha sem pagar. Para liberar o resultado pedimos nome, contato e dados básicos da empresa, e usamos essas informações só conforme a nossa política de privacidade.",
      },
      {
        q: `Servem para empresas de ${LOCAL} e região?`,
        a: "Servem para qualquer empresa brasileira, porque as regras de CLT, FGTS e obrigações acessórias são nacionais. O que muda de cidade para cidade, como piso salarial e convenção coletiva, deve ser conferido com o sindicato da categoria.",
      },
      {
        q: "Os resultados substituem o contador?",
        a: "Não. São estimativas para planejar e comparar cenários. Confirme alíquotas, regime tributário e prazos com a sua contabilidade antes de decidir.",
      },
    ],
  },
  "custo-funcionario": {
    path: "/ferramentas/custo-funcionario",
    title: `Custo de funcionário CLT: calculadora grátis | ${LOCAL}`,
    description: `Calcule quanto um funcionário CLT custa de verdade para a empresa: salário, 13º, férias, FGTS, encargos e benefícios. Para empresas de ${LOCAL} e região.`,
    name: "Calculadora de custo real de um funcionário CLT",
    crumb: "Custo real de um funcionário",
    h2: `Quanto custa um funcionário para empresas de ${LOCAL} e região`,
    paras: [
      `Quem contrata em ${LOCAL} ou no Oeste Paulista costuma olhar só o salário combinado. O custo real inclui 13º, férias com 1/3, FGTS e, conforme o regime tributário, encargos patronais e benefícios. Esta calculadora separa cada parte para você ver onde o dinheiro vai.`,
      `Lembre também dos custos de saúde e segurança que acompanham cada contratação: exame admissional, exames periódicos e treinamentos obrigatórios. Eles variam conforme a função e o risco, e a Venge orça esses itens para empresas da região.`,
    ],
    faq: [
      {
        q: "Quanto custa um funcionário CLT para a empresa?",
        a: "Além do salário, entram o 13º, as férias com 1/3, o FGTS de 8% e, dependendo do regime, INSS patronal, RAT e contribuições a terceiros, mais vale-transporte, alimentação e outros benefícios. A calculadora mostra o custo mensal e anual para o seu caso.",
      },
      {
        q: "Empresa do Simples Nacional paga INSS patronal?",
        a: "Nos anexos I, II, III e V a contribuição previdenciária patronal já está dentro do DAS. No anexo IV a empresa paga 20% de INSS patronal e o RAT separadamente. Confirme o seu enquadramento com a contabilidade.",
      },
      {
        q: "Exames e treinamentos entram nessa conta?",
        a: "Não automaticamente. Exame admissional, exames periódicos e treinamentos de NR são custos por contratação que variam com a função e o risco. A Venge faz o orçamento para empresas de Presidente Prudente e região.",
      },
      {
        q: "O resultado vale para qualquer cidade?",
        a: "As regras de CLT, FGTS e INSS são nacionais. Piso da categoria e benefícios previstos em convenção coletiva dependem do sindicato da sua região, então confira esses valores antes de contratar.",
      },
    ],
  },
  "absenteismo-rotatividade": {
    path: "/ferramentas/absenteismo-rotatividade",
    title: `Calculadora de absenteísmo e rotatividade | ${LOCAL}`,
    description: `Descubra quanto as faltas e a troca de funcionários custam por ano à sua empresa. Calculadora grátis para gestores de ${LOCAL} e Oeste Paulista.`,
    name: "Calculadora de custo do absenteísmo e da rotatividade",
    crumb: "Absenteísmo e rotatividade",
    h2: `Absenteísmo e rotatividade nas empresas de ${LOCAL} e região`,
    paras: [
      `Falta e troca de funcionário raramente aparecem como uma linha no financeiro, mas pesam no resultado: hora paga e não trabalhada, horas extras de quem cobre, tempo de seleção e treinamento de quem chega. A calculadora transforma esses itens em um valor anual com as premissas à vista.`,
      `Parte das ausências tem relação com saúde e segurança no trabalho. Exames em dia, riscos mapeados no PGR e treinamentos adequados ajudam a reduzir afastamentos, e é aí que a Venge atua nas empresas de ${LOCAL} e do Oeste Paulista.`,
    ],
    faq: [
      {
        q: "O que é absenteísmo?",
        a: "É a ausência do trabalhador no horário previsto, por falta, atraso ou afastamento. Medido em percentual do tempo previsto de trabalho, mostra o quanto da jornada paga deixou de ser cumprida.",
      },
      {
        q: "O que é rotatividade (turnover)?",
        a: "É a proporção de trabalhadores que entram e saem da empresa em um período. Cada saída gera custo de rescisão, seleção, admissão e treinamento de um substituto.",
      },
      {
        q: "Como reduzir faltas e afastamentos?",
        a: "Comece por entender as causas: doença, acidente, clima ruim ou desligamento por falta de função clara. Do lado de saúde e segurança, ajudam o PGR atualizado, os exames ocupacionais no prazo e os treinamentos de NR conforme a atividade.",
      },
      {
        q: "O resultado é exato?",
        a: "É uma estimativa para planejamento, baseada nos números que você informa. Quanto mais fiéis os dados de folha e de ponto, mais próximo da realidade.",
      },
    ],
  },
  "calendario-2027": {
    path: "/ferramentas/calendario-2027",
    title: `Calendário de obrigações 2027 para empresas | ${LOCAL}`,
    description: `Prazos de 2027 para a sua empresa: DAS, FGTS Digital, 13º, DEFIS e SST. Baixe o calendário para a agenda. Para empresas de ${LOCAL} e região.`,
    name: "Calendário de obrigações 2027",
    crumb: "Calendário de obrigações 2027",
    h2: `Calendário de obrigações 2027 para empresas de ${LOCAL} e região`,
    paras: [
      `O calendário reúne os prazos que mais pegam o gestor: DAS, FGTS Digital, 13º salário, DEFIS e os eventos de SST no eSocial. Você baixa o arquivo e importa na agenda do celular ou do computador, com lembretes.`,
      `Quando o dia 20 cai em fim de semana ou feriado, a ferramenta mostra a data ajustada: o FGTS Digital antecipa para o dia útil anterior e o DAS passa para o dia útil seguinte. Os feriados considerados são os nacionais; confira se há feriado municipal em ${LOCAL} ou na sua cidade que altere o funcionamento de bancos e repartições.`,
    ],
    faq: [
      {
        q: "Quando vence o FGTS Digital?",
        a: "O recolhimento vence no dia 20 do mês seguinte à competência e é pago por Pix. Se o dia 20 cair em fim de semana ou feriado, o prazo é antecipado para o dia útil anterior, e não adiado. Em 2027 isso vale para fevereiro, março, junho e novembro.",
      },
      {
        q: "Quando vence o DAS do Simples Nacional?",
        a: "O DAS vence no dia 20 de cada mês, referente ao mês anterior. Se o dia 20 cair em fim de semana ou feriado, o vencimento passa para o primeiro dia útil seguinte. Em 2027 isso vale para fevereiro, março, junho e novembro.",
      },
      {
        q: "Quais são os prazos do 13º salário?",
        a: "A primeira parcela deve ser paga até 30 de novembro e a segunda até 20 de dezembro, conforme a Lei 4.749/1965.",
      },
      {
        q: "Por que não aparecem DCTFWeb e EFD-Reinf?",
        a: "As fontes consultadas divergem sobre esses prazos conforme o enquadramento da empresa. Para quem está fora do Simples, a página orienta confirmar essas datas com a contabilidade em vez de arriscar uma informação errada.",
      },
    ],
  },
  "gerador-de-vaga": {
    path: "/ferramentas/gerador-de-vaga",
    title: `Gerador de vaga e roteiro de entrevista | ${LOCAL}`,
    description: `Monte o anúncio da vaga e o roteiro de entrevista por competência em minutos. Ferramenta grátis para empresas de ${LOCAL} e Oeste Paulista.`,
    name: "Gerador de vaga e roteiro de entrevista",
    crumb: "Gerador de vaga",
    h2: `Vaga e entrevista para empresas de ${LOCAL} e região`,
    paras: [
      `Um bom anúncio traz cargo, atribuições, requisitos, benefícios, local e como se candidatar. O gerador monta esse texto e um roteiro de perguntas por competência. O resultado é um rascunho: revise e ajuste à realidade da sua empresa antes de publicar.`,
      `Ao anunciar em ${LOCAL} ou no Oeste Paulista, informe a cidade, o bairro ou a região e se o trabalho é presencial. Isso filtra candidatos e evita perda de tempo. Na contratação, lembre que o exame admissional é feito antes de o trabalhador começar na função.`,
    ],
    faq: [
      {
        q: "O que não pode faltar em um anúncio de vaga?",
        a: "Nome do cargo, principais atividades, requisitos, benefícios, local de trabalho, horário e a forma de se candidatar. Evite exigências que não tenham relação com a função.",
      },
      {
        q: "O texto gerado é final?",
        a: "Não. É um rascunho feito a partir de modelos e das informações que você preenche. Revise, ajuste ao tom da empresa e confira as informações de salário e benefícios.",
      },
      {
        q: "O exame admissional é obrigatório?",
        a: "Sim, para empregados CLT o exame médico admissional deve ser realizado antes de o trabalhador assumir suas atividades. A Venge realiza exames ocupacionais para empresas de Presidente Prudente e região.",
      },
      {
        q: "Como conduzir a entrevista por competência?",
        a: "Faça perguntas sobre situações reais já vividas pelo candidato e peça exemplos concretos. O roteiro traz perguntas organizadas por competência para você comparar candidatos com o mesmo critério.",
      },
    ],
  },
  "radar-de-gestao": {
    path: "/ferramentas/radar-de-gestao",
    title: `Radar de gestão: diagnóstico grátis para empresas | ${LOCAL}`,
    description: `Responda 15 perguntas e veja um gráfico dos 5 pilares da gestão da sua empresa. Diagnóstico grátis para gestores de ${LOCAL} e Oeste Paulista.`,
    name: "Radar de gestão",
    crumb: "Radar de gestão",
    h2: `Diagnóstico de gestão para empresas de ${LOCAL} e região`,
    paras: [
      `O radar é uma autoavaliação rápida: 15 perguntas, 5 pilares do negócio e um gráfico que mostra onde a empresa está mais forte e onde precisa de atenção. Serve para o gestor priorizar o que resolver primeiro.`,
      `É um ponto de partida, não um laudo. Se o resultado indicar riscos de saúde e segurança, a Venge faz um diagnóstico gratuito presencial para empresas de ${LOCAL} e do Oeste Paulista.`,
    ],
    faq: [
      {
        q: "Quanto tempo leva?",
        a: "Poucos minutos. São 15 perguntas de múltipla escolha e o resultado aparece com um gráfico por pilar.",
      },
      {
        q: "O diagnóstico substitui uma consultoria?",
        a: "Não. É uma autoavaliação baseada nas suas respostas e serve para priorizar o que olhar primeiro. Uma consultoria analisa a empresa de perto.",
      },
      {
        q: "Quais áreas o radar avalia?",
        a: "Cinco pilares da gestão do negócio, que aparecem no gráfico de resultado, com a nota de cada um.",
      },
      {
        q: "Serve para empresa pequena?",
        a: "Sim. As perguntas foram pensadas para pequenas e médias empresas, inclusive as de comércio, indústria, serviços e agro da região.",
      },
    ],
  },
  planilhas: {
    path: "/ferramentas/planilhas",
    title: `Planilha financeira da PME e planejamento 2027 em Excel | ${LOCAL}`,
    description: `Baixe grátis a planilha financeira da PME e a de planejamento 2027 do gestor, com fórmulas e exemplos. Para empresas de ${LOCAL} e Oeste Paulista.`,
    name: "Planilhas gratuitas em Excel para gestores",
    crumb: "Planilhas em Excel",
    h2: `Planilhas em Excel para empresas de ${LOCAL} e região`,
    paras: [
      `São duas planilhas para o gestor de pequena e média empresa: uma de controle financeiro, com fluxo de caixa, DRE e painel, e outra de planejamento 2027, com metas, orçamento, realizado, desvios e rotina de gestão.`,
      `Os valores que vêm preenchidos são exemplos inventados, só para mostrar como a planilha funciona. Substitua pelos números da sua empresa nas células de entrada, destacadas em azul com fundo amarelo.`,
    ],
    faq: [
      {
        q: "As planilhas são gratuitas?",
        a: "Sim. Você baixa depois de informar seus dados de contato. Não há cobrança.",
      },
      {
        q: "Em qual programa funcionam?",
        a: "Foram feitas em Excel (arquivo .xlsx), com fórmulas que recalculam quando você altera os valores de entrada.",
      },
      {
        q: "Os números que vêm preenchidos são reais?",
        a: "Não. São exemplos inventados para mostrar o funcionamento. Troque pelos dados da sua empresa.",
      },
      {
        q: "A planilha serve para empresa de qualquer ramo?",
        a: "Sim, a estrutura é geral para pequenas e médias empresas. Adapte as categorias de receitas e despesas à sua realidade.",
      },
    ],
  },
};
