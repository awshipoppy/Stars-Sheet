// =========================================
// CRIACAO-PODERES-DATA.JS — tabelas do Guia de Criação de Poderes
// =========================================
//
// Toda a matemática da calculadora vem exclusivamente destas tabelas,
// tiradas do "Novo Guia de Criação de Poderes". Nada de número mágico
// solto no código de criacao-poderes.js — se um valor do guia mudar,
// muda aqui.
//
// Convenção usada em todas as tabelas: array de 8 posições, uma por
// nível (índice 0 = ☆, índice 1 = ★1 ... índice 7 = ★7). `null` = "-"
// no guia, ou seja, opção indisponível naquele nível.
//
// Convenção de sinal: um valor positivo é um CUSTO (gasta pontos); um
// valor negativo é um GANHO (devolve pontos, geralmente por ser uma
// limitação). É a mesma convenção usada no próprio guia.

const NIVEL_LABELS = ["☆", "★1", "★2", "★3", "★4", "★5", "★6", "★7"];

// =========================================
// ALCANCE (Passo 7)
// =========================================
const TABELA_ALCANCE = {
    toque: { label: "Toque/Pessoal", valores: [0, 0, 0, -1, -3, -5, -6, -7] },
    curto: { label: "Curto", valores: [10, 5, 4, 2, -1, -2, -3, -5] },
    medio: { label: "Médio", valores: [15, 9, 8, 6, 1, 0, -1, -3] },
    longo: { label: "Longo", valores: [null, null, 12, 9, 6, 4, 2, 0] },
    extremo: { label: "Extremo", valores: [null, null, null, null, 9, 3, 1, 0] },
    ilimitado: { label: "Ilimitado", valores: [null, 30, 28, 24, 18, 12, 10, 8] }
};

// =========================================
// DURAÇÃO (Passo 8)
// =========================================
const TABELA_DURACAO = {
    cena: { label: "Cena", valores: [20, 10, 9, 8, 6, 4, 3, 2] },
    instantanea: { label: "Instantânea", valores: [3, 0, 0, -1, -2, -4, -5, -6] },
    permanente: { label: "Permanente", valores: [null, 15, 14, 13, 11, 9, 8, 7] },
    sustentada: { label: "Sustentada", valores: [-4, -3, -2, -2, -2, -1, -1, -1] }
};

// =========================================
// EXECUÇÃO (Passo 5) — custo fixo, não varia por nível
// =========================================
const TABELA_EXECUCAO = {
    livre: { label: "Livre", custo: 12, nota: "Apenas um poder de ação livre pode ser realizado por rodada." },
    reacao: { label: "Reação", custo: -2, nota: "Não pode escolher duração — obrigatoriamente instantâneo." },
    reacaoLivre: { label: "Reação Livre", custo: 3, nota: "Funciona como Reação." },
    movimento: { label: "Movimento", custo: 8 },
    padrao: { label: "Padrão", custo: 0 },
    completa: { label: "Completa", custo: -5 },
    duasRodadas: { label: "Duas Rodadas", custo: -10, nota: "Enquanto conjura, só pode usar reações e ações livres. Efeito ocorre ao final da 2ª rodada." },
    tresRodadas: { label: "Três Rodadas", custo: -15, nota: "Enquanto conjura, só pode usar reações e ações livres. Efeito ocorre ao final da 3ª rodada." }
};

// =========================================
// RESISTÊNCIA (Passo 6)
// =========================================
const RESISTENCIA_PERICIAS_LIVRES = ["fortitude", "reflexos", "vontade"];

const TABELA_RESISTENCIA_TIPO = {
    anula: { label: "Anula", custo: 0, nota: "Ao passar, o efeito é completamente anulado. Se o poder for renovado, o efeito é anulado só naquela rodada; se exigir múltiplos testes, desaparece quando o alvo passar duas vezes seguidas." },
    parcial: { label: "Parcial", custo: 3, nota: "Ao passar, o efeito é parcialmente anulado. O poder recebe pontos iguais a 1/3 dos pontos gastos em Efeitos, usados só para os efeitos de quando o alvo passa no teste." },
    metade: { label: "Reduz à Metade", custo: 3, exigeApenasDano: true, nota: "Exclusivo de poderes com apenas efeitos de dano." },
    semResistencia: { label: "Sem Resistência", custo: 15, nota: "Só para poderes com efeitos negativos. Não pode ser usado com condições Nocivas ou Fatais." },
    testeAtaque: { label: "Teste de Ataque", custo: -5, custoComArma: -1, nota: "Ataque contra um único alvo. Não pode ser usado com alcance Ilimitado. Não é possível adicionar efeitos positivos ao alvo do ataque." }
};

// =========================================
// EFEITOS — BÔNUS
// =========================================
const TABELA_BONUS = [
    { key: "vantagemPericia", label: "Vantagem em uma perícia", valores: [14, 11, 10, 9, 7, 5, 4, 3] },
    { key: "vantagemUsoPericia", label: "Vantagem em um uso de perícia", valores: [9, 8, 7, 6, 4, 3, 2, 1] },
    { key: "vantagemPericiasAtributo", label: "Vantagem em perícias de um atributo", valores: [null, 15, 13, 12, 9, 6, 5, 4] },
    { key: "vantagemTodasPericias", label: "Vantagem em todas as perícias", valores: [null, 21, 19, 18, 15, 12, 10, 9] },
    { key: "bonus1Pericia", label: "+1 em testes de uma perícia", valores: [13, 11, 10, 9, 7, 5, 4, 3] },
    { key: "bonus1UsoPericia", label: "+1 em um uso de perícia", valores: [10, 8, 7, 6, 4, 3, 2, 1] },
    { key: "bonus1PericiasAtributo", label: "+1 em testes de perícias de um atributo", valores: [18, 15, 13, 12, 9, 6, 5, 4] },
    { key: "bonus3Pericia", label: "+3 em testes de uma perícia", valores: [25, 21, 19, 18, 15, 12, 10, 6] },
    { key: "bonus3UsoPericia", label: "+3 em um uso de perícia", valores: [20, 16, 14, 13, 10, 7, 5, 2] },
    { key: "bonus3PericiasAtributo", label: "+3 em testes de perícias de um atributo", valores: [null, null, null, 21, 18, 15, 13, 8] },
    { key: "bonus3TodasPericias", label: "+3 em testes de todas as perícias", valores: [null, null, null, 30, 26, 22, 20, 17] },
    { key: "rd2Tipo", label: "RD 2 a um tipo de dano", valores: [14, 11, 10, 9, 7, 5, 4, 3] },
    { key: "rd2Grupo", label: "RD 2 a grupos de tipos de dano", valores: [18, 15, 13, 12, 9, 6, 5, 4] },
    { key: "rd2Todos", label: "RD 2 a todos os danos", valores: [25, 21, 19, 17, 13, 9, 7, 5] },
    { key: "rd5Tipo", label: "RD 5 a um tipo de dano", valores: [25, 21, 19, 17, 13, 9, 7, 5] },
    { key: "rd5Grupo", label: "RD 5 a grupos de tipos de dano", valores: [null, null, null, null, 19, 13, 10, 7] },
    { key: "rd5Todos", label: "RD 5 a todos os danos", valores: [null, null, null, null, 25, 17, 13, 9] },
    { key: "metadeDanoTipo", label: "Sofrer metade de dano de um tipo", valores: [null, null, null, null, 21, 13, 9, 5] },
    { key: "imunidadeTipo", label: "Imunidade a um tipo de dano", valores: [null, null, null, null, 25, 17, 13, 9], nota: "Não se aplica a dano Mental nem Primordial." },
    { key: "deslocamento3m", label: "+3m de deslocamento", valores: [14, 12, 11, 10, 8, 6, 5, 4] },
    { key: "dano1d4", label: "+2 (1d4) em rolagens de dano", valores: [12, 11, 10, 9, 7, 5, 4, 3] },
    { key: "dano1d10", label: "+5 (1d10) em rolagens de dano", valores: [23, 21, 19, 17, 13, 9, 7, 5] },
    { key: "limitePp1", label: "+1 de limite de PP", valores: [13, 11, 10, 9, 7, 5, 4, 3] },
    { key: "defesa1", label: "+1 em Defesa", valores: [14, 12, 11, 10, 8, 6, 5, 4] },
    { key: "defesa3", label: "+3 em Defesa", valores: [null, null, 22, 20, 16, 12, 10, 8] },
    { key: "curaAcelerada2", label: "Cura Acelerada 2", valores: [null, null, 11, 9, 7, 5, 4, 3] },
    { key: "curaAcelerada5", label: "Cura Acelerada 5", valores: [null, null, null, 20, 15, 11, 9, 7] },
    { key: "dado1dDano", label: "+1d nas rolagens de dano", valores: [null, 30, 27, 24, 21, 18, 15, 12] }
];
const BONUS_NOTA_GERAL = "Imunidade não se aplica a dano Mental ou Primordial. Uma mesma característica pode ser escolhida várias vezes para acumular; combinações diferentes não acumulam diretamente. Bônus de perícia aplicado a Esquiva/Bloqueio tem custo dobrado.";

// =========================================
// EFEITOS — PENALIDADES
// =========================================
const TABELA_PENALIDADES = [
    { key: "envelhece", label: "O alvo envelhece um ano permanentemente", valores: [null, 6, 6, 6, 6, 6, 6, 6] },
    { key: "incapazPoderes", label: "O usuário se torna incapaz de utilizar poderes", valores: [null, 15, 15, 15, 15, 15, 15, 15] },
    { key: "desvantagemPericia", label: "Desvantagem em uma perícia (exceto Luta e Pontaria)", valores: [12, 10, 9, 8, 6, 4, 3, 2] },
    { key: "desvantagemUsoPericia", label: "Desvantagem em um uso de perícia entre teste de resistência ou ataque", valores: [12, 10, 9, 8, 6, 4, 3, 2] },
    { key: "desvantagemPericiasAtributo", label: "Desvantagem em perícias de um atributo", valores: [20, 16, 14, 13, 10, 7, 5, 4] },
    { key: "desvantagemTodasPericias", label: "Desvantagem em todas as perícias", valores: [25, 21, 19, 18, 15, 12, 10, 9] },
    { key: "penal1Pericia", label: "-1 em testes de uma perícia (exceto Luta e Pontaria)", valores: [12, 10, 9, 8, 6, 4, 3, 2] },
    { key: "penal1Resistencia", label: "-1 em testes de resistência, testes de ataque, Esquiva ou Bloqueio", valores: [12, 10, 9, 8, 6, 4, 3, 2] },
    { key: "penal1PericiasAtributo", label: "-1 em testes de perícia de um atributo", valores: [20, 16, 14, 13, 10, 7, 5, 4] },
    { key: "penal1TodasPericias", label: "-1 em testes de todas as perícias", valores: [25, 22, 20, 18, 15, 12, 10, 8] },
    { key: "penal3Pericia", label: "-3 em testes de uma perícia (exceto Luta e Pontaria)", valores: [25, 22, 20, 18, 15, 10, 7, 4] },
    { key: "penal3Resistencia", label: "-3 em testes de resistência, testes de ataque, Esquiva ou Bloqueio", valores: [25, 22, 20, 18, 15, 10, 7, 4] },
    { key: "penal3PericiasAtributo", label: "-3 em testes de perícia de um atributo", valores: [null, null, 25, 21, 15, 12, 10, 8] },
    { key: "penalDeslocamento3m", label: "-3m de deslocamento", valores: [15, 12, 11, 10, 8, 6, 5, 4] }
];
const PENALIDADES_NOTA_GERAL = "Penalidades em perícias que não sejam Vontade, Fortitude, Reflexos ou Percepção contam só 1/3 dos pontos — isso também vale para perícias de um atributo quando o atributo é Inteligência.";

// =========================================
// EFEITOS — CURA
// =========================================
const TABELA_CURA = { label: "Cura (valor médio)", valores: [null, 10, 20, 30, 35, 40, 45, 50] };

// =========================================
// EFEITOS — DANO
// =========================================
const TABELA_DANO = { label: "Dano médio", valores: [5, 10, 18, 25, 30, 40, 50, 60] };
const TIPOS_DANO_SEM_CUSTO = ["balistico", "corte", "impacto", "perfuracao"];

// =========================================
// EFEITOS — CONDIÇÕES (aplicar condição no alvo)
// =========================================
const TABELA_CONDICOES = {
    simples: { label: "Simples", valores: [null, 9, 8, 7, 5, 3, 2, 1] },
    nocivas: { label: "Nocivas", valores: [null, 15, 13, 12, 9, 6, 5, 3] },
    fatais: { label: "Fatais", valores: [null, 21, 19, 18, 15, 12, 10, 9] }
};

// =========================================
// EFEITOS — RECUPERAÇÃO DE CONDIÇÃO
// =========================================
const TABELA_RECUPERAR_CONDICAO = {
    simples: { label: "Simples", valores: [null, 7, 6, 5, 4, 3, 2, 1] },
    nocivas: { label: "Nocivas", valores: [null, null, 12, 10, 8, 6, 5, 4] },
    fatais: { label: "Fatais", valores: [null, null, null, 15, 12, 9, 7, 6] }
};

const CONDICOES_LISTAS = {
    simples: ["Abalado", "Asfixiado", "Caído", "Em Chamas", "Enredado", "Fraco", "Frustrado", "Lento", "Ofuscado", "Sangrando", "Surdo", "Vulnerável"],
    nocivas: ["Agarrado", "Alquebrado", "Apavorado", "Cego", "Debilitado", "Desprevenido", "Doente", "Enjoado", "Envenenado", "Esmorecido", "Fatigado", "Imóvel", "Surpreendido"],
    fatais: ["Atordoado", "Confuso", "Exausto", "Fascinado", "Indefeso", "Paralisado", "Pasmo", "Petrificado"]
};

// =========================================
// ALVO / ÁREA (Passo 3)
// =========================================
const ALVO_ESCOLHIDOS_CUSTOS = { curto: 3, medio: 6, longo: 10, extremo: 15 };
const AREA_CUSTO_POR_UNIDADE = {
    cuboEsfera: { percentualPorUnidade: 20, metrosPorUnidade: 3 },
    cone: { percentualPorUnidade: 20, metrosPorUnidade: 4.5 },
    linha: { dobraAlcance: true, custoPorEspessura: 2, metrosPorEspessura: 3 }
};

function getValorTabela(tabela, nivelIndex) {
    if (!tabela) return null;
    const arr = Array.isArray(tabela) ? tabela : tabela.valores;
    if (!arr) return null;
    return arr[nivelIndex] ?? null;
}

function arredondarParaCima(valor) {
    return Math.ceil(valor);
}
