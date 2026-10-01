// =========================================
// HABILIDADES-PODERES-DATA.JS — banco de dados
// =========================================
//
// Banco centralizado de Habilidades e Poderes do Stars RPG. Quando o
// jogador escolhe um item aqui pelo seletor da ficha, os dados (nome,
// descrição, elemento, estrelas, execução, alcance, alvo, duração,
// resistência) são copiados pra um card comum e editável na ficha —
// depois disso não há mais vínculo com o banco; a ficha nunca
// referencia este arquivo em tempo real.
//
// *** IMPORTANTE ***
// Os itens abaixo marcados com "isExample: true" são placeholders de
// teste para validar a estrutura — NÃO são conteúdo oficial do Stars
// RPG. Substitua/complete pelo texto real das regras quando disponível.
//
// Para cadastrar um item de verdade, copie o formato de um exemplo,
// preencha com o texto oficial e REMOVA "isExample: true".
//
// Campos extras de PODERES (todos opcionais — se não definir, o campo
// fica em branco pro jogador preencher depois na ficha): estrelas
// (número de 1 a 7, o grau do poder — também vira filtro na busca),
// execucao, alcance, alvo, duracao, resistencia.

// Categorias de Habilidade. Adicionar uma nova categoria no futuro
// (uma subclasse nova, um suplemento etc.) é só acrescentar uma entrada
// aqui — o filtro e a listagem já se adaptam sozinhos.
const HABILIDADE_CATEGORIAS = {
    duelista: "Duelista",
    especialista: "Especialista",
    individualista: "Individualista",
    geral: "Geral"
};

// Tipos de efeito suportados pelo banco. Poder ser estendido depois
// (rituais, condições, itens...) sem quebrar o que já existe.
const EFEITO_TIPOS = {
    habilidade: "Habilidade",
    poder: "Poder Elemental"
};

const HABILIDADES_DB = [
    {
        id: "geral_foco_total",
        nome: "Foco Total (exemplo)",
        tipo: "habilidade",
        categoria: "geral",
        descricao: "Placeholder de teste — a criatura ou personagem concentra toda sua atenção em uma única ação, ganhando vantagem no próximo teste realizado.",
        requisitos: "—",
        custo: "1 PP",
        isExample: true
    },
    {
        id: "duelista_ataque_preciso",
        nome: "Ataque Preciso (exemplo)",
        tipo: "habilidade",
        categoria: "duelista",
        descricao: "Placeholder de teste — ao realizar um ataque corpo a corpo, o Duelista pode gastar PP para adicionar seu treinamento em Luta como bônus adicional de dano.",
        requisitos: "Duelista, NEX 5%+",
        custo: "2 PP",
        isExample: true
    },
    {
        id: "especialista_conhecimento_amplo",
        nome: "Conhecimento Amplo (exemplo)",
        tipo: "habilidade",
        categoria: "especialista",
        descricao: "Placeholder de teste — o Especialista pode realizar testes de perícias em que não é treinado sem sofrer a penalidade usual de destreinado.",
        requisitos: "Especialista, NEX 5%+",
        custo: "—",
        isExample: true
    },
    {
        id: "individualista_furia_paranormal",
        nome: "Fúria Paranormal (exemplo)",
        tipo: "habilidade",
        categoria: "individualista",
        descricao: "Placeholder de teste — uma vez por cena, o Individualista pode entrar em fúria, ganhando bônus em testes de Força e Fortitude por algumas rodadas.",
        requisitos: "Individualista, NEX 10%+",
        custo: "3 PP",
        isExample: true
    }
];

const PODERES_DB = [
    {
        id: "transformacao_pele_de_ferro",
        nome: "Pele de Ferro (exemplo)",
        tipo: "poder",
        elemento: "transformacao",
        estrelas: 1,
        descricao: "Placeholder de teste — o corpo do usuário endurece momentaneamente, concedendo bônus de Defesa até o início do próximo turno.",
        execucao: "Reação",
        alcance: "Pessoal",
        alvo: "O próprio usuário",
        duracao: "1 rodada",
        resistencia: "—",
        requisitos: "NEX 5%+",
        custo: "2 PP",
        isExample: true
    },
    {
        id: "mente_sussurro_convincente",
        nome: "Sussurro Convincente (exemplo)",
        tipo: "poder",
        elemento: "mente",
        estrelas: 3,
        descricao: "Placeholder de teste — o usuário planta uma sugestão simples na mente de um alvo próximo, que deve resistir com Vontade ou obedecer.",
        execucao: "Ação padrão",
        alcance: "9 metros",
        alvo: "Uma criatura",
        duracao: "Instantânea",
        resistencia: "Vontade",
        requisitos: "NEX 10%+",
        custo: "3 PP",
        isExample: true
    },
    {
        id: "espaco_passo_curto",
        nome: "Passo Curto (exemplo)",
        tipo: "poder",
        elemento: "espaco",
        estrelas: 2,
        descricao: "Placeholder de teste — o usuário se teleporta instantaneamente para um ponto visível a curta distância.",
        execucao: "Ação padrão",
        alcance: "9 metros",
        alvo: "O próprio usuário",
        duracao: "Instantânea",
        resistencia: "—",
        requisitos: "NEX 5%+",
        custo: "2 PP",
        isExample: true
    },
    {
        id: "realidade_fenda_menor",
        nome: "Fenda Menor (exemplo)",
        tipo: "poder",
        elemento: "realidade",
        estrelas: 4,
        descricao: "Placeholder de teste — abre uma pequena fenda instável que causa dano a quem estiver por perto quando se fecha.",
        execucao: "Ação completa",
        alcance: "18 metros",
        alvo: "Área de 3 metros de raio",
        duracao: "Instantânea",
        resistencia: "Reflexos (metade do dano)",
        requisitos: "NEX 15%+",
        custo: "4 PP",
        isExample: true
    }
];

// Junta os dois bancos numa lista só, útil pra busca/filtro genéricos.
function getTodosEfeitos() {
    return [...HABILIDADES_DB, ...PODERES_DB];
}

function getEfeitoPorId(id) {
    return getTodosEfeitos().find(e => e.id === id) || null;
}
