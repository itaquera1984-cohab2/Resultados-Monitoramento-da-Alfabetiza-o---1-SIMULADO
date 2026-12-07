// Agregação do 1º Simulado do 2º ano a partir da base aluno a aluno (fonte única).
// Usado por build-simulado1-2ano.ts (gera src/data_simulado1.ts) e verify-second-year.ts (confere).
import { MOCK_STUDENTS_EVOLUTION } from '../src/constants.ts';
import type { Simulado1ClassData, Simulado1SchoolData } from '../src/data_simulado1.ts';
import { IFL_WEIGHTS } from '../src/simuladoUtils.ts';

const LEVELS = ['N1', 'N2', 'N3', 'N4', 'LI', 'LF'] as const;
const round1 = (value: number) => Math.round(value * 10) / 10;
const round2 = (value: number) => Math.round(value * 100) / 100;
const key = (value: string) => value.trim().toUpperCase();

export interface SchoolOrder {
  name: string;
  rawName: string;
  classes: string[];
}

export function aggregateSecondYear(order: SchoolOrder[]): Simulado1SchoolData[] {
  const students = MOCK_STUDENTS_EVOLUTION;
  const known = new Set(order.map((school) => school.name));
  const unknownSchools = [...new Set(students.map((s) => s.escola ?? ''))].filter((name) => !known.has(name));
  if (unknownSchools.length) throw new Error(`Escolas da base sem lugar no consolidado: ${unknownSchools.join(', ')}`);

  return order.map((school) => {
    const schoolStudents = students.filter((s) => s.escola === school.name);
    const labels = [...school.classes];
    for (const turma of new Set(schoolStudents.map((s) => s.turma ?? ''))) {
      if (!labels.some((label) => key(label) === key(turma))) labels.push(turma);
    }

    const classes: Simulado1ClassData[] = labels
      .map((turma) => {
        const roster = schoolStudents.filter((s) => key(s.turma ?? '') === key(turma));
        const evaluated = roster.filter((s) => s.s1 in IFL_WEIGHTS);
        const avaliados = evaluated.length;
        const count = (level: string) => evaluated.filter((s) => s.s1 === level).length;
        const [n1, n2, n3, n4, li, lf] = LEVELS.map(count);
        const pct = (value: number) => (avaliados > 0 ? round1((value / avaliados) * 100) : 0);
        const ifl = avaliados > 0 ? evaluated.reduce((sum, s) => sum + IFL_WEIGHTS[s.s1], 0) / avaliados : 0;
        return {
          id: `${school.name}__${turma}`,
          escola: school.name,
          turma,
          prev: roster.length,
          avaliados,
          participacao: roster.length > 0 ? round1((avaliados / roster.length) * 100) : 0,
          n1Count: n1,
          n2Count: n2,
          n3Count: n3,
          n4Count: n4,
          inicianteCount: li,
          fluenteCount: lf,
          n1Perc: pct(n1),
          n2Perc: pct(n2),
          n3Perc: pct(n3),
          n4Perc: pct(n4),
          iniciantePerc: pct(li),
          fluentePerc: pct(lf),
          preTotalPerc: pct(n1 + n2 + n3 + n4),
          leitoresPerc: pct(li + lf),
          iflNum: round2(ifl),
          ifl: round2(ifl).toFixed(2),
          ...(avaliados === 0 ? { isPendente: true, statusNota: 'Sem lançamentos do 1º Simulado' } : {}),
        };
      })
      .filter((item) => item.prev > 0);

    const evaluatedSchool = schoolStudents.filter((s) => s.s1 in IFL_WEIGHTS);
    const iflGeral = evaluatedSchool.length > 0
      ? round2(evaluatedSchool.reduce((sum, s) => sum + IFL_WEIGHTS[s.s1], 0) / evaluatedSchool.length)
      : 0;
    return { name: school.name, rawName: school.rawName, iflGeral, iflGeralFormatted: iflGeral.toFixed(2), classes };
  });
}
