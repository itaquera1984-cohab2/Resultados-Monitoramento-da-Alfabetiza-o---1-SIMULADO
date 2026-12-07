// Gera src/data_simulado1.ts a partir da base aluno a aluno do 2º ano (src/constants.ts).
// Uso: npm run build:simulado1-2ano
import { readFileSync, writeFileSync } from 'node:fs';
import { SIMULADO1_SCHOOLS_RAW } from '../src/data_simulado1.ts';
import { aggregateSecondYear } from './simulado1-2ano-aggregate.ts';

const target = 'src/data_simulado1.ts';
const current = readFileSync(target, 'utf8');
const interfacesStart = current.indexOf('export interface Simulado1ClassData');
const interfacesEnd = current.indexOf('/**', current.indexOf('export interface Simulado1SchoolData'));
if (interfacesStart < 0 || interfacesEnd < 0) throw new Error('Não encontrei as interfaces em data_simulado1.ts');
const interfaces = current.slice(interfacesStart, interfacesEnd).trimEnd();

const order = SIMULADO1_SCHOOLS_RAW.map((school) => ({
  name: school.name,
  rawName: school.rawName,
  classes: school.classes.map((item) => item.turma),
}));
const schools = aggregateSecondYear(order);

const content = `/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * 1º SIMULADO MUNICIPAL DE FLUÊNCIA LEITORA 2026 — 2º ANO
 * Consolidado por escola e turma. ARQUIVO GERADO: não editar à mão.
 * Fonte única: base aluno a aluno em src/constants.ts (MOCK_STUDENTS_EVOLUTION), já
 * classificada pela regra oficial. Regenerar com: npm run build:simulado1-2ano
 */

${interfaces}

/**
 * ${schools.length} Escolas da Rede Municipal - 1º Simulado 2026
 */
export const SIMULADO1_SCHOOLS_RAW: Simulado1SchoolData[] = ${JSON.stringify(schools, null, 2)};

/**
 * Escolas da rede cujos dados do 1º Simulado não foram incluídos.
 */
export const SIMULADO1_PENDING_SCHOOLS: string[] = [];
`;
writeFileSync(target, content, 'utf8');
const classes = schools.reduce((total, school) => total + school.classes.length, 0);
const evaluated = schools.reduce((total, school) => total + school.classes.reduce((sum, item) => sum + item.avaliados, 0), 0);
console.log(`Gerado ${target}: ${schools.length} escolas, ${classes} turmas, ${evaluated} avaliados.`);
