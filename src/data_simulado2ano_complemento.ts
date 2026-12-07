// Complemento do 1º Simulado do 2º ano: turmas 2º ANO B e 2º ANO C da E.M. Abdias Junior Santiago e Silva.
// Estas turmas não constavam da base aluno a aluno; os registros vêm dos relatórios oficiais (emitidos em 27/08/2026):
//   Abdias Júnior Santiago e Silva EM - ENSINO FUNDAMENTAL DE 9 ANOS - 2º ANO B.pdf (SHA-256 46ba676be9c6857b426b52a3d87e8f60a7f62fe60a9ac0be9e1d20c8da4afeb9)
//   Abdias Júnior Santiago e Silva EM - ENSINO FUNDAMENTAL DE 9 ANOS - 2º ANO C.pdf (SHA-256 8ea2064f3902b4d5446c15df489b00ca255027c29bbce77b4b32e78b4ca5221b)
// - Matriculados (18 e 19) conforme o consolidado do 2º ano; números de chamada sem lançamento no relatório
//   entram como "NÃO AVALIADO" identificados apenas pelo número, pois o relatório não traz o nome.
// - Não há nível de entrada (CAEd) por aluno para estas turmas: "NÃO AVALIADO".
// - "s1: AVALIADO" é substituído pela classificação oficial ao carregar (ver constants.ts).
import type { StudentEvolutionRecord } from './constants';

export const SECOND_YEAR_SIMULADO1_SUPPLEMENT: StudentEvolutionRecord[] = [
  {
    "id": 900001,
    "numero": 1,
    "name": "ARTHUR DOS SANTOS AZEVEDO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 60,
      "pseudopalavras": 27,
      "texto": 82
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900002,
    "numero": 2,
    "name": "DAVI HENRIQUE GUERREIRO CHAVES",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 37,
      "pseudopalavras": 30,
      "texto": 32
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900003,
    "numero": 3,
    "name": "HEITOR MIGUEL DOS SANTOS CONTE",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 30,
      "pseudopalavras": 20,
      "texto": 26
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900004,
    "numero": 4,
    "name": "ESTUDANTE Nº 4 (NOME NÃO CONSTA NO RELATÓRIO)",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "NÃO AVALIADO",
    "s2": "",
    "saida": ""
  },
  {
    "id": 900005,
    "numero": 5,
    "name": "LAURA BEATRIZ DOS SANTOS",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 23,
      "pseudopalavras": 14,
      "texto": 15
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900006,
    "numero": 6,
    "name": "ESTUDANTE Nº 6 (NOME NÃO CONSTA NO RELATÓRIO)",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "NÃO AVALIADO",
    "s2": "",
    "saida": ""
  },
  {
    "id": 900007,
    "numero": 7,
    "name": "MANUELLA DE SOUZA CORDEIRO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 46,
      "pseudopalavras": 23,
      "texto": 39
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900008,
    "numero": 8,
    "name": "MANUELLY VICTORIA DE CASTRO SEBASTIAO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 56,
      "pseudopalavras": 33,
      "texto": 83
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900009,
    "numero": 9,
    "name": "MIGUEL LUCCA SANTOS DE PAULA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 53,
      "pseudopalavras": 32,
      "texto": 60
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900010,
    "numero": 10,
    "name": "MIKAELLY VITORIA MOREIRA DA SILVA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 45,
      "pseudopalavras": 25,
      "texto": 40
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900011,
    "numero": 11,
    "name": "ESTUDANTE Nº 11 (NOME NÃO CONSTA NO RELATÓRIO)",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "NÃO AVALIADO",
    "s2": "",
    "saida": ""
  },
  {
    "id": 900012,
    "numero": 12,
    "name": "MIRELLA OLIVEIRA DAVI",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 5,
      "pseudopalavras": 0,
      "texto": 0
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900013,
    "numero": 13,
    "name": "NAUANY VICENTE CORREA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 49,
      "pseudopalavras": 32,
      "texto": 59
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900014,
    "numero": 14,
    "name": "PEDRO HENRIQUE FREITAS DA SILVA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 18,
      "pseudopalavras": 10,
      "texto": 11
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900015,
    "numero": 15,
    "name": "RAUAN PABLO PAIVA FERNANDES DA SILVA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 42,
      "pseudopalavras": 25,
      "texto": 42
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900016,
    "numero": 16,
    "name": "VALENTINA BARBOSA DE OLIVEIRA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 15,
      "pseudopalavras": 7,
      "texto": 11
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900017,
    "numero": 17,
    "name": "KEVIN DA SILVA CONCEICAO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 25,
      "pseudopalavras": 19,
      "texto": 24
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900018,
    "numero": 18,
    "name": "GUILHERME CLEISON DUARTE",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO B",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 14,
      "pseudopalavras": 8,
      "texto": 12
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900019,
    "numero": 1,
    "name": "DAVY HENRIQUE DE SA SOUZA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 33,
      "pseudopalavras": 19,
      "texto": 27
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900020,
    "numero": 2,
    "name": "ENZO PESSOA DE SOUZA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Soletrou",
      "palavras": 0,
      "pseudopalavras": 0,
      "texto": 0
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900021,
    "numero": 3,
    "name": "GABRIEL ALVES PEREIRA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 38,
      "pseudopalavras": 14,
      "texto": 26
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900022,
    "numero": 4,
    "name": "GABRIELA VITORIA DOS SANTOS CARLOS",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 19,
      "pseudopalavras": 9,
      "texto": 12
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900023,
    "numero": 5,
    "name": "HENRY LEVY DE SOUZA ESCARPINETE",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 37,
      "pseudopalavras": 28,
      "texto": 45
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900024,
    "numero": 6,
    "name": "JHONNY REZENDE CAMARGO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 25,
      "pseudopalavras": 99,
      "texto": 25
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900025,
    "numero": 7,
    "name": "JOAO LUCAS SARAIVA DOS SANTOS COSTA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 60,
      "pseudopalavras": 39,
      "texto": 78
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900026,
    "numero": 8,
    "name": "JULIANA DOS SANTOS BENTO NUNES DO PRADO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 60,
      "pseudopalavras": 99,
      "texto": 108
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900027,
    "numero": 9,
    "name": "ESTUDANTE Nº 9 (NOME NÃO CONSTA NO RELATÓRIO)",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "NÃO AVALIADO",
    "s2": "",
    "saida": ""
  },
  {
    "id": 900028,
    "numero": 10,
    "name": "LARA MARQUES REZENDE",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 40,
      "pseudopalavras": 25,
      "texto": 31
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900029,
    "numero": 11,
    "name": "MANUELLA PEREIRA SILVA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 32,
      "pseudopalavras": 25,
      "texto": 27
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900030,
    "numero": 12,
    "name": "NICOLAS GABRIEL TOLEDO SANTANA",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 50,
      "pseudopalavras": 28,
      "texto": 61
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900031,
    "numero": 13,
    "name": "PEDRO MIGUEL GUIMARAES PIRES",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Soletrou",
      "palavras": 0,
      "pseudopalavras": 0,
      "texto": 0
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900032,
    "numero": 14,
    "name": "RODRIGO AUGUSTO LOPES DE MELO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 55,
      "pseudopalavras": 33,
      "texto": 61
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900033,
    "numero": 15,
    "name": "SARA DE NAZARE RODRIGUES",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Leu",
      "palavras": 32,
      "pseudopalavras": 24,
      "texto": 42
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900034,
    "numero": 16,
    "name": "YASMIN IVANOV DOS SANTOS",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 20,
      "pseudopalavras": 13,
      "texto": 13
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900035,
    "numero": 17,
    "name": "ISABELLA FRANCO DE CASTRO",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 23,
      "pseudopalavras": 19,
      "texto": 20
    },
    "s2": "",
    "saida": ""
  },
  {
    "id": 900036,
    "numero": 18,
    "name": "ESTUDANTE Nº 18 (NOME NÃO CONSTA NO RELATÓRIO)",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "NÃO AVALIADO",
    "s2": "",
    "saida": ""
  },
  {
    "id": 900037,
    "numero": 19,
    "name": "MIRELLA GOMES NARDI ROMAN",
    "escola": "E.M. ABDIAS JUNIOR SANTIAGO E SILVA",
    "turma": "2º ANO C",
    "entrada": "NÃO AVALIADO",
    "s1": "AVALIADO",
    "s1Details": {
      "modo": "Silabou",
      "palavras": 23,
      "pseudopalavras": 13,
      "texto": 28
    },
    "s2": "",
    "saida": ""
  }
];
