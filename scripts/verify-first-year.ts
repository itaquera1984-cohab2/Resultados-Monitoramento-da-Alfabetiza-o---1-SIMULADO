import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import {
  FIRST_YEAR_CLASSES,
  FIRST_YEAR_IMPORT_SUMMARY,
  FIRST_YEAR_STUDENTS,
} from '../src/data_simulado1ano.ts';
import {
  THIRD_YEAR_CLASSES,
  THIRD_YEAR_IMPORT_SUMMARY,
  THIRD_YEAR_STUDENTS,
} from '../src/data_simulado3ano.ts';
import { classifyReadingSimulado } from '../src/constants.ts';
import { SIMULADO1_SCHOOLS_RAW } from '../src/data_simulado1.ts';

// Hashes da base do 2º ano após a correção de dez/2026 (regra do texto + base posterior
// + Abdias B/C dos PDFs). Se a base do 2º ano for alterada de propósito, rode
// `npm run build:simulado1-2ano` e `npm run verify:second-year` e atualize estes hashes.
const protectedSecondYearFiles: Record<string, string> = {
  'src/constants.ts': '8472df389b50c5acb5ed30062a18f5b2cf314c58e24917cced074b1be42c0ee5',
  'src/data_simulado1.ts': 'a462430237bd3c325a7971b58e8268ffe2fa82f00352870a2db94574d395e1f5',
  'src/data_simulado2ano_complemento.ts': '2e0b0d0127410d57e4f0699caaee01dc899454af4fd89b6056896282be69f175',
  'src/dadosTurmasCaed.ts': '4fb6f89b1b7338ed5423b948aaf9442d4ad353236ecaccc1ff2b579b05210ab1',
};

for (const [path, expectedHash] of Object.entries(protectedSecondYearFiles)) {
  // Quebras de linha normalizadas (LF): o Git pode gravar CRLF no Windows sem mudar o conteúdo.
  const actualHash = createHash('sha256').update(readFileSync(path, 'utf8').split(String.fromCharCode(13)).join('')).digest('hex');
  assert.equal(actualHash, expectedHash, `A base protegida do 2º ano foi alterada: ${path}`);
}

const abdias = SIMULADO1_SCHOOLS_RAW.find(
  (school) => school.name === 'E.M. ABDIAS JUNIOR SANTIAGO E SILVA',
);
assert.ok(abdias, 'Escola Abdias não encontrada no consolidado do 2º ano');
assert.deepEqual(abdias.classes.map((item) => item.turma), ['2º ANO A', '2º ANO B', '2º ANO C']);
const abdiasSecondA = abdias.classes[0];
assert.equal(abdiasSecondA.prev, 18);
assert.equal(abdiasSecondA.avaliados, 14);
assert.equal(abdiasSecondA.n3Count, 2);
assert.equal(abdiasSecondA.inicianteCount, 8);
assert.equal(abdiasSecondA.fluenteCount, 4);
assert.equal(abdiasSecondA.ifl, '6.64');
assert.equal(abdias.classes[1].prev, 18);
assert.equal(abdias.classes[1].avaliados, 15);
assert.equal(abdias.classes[2].prev, 19);
assert.equal(abdias.classes[2].avaliados, 17);
assert.equal(abdias.iflGeralFormatted, '5.83');

assert.equal(FIRST_YEAR_IMPORT_SUMMARY.sourcePdfCount, 100);
assert.equal(FIRST_YEAR_IMPORT_SUMMARY.classCount, 100);
assert.equal(FIRST_YEAR_CLASSES.length, 100);
assert.equal(FIRST_YEAR_IMPORT_SUMMARY.studentCount, FIRST_YEAR_STUDENTS.length);

const evaluated = FIRST_YEAR_STUDENTS.filter((student) => student.s1 !== 'NÃO AVALIADO');
assert.equal(evaluated.length, FIRST_YEAR_IMPORT_SUMMARY.evaluatedCount);
assert.equal(
  FIRST_YEAR_STUDENTS.length - evaluated.length,
  FIRST_YEAR_IMPORT_SUMMARY.notEvaluatedCount,
);
assert.equal(
  Object.values(FIRST_YEAR_IMPORT_SUMMARY.levels).reduce((sum, count) => sum + count, 0),
  evaluated.length,
);
assert.equal(new Set(FIRST_YEAR_STUDENTS.map((student) => student.id)).size, FIRST_YEAR_STUDENTS.length);

for (const student of evaluated) {
  const details = student.s1Details;
  if (details.palavras !== null && details.pseudopalavras !== null && details.texto !== null) {
    assert.equal(classifyReadingSimulado({
      modo: details.modo,
      palavras: details.palavras,
      pseudopalavras: details.pseudopalavras,
      texto: details.texto,
    }), student.s1, `${student.escola} / ${student.turma} / ${student.name}`);
  } else if (details.modo === 'Não leu') {
    assert.equal(student.s1, 'N1');
  } else if (details.modo === 'Soletrou') {
    assert.equal(student.s1, 'N2');
  } else if (details.modo === 'Silabou') {
    assert.equal(student.s1, 'N3');
  }
  assert.equal('entrada' in student, false);
}

assert.equal(THIRD_YEAR_IMPORT_SUMMARY.sourcePdfCount, 91);
assert.equal(THIRD_YEAR_IMPORT_SUMMARY.classCount, 91);
assert.equal(THIRD_YEAR_CLASSES.length, 91);
assert.equal(THIRD_YEAR_IMPORT_SUMMARY.studentCount, THIRD_YEAR_STUDENTS.length);

const thirdYearEvaluated = THIRD_YEAR_STUDENTS.filter((student) => student.s1 !== 'NÃO AVALIADO');
assert.equal(thirdYearEvaluated.length, THIRD_YEAR_IMPORT_SUMMARY.evaluatedCount);
assert.equal(
  Object.values(THIRD_YEAR_IMPORT_SUMMARY.levels).reduce((sum, count) => sum + count, 0),
  thirdYearEvaluated.length,
);

for (const student of thirdYearEvaluated) {
  const details = student.s1Details;
  if (details.palavras !== null && details.pseudopalavras !== null && details.texto !== null) {
    assert.equal(classifyReadingSimulado({
      modo: details.modo,
      palavras: details.palavras,
      pseudopalavras: details.pseudopalavras,
      texto: details.texto,
    }), student.s1, `${student.escola} / ${student.turma} / ${student.name}`);
  } else if (details.modo === 'Não leu') {
    assert.equal(student.s1, 'N1');
  } else if (details.modo === 'Soletrou') {
    assert.equal(student.s1, 'N2');
  } else if (details.modo === 'Silabou') {
    assert.equal(student.s1, 'N3');
  } else {
    assert.fail(`Registro do 3º ano sem dados suficientes: ${student.escola} / ${student.turma} / ${student.name}`);
  }
  assert.equal('entrada' in student, false);
}

console.log(JSON.stringify({
  pdfs: FIRST_YEAR_IMPORT_SUMMARY.sourcePdfCount,
  turmas: FIRST_YEAR_IMPORT_SUMMARY.classCount,
  escolas: FIRST_YEAR_IMPORT_SUMMARY.schoolCount,
  registros: FIRST_YEAR_STUDENTS.length,
  avaliados: evaluated.length,
  semAvaliacao: FIRST_YEAR_IMPORT_SUMMARY.notEvaluatedCount,
  niveis: FIRST_YEAR_IMPORT_SUMMARY.levels,
  terceiroAno: {
    pdfs: THIRD_YEAR_IMPORT_SUMMARY.sourcePdfCount,
    turmas: THIRD_YEAR_IMPORT_SUMMARY.classCount,
    escolas: THIRD_YEAR_IMPORT_SUMMARY.schoolCount,
    registros: THIRD_YEAR_STUDENTS.length,
    avaliados: thirdYearEvaluated.length,
    niveis: THIRD_YEAR_IMPORT_SUMMARY.levels,
  },
  segundoAnoProtegido: Object.keys(protectedSecondYearFiles),
}, null, 2));
