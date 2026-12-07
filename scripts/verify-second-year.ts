// Confere o 1º Simulado do 2º ano: regra oficial, fonte única e ausência de dados de exemplo.
// Uso: npm run verify:second-year
import assert from 'node:assert/strict';
import { classifyReadingSimulado, MOCK_STUDENTS_EVOLUTION } from '../src/constants.ts';
import { SIMULADO1_SCHOOLS_RAW } from '../src/data_simulado1.ts';
import { aggregateSecondYear } from './simulado1-2ano-aggregate.ts';

// 1. Regra oficial: modo qualitativo primeiro; depois a Leitura de Texto Curto prevalece.
const cases: Array<[Parameters<typeof classifyReadingSimulado>[0], string]> = [
  [{ modo: 'Não leu', palavras: 0, pseudopalavras: 0, texto: 0 }, 'N1'],
  [{ modo: 'Soletrou', palavras: 9, pseudopalavras: 2, texto: 1 }, 'N2'],
  [{ modo: 'Silabou', palavras: 22, pseudopalavras: 11, texto: 0 }, 'N3'],
  [{ modo: 'Leu', palavras: 60, pseudopalavras: 40, texto: 83 }, 'LF'],
  [{ modo: 'Leu', palavras: 60, pseudopalavras: 25, texto: 75 }, 'LF'],
  [{ modo: 'Leu', palavras: 39, pseudopalavras: 24, texto: 60 }, 'LF'],
  [{ modo: 'Leu', palavras: 57, pseudopalavras: 40, texto: 59 }, 'LI'],
  [{ modo: 'Leu', palavras: 12, pseudopalavras: 6, texto: 8 }, 'N4'],
  [{ modo: 'Leu', palavras: 8, pseudopalavras: 5, texto: 13 }, 'LI'],
  [{ modo: 'Leu', palavras: 10, pseudopalavras: 10, texto: 10 }, 'N4'],
  [{ palavras: 0, pseudopalavras: 0, texto: 0 }, 'N1'],
];
for (const [details, expected] of cases) {
  assert.equal(classifyReadingSimulado(details), expected, `Regra oficial: ${JSON.stringify(details)}`);
}

// 2. Cada aluno avaliado está classificado pela regra a partir das próprias contagens.
const evaluated = MOCK_STUDENTS_EVOLUTION.filter((s) => s.s1 !== 'NÃO AVALIADO');
for (const student of evaluated) {
  assert.ok(student.s1Details, `Aluno avaliado sem contagens: ${student.escola} ${student.turma} ${student.name}`);
  assert.equal(student.s1, classifyReadingSimulado(student.s1Details), `Nível divergente: ${student.name}`);
}

// 3. Simulado 2 e Saída Prevista sem valores de exemplo.
assert.ok(MOCK_STUDENTS_EVOLUTION.every((s) => s.s2 === '' && s.saida === ''), 'Simulado 2/Saída com valores sem fonte');

// 4. Identificadores únicos.
assert.equal(new Set(MOCK_STUDENTS_EVOLUTION.map((s) => s.id)).size, MOCK_STUDENTS_EVOLUTION.length, 'IDs de alunos repetidos');

// 5. O consolidado por turma/escola é exatamente a agregação da base de alunos.
const order = SIMULADO1_SCHOOLS_RAW.map((school) => ({
  name: school.name,
  rawName: school.rawName,
  classes: school.classes.map((item) => item.turma),
}));
assert.deepEqual(
  JSON.parse(JSON.stringify(SIMULADO1_SCHOOLS_RAW)),
  JSON.parse(JSON.stringify(aggregateSecondYear(order))),
  'data_simulado1.ts desatualizado: rode npm run build:simulado1-2ano',
);

// 6. Lauro Vicente 2º A (lançamento posterior) e Abdias 2º B/C (complemento dos relatórios) presentes.
const classOf = (school: string, turma: string) =>
  SIMULADO1_SCHOOLS_RAW.find((s) => s.name.includes(school))?.classes.find((c) => c.turma.toUpperCase() === turma);
assert.equal(classOf('LAURO VICENTE', '2º ANO A')?.avaliados, 16);
assert.equal(classOf('ABDIAS', '2º ANO B')?.prev, 18);
assert.equal(classOf('ABDIAS', '2º ANO B')?.avaliados, 15);
assert.equal(classOf('ABDIAS', '2º ANO C')?.prev, 19);
assert.equal(classOf('ABDIAS', '2º ANO C')?.avaliados, 17);

const total = SIMULADO1_SCHOOLS_RAW.flatMap((s) => s.classes);
const count = (field: 'avaliados' | 'prev' | 'fluenteCount' | 'inicianteCount') => total.reduce((sum, c) => sum + (c[field] ?? 0), 0);
console.log(JSON.stringify({
  checks: 'passed',
  escolas: SIMULADO1_SCHOOLS_RAW.length,
  turmas: total.length,
  matriculados: count('prev'),
  avaliados: count('avaliados'),
  leitorFluentePerc: Math.round((count('fluenteCount') / count('avaliados')) * 1000) / 10,
  leitorIniciantePerc: Math.round((count('inicianteCount') / count('avaliados')) * 1000) / 10,
}, null, 2));
