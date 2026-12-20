import { describe, expect, it } from "vitest";
import {
  absenteismoRotatividade,
  custoFuncionario,
  ajusteNaoUtil,
  diaNaoUtil,
  notasPilares,
  obrigacoes2027,
  toIcs,
  PILARES,
  gerarVaga,
} from "./calc";

const base = {
  salario: 3000,
  regime: "presumido" as const,
  rat: 2,
  fap: 1,
  terceiros: 5.8,
  vt: 0,
  va: 0,
  saude: 0,
  outros: 0,
  provisaoMulta: false,
};

describe("custoFuncionario", () => {
  it("Lucro Presumido: base com 13º, férias e 1/3, mais 20% + RAT + terceiros + FGTS", () => {
    const r = custoFuncionario(base);
    expect(r.base).toBeCloseTo(3000 * (1 + 1 / 12 + 1 / 12 + 1 / 36), 6);
    expect(r.inss).toBeCloseTo(r.base * 0.2, 6);
    expect(r.rat).toBeCloseTo(r.base * 0.02, 6);
    expect(r.terceiros).toBeCloseTo(r.base * 0.058, 6);
    expect(r.fgts).toBeCloseTo(r.base * 0.08, 6);
    expect(r.total).toBeCloseTo(r.base * (1 + 0.2 + 0.02 + 0.058 + 0.08), 6);
  });
  it("Simples comum não paga INSS patronal, RAT nem terceiros", () => {
    const r = custoFuncionario({ ...base, regime: "simples" });
    expect(r.inss + r.rat + r.terceiros).toBe(0);
    expect(r.total).toBeCloseTo(r.base * 1.08, 6);
  });
  it("Simples Anexo IV paga INSS patronal e RAT, mas não terceiros", () => {
    const r = custoFuncionario({ ...base, regime: "simples4" });
    expect(r.inss).toBeGreaterThan(0);
    expect(r.terceiros).toBe(0);
  });
  it("vale-transporte: empresa paga o que passa de 6% do salário", () => {
    expect(custoFuncionario({ ...base, vt: 400 }).vtEmpresa).toBeCloseTo(400 - 180, 6);
    expect(custoFuncionario({ ...base, vt: 100 }).vtEmpresa).toBe(0);
  });
  it("multa de 40% do FGTS entra quando provisionada", () => {
    const r = custoFuncionario({ ...base, provisaoMulta: true });
    expect(r.multaFgts).toBeCloseTo(r.fgts * 0.4, 6);
  });
});

describe("absenteismoRotatividade", () => {
  const p = {
    funcionarios: 20,
    diasMes: 22,
    custoMensal: 4400,
    diasAusentes: 22,
    extraAusencia: 0,
    desligamentos: 4,
    salarioMedio: 3000,
    pctSemJustaCausa: 100,
    anosDeCasa: 2,
    recrutamento: 1000,
    treinamento: 500,
    mesesRampa: 2,
    produtividadeRampa: 50,
  };
  it("taxa de absenteísmo e custo anual", () => {
    const r = absenteismoRotatividade(p);
    expect(r.taxaAbsenteismo).toBeCloseTo(22 / 440, 8);
    expect(r.custoAbsAno).toBeCloseTo(22 * 12 * (4400 / 22), 6); // 52.800
  });
  it("custo por desligamento soma aviso, multa, reposição e rampa", () => {
    const r = absenteismoRotatividade(p);
    expect(r.avisoPrevio).toBeCloseTo(3000 * (36 / 30), 6);
    expect(r.multaFgts).toBeCloseTo(0.4 * 0.08 * 3000 * 12 * 2, 6);
    expect(r.custoPorDesligamento).toBeCloseTo(
      r.avisoPrevio + r.multaFgts + 1000 + 500 + 2 * 4400 * 0.5,
      6,
    );
    expect(r.taxaRotatividade).toBeCloseTo(0.2, 8);
  });
  it("aviso prévio limitado a 90 dias", () => {
    expect(absenteismoRotatividade({ ...p, anosDeCasa: 30 }).avisoPrevio).toBeCloseTo(3000 * 3, 6);
  });
  it("sem funcionários não gera NaN", () => {
    const r = absenteismoRotatividade({ ...p, funcionarios: 0 });
    expect(Number.isFinite(r.pctFolha)).toBe(true);
  });
});

describe("calendário 2027", () => {
  it("identifica fim de semana e feriado", () => {
    expect(diaNaoUtil("2027-03-20")).toBe("sábado");
    expect(diaNaoUtil("2027-06-20")).toBe("domingo");
    expect(diaNaoUtil("2027-11-15")).toBe("Proclamação da República");
    expect(diaNaoUtil("2027-11-20")).toBe("sábado");
    expect(diaNaoUtil("2027-04-20")).toBeNull();
  });
  it("tem 12 vencimentos de DAS e FGTS", () => {
    const o = obrigacoes2027();
    expect(o.filter((x) => x.nome.startsWith("DAS")).length).toBe(12);
    expect(o.filter((x) => x.nome.startsWith("Recolhimento do FGTS")).length).toBe(12);
  });
  it("ICS é válido na estrutura", () => {
    const s = toIcs(obrigacoes2027().slice(0, 3));
    expect(s.startsWith("BEGIN:VCALENDAR")).toBe(true);
    expect((s.match(/BEGIN:VEVENT/g) ?? []).length).toBe(3);
    expect((s.match(/END:VEVENT/g) ?? []).length).toBe(3);
    expect(s.includes("\r\n")).toBe(true);
  });
});

describe("radar", () => {
  it("notas por pilar de 0 a 100", () => {
    const all2: Record<string, number> = {};
    PILARES.forEach((p) =>
      p.perguntas.forEach((_, i) => {
        all2[`${p.id}${i}`] = 2;
      }),
    );
    expect(notasPilares(all2).every((n) => n.nota === 100)).toBe(true);
    expect(notasPilares({}).every((n) => n.nota === 0)).toBe(true);
    expect(notasPilares({ fin0: 2, fin1: 1 }).find((n) => n.id === "fin")?.nota).toBe(50);
  });
});

describe("gerarVaga", () => {
  it("gera anúncio, roteiro e checklist com os dados", () => {
    const r = gerarVaga({
      empresa: "Empresa X",
      sobre: "",
      cargo: "Auxiliar administrativo",
      nivel: "Júnior",
      area: "Admin",
      cidade: "Presidente Prudente",
      regime: "CLT",
      jornada: "44h",
      faixa: "",
      atividades: "Emitir notas\nAtender clientes",
      requisitos: "Ensino médio",
      diferenciais: "",
      beneficios: "VR",
      competencias: ["Organização"],
    });
    expect(r.anuncio).toContain("Auxiliar administrativo (Júnior)");
    expect(r.anuncio).toContain("• Emitir notas");
    expect(r.roteiro).toContain("[Organização]");
    expect(r.checklist).toContain("ASO");
  });
});

describe("ajuste quando o dia 20 não é útil", () => {
  it("FGTS antecipa e DAS prorroga", () => {
    expect(ajusteNaoUtil("Recolhimento do FGTS (FGTS Digital)", "2027-02-20")).toEqual({
      regra: "antecipado",
      data: "2027-02-19",
    });
    expect(ajusteNaoUtil("DAS do Simples Nacional", "2027-06-20")).toEqual({
      regra: "prorrogado",
      data: "2027-06-21",
    });
    expect(ajusteNaoUtil("DAS do Simples Nacional", "2027-05-20")).toBeNull();
    expect(ajusteNaoUtil("eSocial SST", "2027-02-20")).toBeNull();
  });
});
