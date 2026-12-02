// =========================================
// AMEACAS-DATA.JS — banco de dados do bestiário
// =========================================
//
// Para adicionar uma nova ameaça, basta acrescentar um novo objeto ao
// array AMEACAS abaixo, seguindo o mesmo formato. Nada mais precisa
// ser tocado — a listagem, a busca, os filtros e a ficha individual
// leem tudo daqui.
//
// TODOS OS CAMPOS ABAIXO DE "pv"/"defesa" SÃO OPCIONAIS. Se um campo
// não existir no objeto da ameaça, o bloco correspondente na ficha
// simplesmente não aparece (sem caixa vazia, sem erro). Isso vale para:
// imunidades, resistencias, vulnerabilidades, deslocamento,
// testesResistencia (e cada uma de suas chaves individualmente),
// sentidos (e "outros" dentro dele), pericias, presencaCaotica,
// elementosComplementares e tamanho.
//
// Os atributos usam as mesmas 7 chaves da ficha de personagem (forca,
// destreza, constituicao, poder, inteligencia, sabedoria, carisma),
// e "elemento"/"elementosComplementares" usam as mesmas chaves de
// elementos.js (alma, espaco, mente, poder, realidade, tempo,
// transformacao, primordial).
//
// "acoes": cada uma pode ser um ataque (com "bonus" e/ou "dano", o que
// habilita os botões de rolagem) ou uma ação sem teste (só "descricao",
// sem "bonus"/"dano" — aparece sem botões de rolar).
//
// "pericias": lista de {nome, bonus} — aparecem como pastilhas
// clicáveis ("Atletismo +10") que rolam 1d10 + bonus.
//
// CAMPOS DA FICHA COMPLETA (todos opcionais — ausente, null ou "" = não aparece):
//   descricao       → descrição CURTA, usada no card da listagem
//   descricaoLonga  → descrição longa, só na ficha completa (aparência, origem,
//                     comportamento, dicas ao mestre...). Quebras de linha são mantidas.
//                     Se existir, substitui a descrição curta dentro da ficha.
//   imagem          → caminho de um arquivo dentro do projeto, no mesmo padrão dos
//                     ícones de elemento. Ex: "assets/ameacas/assassino.png"
//   verdadeAbsoluta → texto da seção "Verdade Absoluta", logo abaixo da descrição
//
// NOVOS CAMPOS EM "acoes" (todos opcionais; ações antigas continuam funcionando):
//   alcance     → "Curto" | "Médio" | "Longo" | "Extremo". null/"" = Corpo a Corpo
//                 (só é exibido em ataques que já usam algum dos 4 campos novos)
//   tipoDano    → texto livre, exibido como está. Ex: "Perfurante", "Realidade"
//   critico     → margem/regra de crítico, só informativa. Ex: "9/1d"
//   danoCritico → notação de dado rolada pelo botão "Jogar dano crítico". Ex: "8d6+50"
//
// Exemplo de ação no formato novo:
//   { nome: "PADRÃO - Chifres", bonus: 19, dano: "4d6+25", alcance: null,
//     tipoDano: "Perfurante", critico: "9/1d", danoCritico: "8d6+50", descricao: "..." }
//
// A cor da ficha vem SEMPRE do campo "elemento" (tabela de elementos.js),
// nunca do tema escolhido pelo jogador.

const CATEGORIA_LABELS = {
    lacaio: "Lacaio",
    comum: "Comum",
    desafio: "Desafio",
    calamidade: "Calamidade"
};

const CATEGORIA_COLORS = {
    lacaio: "#7a8a7a",
    comum: "#3d7dc9",
    desafio: "#d97a3d",
    calamidade: "#c0392b"
};

// Faixas de VD usadas pelo filtro "VD baixo/médio/alto/muito alto".
const VD_TIERS = [
    { key: "baixo", label: "VD baixo (até 100)", max: 100 },
    { key: "medio", label: "VD médio (120–200)", max: 200 },
    { key: "alto", label: "VD alto (220–320)", max: 320 },
    { key: "muito-alto", label: "VD muito alto (340+)", max: Infinity }
];

function getVdTier(vd) {
    return VD_TIERS.find(tier => vd <= tier.max) || VD_TIERS[VD_TIERS.length - 1];
}

const AMEACAS = [
    //Anárquico
    {
        id: "anarquico",
        nome: "Anárquico",
        vd: 100,
        categoria: "comum",
        elemento: "poder",
        presencaCaotica: {dt: 10, 
            danoMental: "4d6", 
            nexIgnorar: 40},
        tipo: "Anomalia", tamanho: "Médio",
        descricao: "Quando uma pessoa morre em situações extremamente inoportunas e azaradas em um ambiente com a Aurora danificada, o seu corpo é rapidamente consumido pelo Poder, tendo todo o oxigênio e líquido dentro de seu cadáver substituído pela surrealidade da entidade.",
        descricaoLonga: "A sua pele toma um aspecto semitransparente e as veias e órgãos internos tomam um aspecto colorido, brilhoso e destacado ao redor de todo o corpo, os olhos se tornam arregalas e emite uma luz plasmática que varia em um espectro de cores extenso. A sua boca se distorce em um formato rasgado como um sorriso, e sua saliva toma um aspecto acido-o e brilhante, como se a anomalia vazasse plasma de energia de dentro de si."+
        "Anárquicos são rápidos e imprevisíveis, com movimentos erráticos que os tornam muito difíceis de serem atingidos. Seu corpo todo treme enquanto emite gritos e grunhidos distorcidos, como se algum filtro sintético estivesse deformando seus sons.",
        imagem: "assets/ameacas/anarquico.png",
        verdadeAbsoluta: "O Anárquico pode vir a se tornar um grande problema para civis e agentes despreparados, já que sua aleatoriedade e movimentos rápidos sempre permitem que ganhe vantagem no meio do campo, mas existe algo que o assusta, que o deixa verdadeiro surpreso ao ponto de acalmar a sua energia latente, o motivo de sua morte."+
        "Quando a Verdade Absoluta do anárquico for descoberta, ele perde sua RD e Comportamento Errático.",
        pv: 20, defesa: 9,
        deslocamento: "12m - 8q, 9m - 6q Voo",
        resistencias: "Dano 10",
        vulnerabilidades: "Poder",
        testesResistencia: { fortitude: 3, reflexos: 6, 
            vontade: -3 },
        sentidos: { iniciativa: 3, percepcao: 0},
        atributos: {forca: 3,
            destreza: 3,
            constituicao: 0,
            poder: 3,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Pancada X2",
                bonus: 7, dano: "2d12", danoCritico: "4d12",
                tipoDano: "Poder", critico: "10", alcance: null,
            }
        ],
        habilidades: [
            {
                nome:"COMPORTAMENTO ERRÁTICO",
                descricao: "No começo do seu torno, o anárquico é tomado pelo fluxo de Poder em seu corpo e age de modo aleatório. Role 1d6 para determinar o que ele faz. Se não puder realizar a ação, fica parado se contorcendo, mas recebe RD 10 até o início do seu próximo turno."+
                "	1 e 2 – O anárquico pula sobre o personagem mais próximo, fazendo a ação investida (ou a ação atacar, se estiver muito próximo do personagem). Se não conseguir atacar alguém, corre na direção."+
                "	3 e 4 – O anárquico projeta uma luz prismática de dentro de si na direção de um ser em alcance médio. O alvo sofre 3d8 pontos de dano de Poder e fica atordoado por uma rodada (Fortitude DT 10 reduz o dano à metade e evita a condição)."+
                "	5 – Uma explosão de Poder emana do anárquico. Cada ser em alcance curto sofre 3d6 pontos de dano de Poder (Reflexos DT 10 reduz à metade). Seres adjacentes ao anárquico sofrem +1d6 pontos de dano."+
                "	6 – Uma risada descontrolada toma o anárquico enquanto ele faz a ação atacar contra o personagem mais próximo. Até o final de seu próximo turno, o anárquico fica desprevenido, mas seus ataques ficam completamente imprevisíveis e o defensor não pode se esquivar deles."
            }
        ]
    },
    //Anárquico Descontrolado
    {
        id: "anarquicodescontrolado",
        nome: "Anárquico Descontrolado",
        vd: 140,
        categoria: "desafio",
        elemento: "poder",
        presencaCaotica: {dt: 12, 
            danoMental: "4d10", 
            nexIgnorar: 50},
        tipo: "Anomalia", tamanho: "Médio",
        descricao: "Quando o corpo de alguém com alto nível de Exposição é tomado pelo Poder para se tornar um anárquico após um desastre extremamente inoportuno, a intensidade das possibilidades se potencializa em uma forma ainda mais absurda por conta da Exposição que já estava presente. Algo improvável vai se tornando impossível, um nascimento estranho: um anárquico descontrolado.",
        descricaoLonga: "Tomando uma forma translúcida completamente alucinada, essa anomalia se manifesta de maneira hiperativa e caótica, com seu corpo todo vibrando e flutuando em momentos de euforia. Todo seu corpo parece totalmente coberto por uma energia que transborda de seus ossos e muda de cor constantemente, remetendo todos os elementos do Inexistente. "+
        "Encontros com um anárquico descontrolado já causaram inúmeras causalidades graças à sua natureza imprevisível, especialmente considerando a sua capacidade de estourar seu próprio corpo em uma explosão de Poder quando não encontra mais nenhuma outra possibilidade para causar o caos.",
        imagem: "assets/ameacas/anarquicodesc.png",
        verdadeAbsoluta: "A aparição de um anárquico descontrolado remete o azar vindo a uma pessoa que já estava em situações horríveis, porém é possível tentar revelar antigas verdades sobre a pessoa escondida até mesmo do Inexistente. Ao ter sua Verdade Absoluta descoberta, o anárquico perde sua resistência a dano e o dano de autodestruição vira 5d12 ao invés de 10d12.",
        pv: 250, defesa: 15,
        deslocamento: "12m - 8q",
        resistencias: "Dano 20",
        vulnerabilidades: "Poder",
        testesResistencia: { fortitude: 7, reflexos: 7, 
            vontade: 2 },
        sentidos: { iniciativa: 8, percepcao: 4},
        atributos: {forca: 2,
            destreza: 4,
            constituicao: 2,
            poder: 4,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Disparo de Luz X2",
                bonus: 15, dano: "4d6", danoCritico: "6d6",
                tipoDano: "Poder", critico: "2d", alcance: "Curto"
            },
            {
                nome: "PADRÃO - Pancada Energética",
                bonus: 15, dano: "4d12", danoCritico: "8d12",
                tipoDano: "Poder", critico: "4d", alcance: null
            },
            {
                nome: "LIVRE - Aceleração",
                dano: "4d12",
                descricao: "Sempre que um personagem sofre dano da pancada energética, entra em estado de aceleração e pode sofrer dano colateral. Em seu próximo turno, se realizar uma ação de movimento e uma ação padrão, ou uma ação completa, o personagem acelerado sofre 4d12 pontos de dano de Poder."
            },
            {
                nome: "MOVIMENTO - Autodestruição",
                dano: "10d12",
                tipoDano: "Poder", alcance: "Médio",
                descricao: "O anárquico concentra energia no seu corpo e se auto destrói, causando 10d12 pontos de dano de Poder em todos os personagens em alcance Médio (Reflexos DT 14 reduz à metade). Personagens adjacentes ao anárquico descontrolado sofrem duas desvantagens neste teste de resistência. O anárquico descontrolado morre após usar essa habilidade."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o anárquico descontrolado pode atacar com disparo de luz ou pancada energética como uma ação injusta."
            },
        ],
        habilidades: [
            {
                nome:"CURA INSANA",
                descricao: "O Poder estar sempre regenerando o anárquico descontrolado. No inicio de seu turno, ele recupera 1d12 PV. Se tiver sofrido dano de Poder na rodada, esta habilidade desativa até o início da próxima rodada."
            },
            {
                nome:"DEFININDO RESULTADOS",
                descricao: "Toda vez que faz um teste de resistência, o anárquico descontrolado joga 1d10. Caso o resultado seja 1 ou 2, ele não sofre efeitos negativos do teste. Caso o resultado seja 9 ou 10, qualquer dano ou efeitos são duplicados."
            },
            {
                nome:"FORÇA INFINITA",
                descricao: "Os danos que o anárquico descontrolado causa parecem ser infinitos. Toda vez que um dado de dano dá o valor máximo, ele causa +1d do mesmo tipo de dado (por exemplo, se em pancada energética, um dos 4d12 cair um resultado 12, joga +1d12)."
            }
        ]
    },
    //Arrependido
    {
        id: "arrependido",
        nome: "Arrependido",
        vd: 20,
        categoria: "comum",
        elemento: "tempo",
        presencaCaotica: {dt: 7, danoMental: "2d6", nexIgnorar: 15},
        tipo: "Anomalia",
        tamanho: "Médio",
        descricao: "Um ser que busca consertar seus erros na sua antiga vida, que fora arrancado pela terrível passagem de tempo e que nunca irá voltar.",
        pv: 30,
        defesa: 10,
        deslocamento: "9m - 6q Voo",
        resistencias: "Corte, Impacto, Perfurante e Tempo 20",
        vulnerabilidades: "Balístico e Realidade",
        testesResistencia: { fortitude: 5, reflexos: 1, vontade: -3 },
        sentidos: { iniciativa: 5, percepcao: 5},
        atributos: {forca: 0,
            destreza: 3,
            constituicao: -1,
            poder: 2,
            inteligencia: 4,
            sabedoria: 3,
            carisma: 3
        },
        acoes: [
            {
                nome: "PADRÃO - ",
                bonus: 5,
                dano: "",
                descricao: ""
            },
            {
                nome: "PADRÃO - Garras",
                bonus: 4,
                dano: "1d4+5",
                descricao: "Dano de Corte"
            },
            {
                nome: "LIVRE - Deslocar Cronologia",
                descricao: "– Quando acerta um golpe com garras, o alvo deve fazer um teste de Fortitude (DT 8) ou ficará Imóvel até o fim de seu próximo turno."
            },
            {
                nome: "PADRÃO - Decadência",
                dano: "2d8+2",
                descricao: "O Arruinado toca em um alvo adjacente e faz com que a doença atemporal surjam nele, fazendo-o sofrer 2d8+2 de dano de Tempo (Fortitude DT 8 reduz o dano à metade)."
            }
        ],
        habilidades: [
            {
                nome:"PRESO NO PASSADO",
                descricao: "O Arrependido é incapaz de se livrar da existência, se prendendo a ideia de que pode mudar o que já aconteceu. Se chegar a 0 Pontos de Vida, vira um ponto de energia de tempo, o Arrependido volta com seus PV maximizados após 3 rodadas se o ponto de energia não sofrer dano de Realidade ou Balístico."
            }
        ]
    },
    //Assassino
    {
        id: "assassino",
        nome: "Assassino",
        vd: 80,
        categoria: "comum",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "O assassino é um matador habilidoso e furtivo, que surge quando as ameaças do universo precisam eliminar alguém de forma discreta e eficiente.",
        pv: 90,
        defesa: 9,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Corte e Impacto 1",
        testesResistencia: { fortitude: 4, reflexos: 5, vontade: -1 },
        sentidos: { iniciativa: 5, percepcao: 1},
        pericias: [
            {nome: "Furtividade", bonus:9},
            {nome: "Enganação", bonus:7},
            {nome: "Prestidigitação", bonus:9}
        ],
        atributos: {
            forca: 2,
            destreza: 4,
            constituicao: 1,
            poder: 2,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 2
        },
        acoes: [
            {
                nome: "PADRÃO - Faca X2",
                bonus: 9,
                dano: "1d4+10",
                descricao: "Dano de Corte."
            },{
                nome: "PADRÃO - Pistola X2",
                bonus: 9,
                dano: "1d12+10",
                descricao: "Distância Curta, dano Balístico."
            },
            {
                nome: "REAÇÃO LIVRE - Ataque Furtivo",
                dano: "4d6",
                descricao: "Uma vez por cena, caso o Assassino acerte um personagem com vantagem em seu teste de ataque, ele pode adicionar +4d6 na rolagem de dano neste ataque."
            },
            ,
            {
                nome: "REAÇÃO LIVRE - Mão na Boca",
                bonus: 9,
                descricao: "Quando faz um ataque corpo a corpo furtivo contra um ser desprevenido, o assassino pode fazer um teste de agarrar (+9). Se agarrar o ser, o mesmo não vai poder falar enquanto estiver agarrado."
            },
            {   nome:"MOVIMENTO - Assassinar",
                dano: "8d6",
                descricao: "O Assassino analisa um ser em alcance Curto. Até o fim de seu próximo turno, seu primeiro Ataque Furtivo que causar dano a ele tem seus dados duplicados."
            }
        ]
    },
    //Bandido
    {
        id: "bandido",
        nome: "Bandido",
        vd: 10,
        categoria: "lacaio",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "Um criminoso de rua, beco ou membro de gangue, são mais fortes do que pessoas comuns e podem causar um certo estrago.",
        pv: 10,
        defesa: 5,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Corte e Impacto 1",
        testesResistencia: { fortitude: 0, reflexos: 3, vontade: -4 },
        sentidos: { iniciativa: 2, percepcao: 0},
        pericias: [
            {nome: "Prestidigitação", bonus:3}
        ],
        atributos: {
            forca: 1,
            destreza: 2,
            constituicao: 1,
            poder: 0,
            inteligencia: 0,
            sabedoria: 0,
            carisma: -1
        },
        acoes: [
            {
                nome: "PADRÃO - Pistola",
                bonus: 4,
                dano: "1d10",
                descricao: "Distância Curta, dano Balístico."
            },
            {
                nome: "PADRÃO - Faca",
                bonus: 4,
                dano: "1d6+2",
                descricao: "Dano de Perfuração."
            }
            ,
            {
                nome: "REAÇÃO LIVRE - Ataque Furtivo",
                dano: "1d6",
                descricao: "Uma vez por cena, caso o Bandido acerte um personagem com vantagem em seu teste de ataque, ele pode gastar 1 PP para adicionar +1d6 na rolagem de dano neste ataque."
            }
        ]
    },
    //Bêbado Local
    {
        id: "bebado",
        nome: "Bebado Local",
        vd: 5,
        categoria: "lacaio",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "Simpático, falante e sempre cheio de histórias, o bêbado local é aquele sujeito conhecido por todos da vizinhança. ",
        pv: 5,
        defesa: 4,
        deslocamento: "6m - 4q",
        resistencias: "Químico 1",
        testesResistencia: { fortitude: 2, reflexos: 0, vontade: -4 },
        sentidos: { iniciativa: 0, percepcao: 5},
        pericias: [
            {nome: "Diplomacia", bonus:3}
        ],
        atributos: {
            forca: 0,
            destreza: 0,
            constituicao: 1,
            poder: 0,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 1
        },
        acoes: [
            {
                nome: "PADRÃO - Soco",
                bonus: 0,
                dano: "1d3",
                descricao: "Dano de Impacto"
            }
        ],
        habilidades: [
            {
                nome:"CAUSOS E HISTÓRIAS",
                descricao: "O bêbado local conhece muitas histórias, passadas e presentes, de sua região. Um personagem recebe +2 em testes de Investigação para interrogar um bêbado local, desde que a DT da informação seja 10 ou menos."
            },
            {
                nome:"ESPIÃO INVOLUNTÁRIO",
                descricao: "O bêbado local pode ser empregado como um espião por um NPC interessado em informações locais. Sempre um personagem interage com um bêbado local, deve fazer um teste de Intuição ou Vontade (DT 8). Se falhar, revela inadvertidamente alguma informação relevante; cada informação revelada fornece um bônus de +2 que o mestre pode gastar ao longo da missão para aumentar a DT de um teste relacionado à investigação contra os personagens."
            },
            {
                nome:"INVISIBILIDADE SOCIAL",
                descricao: "É fácil não perceber o bêbado local. Talvez ele se esforce para passar despercebido, ou talvez ignorar sua presença seja fácil para pessoas socialmente privilegiadas. Se o bêbado não estiver fazendo nenhuma ação chamativa, outras pessoas precisam passar em um teste de Percepção (DT 8) para notar sua presença. Se falharem, o bêbado local é considerado invisível."
            }
        ]
    },
    //Cão de Guarda
    {
        id: "cao",
        nome: "Cão de Guarda",
        vd: 10,
        categoria: "lacaio",
        elemento: "nenhum",
        tipo: "Animal",
        tamanho: "Médio",
        descricao: "Cães treinados para guarda podem causar problemas para um grupo de agentes que precisa ser furtivo. Estas estatísticas podem ser usadas também para representar cães policiais. ",
        pv: 6,
        defesa: 5,
        deslocamento: "12m - 8q",
        testesResistencia: { fortitude: 0, reflexos: 3, vontade: 4 },
        sentidos: { iniciativa: 2, percepcao: 2, outros: "Faro, Visão na Penumbra"},
        atributos: {forca: 1,
            destreza: 2,
            constituicao: 1,
            poder: 0,
            inteligencia: -1,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Mordida",
                bonus: 4,
                dano: "1d6+2",
                descricao: "Dano de Corte"
            },
            {
                nome: "LIVRE - Derrubar",
                bonus: 4,
                descricao: "Se o cão de guarda acertar um ataque de mordida, pode fazer a manobra derrubar (+4)."
            }
        ]
    },
    //Capataz
    {
        id: "capataz",
        nome: "Capataz",
        vd: 20,
        categoria: "lacaio",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "São os bandidos mais treinados e capazes de atos violentos ainda piores, sendo geralmente líderes de pequenas gangues.",
        pv: 20,
        defesa: 9,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Corte e Impacto 2",
        testesResistencia: { fortitude: 4, reflexos: 5, vontade: -1 },
        sentidos: { iniciativa: 5, percepcao: 1},
        pericias: [
            {nome: "Furtividade", bonus:5},
            {nome: "Intimidação", bonus:2},
            {nome: "Prestidigitação", bonus:5}
        ],
        atributos: {
            forca: 2,
            destreza: 2,
            constituicao: 1,
            poder: 0,
            inteligencia: -1,
            sabedoria: -1,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Revólver",
                bonus: 5,
                dano: "1d12+2",
                descricao: "Distância Curta, dano Balístico."
            },
            {
                nome: "PADRÃO - Soco Inglês X2",
                bonus: 4,
                dano: "1d6+5",
                descricao: "Dano de Impacto."
            },
            {
                nome: "PADRÃO - Fuzil de Assalto",
                bonus: 5,
                dano: "2d8+2",
                descricao: "Distância Média, dano Balístico."
            },
            {
                nome: "REAÇÃO LIVRE - Ataque Furtivo",
                dano: "2d6",
                descricao: "Uma vez por cena, caso o Bandido acerte um personagem com vantagem em seu teste de ataque, ele pode adicionar +2d6 na rolagem de dano neste ataque."
            }
        ]
    },
    //Carniçal Preto da Morte
    {
        id: "carnical",
        nome: "Carniçal Preto da Morte",
        vd: 200,
        categoria: "calamidade",
        elemento: "mente",
        elementosComplementares: ["tempo", "espaco"],
        presencaCaotica: {dt: 12, 
            danoMental: "7d6", 
            nexIgnorar: 65},
        tipo: "anomalia", tamanho: "Média",
        descricao: "E se alguém tentasse controlar a própria morte? Foi assim que esta anomalia existiu, uma tentativa fracassada de dar consciência a própria morte dentro do nosso Universo, o Carniçal Preto é uma anomalia totalmente formada por cinzas e lodo, entrelaçado a partir de um crânio humano apodrecido e se mantendo vivo a partir da conexão forte com a Mente.",
        descricaoLonga: "Os sigilos de Mente no símbolo usado para invocá-lo são o suficiente para que o lodo tente replicar a estrutura humana, originando uma forma resistente, magra e definida que se assemelha muito à anatomia muscular humana exposta."+
        "É impossível determinar ao certo o nível de consciência do Carniçal, parece que todas as suas manifestações herdam os piores comportamentos daquele que originava seu corpo humano, sempre mantendo uma postura elegante e comportamento inteligentes. Ele parece caminhar com um ar de superioridade e arrogância, pensando que todos em seu caminho não fizessem jus à sua presença."+
        "Relatos de encontros com um Carniçal apontam que a anomalia age com estratégia, mas o maior determinante é o símbolo hipnótico cravado em sua cabeça, que parece clamar e distorcer a percepção daqueles que o observam, desviando seus ataques a aliados que nunca teriam coragem de ferir. Porém, o tempo também parece ser um grande fator para o Carniçal, como se a casca que origina a sua forma não pudesse conter a sua manifestação com facilidade, com a anomalia demonstrando se tornar mais irracional com o passar do tempo.",
        imagem: "assets/ameacas/carnical.png",
        pv: 500, defesa: 17,
        deslocamento: "9m - 6q",
        resistencias: "Corte, Impacto e Perfuração 10, Mente e Espaço 20",
        vulnerabilidades: "Tempo",
        imunidade: "Balístico",
        testesResistencia: { fortitude: 5, reflexos: 1, 
            vontade: 10 },
        sentidos: { iniciativa: 9, percepcao: 6},
        pericias: [
            {nome: "Atletismo", bonus:15}
        ],
        atributos: {forca: 4,
            destreza: 4,
            constituicao: 3,
            poder: 5,
            inteligencia: 2,
            sabedoria: 3,
            carisma: 2
        },
        acoes: [
            {
                nome: "PADRÃO - Garras da Morte X3",
                bonus: 15, dano: "4d10+10", danoCritico: "6d10+10",
                tipoDano: "Tempo", critico: "10/2d", alcance:null
            },
            {
                nome: "LIVRE - Pancada Poderosa",
                dano: "3d6", danoCritico: "6d6",
                tipoDano: "Impacto",
                descricao: "Quando acerta um golpe com Garras da Morte, o Carniçal pode empurrar seu alvo 6m em qualquer direção. Se colidir com um objeto resistente, sofre 3d6 de dano de impacto. Se o outro objeto for um ser, ambos sofrem dano. Se o ataque acertado for um crítico, o dano é duplicado."
            },
            {
                nome: "MOVIMENTO - Comando",
                alcance: "Curto",
                descricao: "O Carniçal dá um comando para um ser em alcance curto, que deve obedecer da forma mais eficiente possível (Vontade DT 11 evita). Em termos de regra, isso gera um dos efeitos de Perturbação."
            },
            {
                nome: "PADRÃO - Hipnose",
                alcance: "Curto",
                descricao: "O Carniçal domina a mente de um ser em alcance Curto (Vontade DT 11 evita). A vítima fica sob controle telepático total do Carniçal, e fará tudo que ele mandar, exceto tirar a sua própria vida - em termos de jogo, fica sob controle total do Mestre. No final de cada turno sendo hipnotizado, deve repetir o teste de Vontade, com um bônus de +1 em cada teste já realizado. Se passar, sai do comando do Carniçal. O Carniçal pode ter até três seres hipnotizados por vez. Caso o Carniçal use essa habilidade em um alvo enlouquecendo, o ser falha automaticamente e fica permanente sob domínio do Carniçal (até que o Carniçal seja destruído). Um ser nesta condição pode até mesmo tirar a própria vida, se assim for comandado."
            },
            {
                nome: "COMPLETA - Reanimar Corpos",
                bonus: 5, dano: "2d6+5", danoCritico: "3d6+5",
                tipoDano: "Tempo", critico: "10", alcance: "Médio",
                descricao: "Uma vez por cena, o Carniçal usa o Tempo, Mente e Espaço para fazer com que todos os seres mortos em alcance médio voltem à vida para lhe ajudar. Os reanimados voltam em uma forma horrenda e perturbadora e vão continuar tentando matar os outros seres até o Carniçal ser destruído. Eles têm 50 PV, atacam com +5 e causam 2d6+3 de dano de Tempo."
            },
        ],
        habilidades: [
            {
                nome:"CONTROLE PROTETIVO",
                descricao: "A Mente possui certo interesse nas ações do Carniçal, tentando lhe proteger sempre que possível. Uma vez por rodada, quando realiza um teste de resistência, o Carniçal pode realizar um teste de Poder (DT 10 + 1 para cada teste feito anteriormente), se passar, anula quaisquer efeitos negativos por falhar no teste de resistência."
            },
            {
                nome:"CORPO FECHADO",
                descricao: "Um ser que use sua ação para mirar na cabeça do Carniçal ignora sua imunidade a dano Balístico."
            },
            {
                nome:"FÍSICO PARANORMAL",
                descricao: "O Carniçal possui um porte físico poderoso, lhe permitindo saltar o dobro do deslocamento normal."
            },
            {
                nome:"INSTINTO MORTAL",
                descricao: "O Carniçal age de maneira precisa e quase calculista, mas isso muda quando está machucado. Nessa condição, ele usa Hipnose como ação livre no começo de cada um de seus turnos e pode fazer um ataque adicional de Garras da Morte se atacar o mesmo alvo com suas duas garras."
            },
        ]
    },
    //Chefe de Polícia
    {
        id: "chefedepolicia",
        nome: "Chefe de Polícia",
        vd: 100,
        categoria: "comum",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "Um delegado ou coronel, que já passou por situações difíceis e não se intimida facilmente.",
        pv: 105,
        defesa: 14,
        deslocamento: "9m - 6q",
        testesResistencia: { fortitude: 5, reflexos: 6, vontade: 3 },
        sentidos: { iniciativa: 6, percepcao: 3},
        pericias: [
            {nome: "Intimidação", bonus:7},
            {nome: "Tática", bonus:7}
        ],
        atributos: {
            forca: 4,
            destreza: 4,
            constituicao: 2,
            poder: 0,
            inteligencia: 3,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Bastão X2",
                bonus: 9,
                dano: "2d8+8",
                descricao: "Dano de Impacto"
            },
            {
                nome: "PADRÃO - Espingarda X2",
                bonus: 7,
                dano: "4d6+10",
                descricao: "Distância Curta, dano Balístico"
            },
            {
                nome: "REAÇÃO - Teimoso",
                descricao: "Duas vezes por cena, o Chefe de Polícia pode usar uma reação para ignorar um efeito que exija teste de resistência ou reduzir um dano recém sofrido a metade"
            }
        ],
        habilidades: [
            {
                nome:"FORTIFICAÇÃO",
                descricao: "Graças ao seu equipamento, o policial de elite tem 50% de chance de ignorar o dano adicional de um acerto crítico ou ataque furtivo." 
            }
        ]
    },
    //Comandante Mercenário
    {
        id: "comandante mercenario",
        nome: "Comandante Mercenário",
        vd: 100,
        categoria: "desafio",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "Uma pessoa endurecida por anos de conflitos. Um comandante mercenário é tanto um oficial competente, capaz de liderar seus subordinados, quanto um combatente perigoso por si só.",
        pv: 200,
        defesa: 14,
        deslocamento: "12m - 8q",
        resistencias: "Físico e Ambiental 5",
        testesResistencia: { fortitude: 4, reflexos: 7, vontade: 2 },
        sentidos: { iniciativa: 6, percepcao: 2},
        pericias: [
            {nome: "Intimidação", bonus:5},
            {nome: "Tática", bonus:6}
        ],
        atributos: {
            forca: 3,
            destreza: 4,
            constituicao: 3,
            poder: 2,
            inteligencia: 2,
            sabedoria: 1,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Machete X2",
                bonus: 10,
                dano: "2d10+10",
                descricao: "Dano de Corte."
            },
            {
                nome: "PADRÃO - Metralhadora X2",
                bonus: 10,
                dano: "2d10+10",
                descricao: "Distância Média, dano Balístico."
            },
            {
                nome: "MOVIMENTO - Ordens",
                descricao: "O chefe mercenário grita ordens para seus aliados em alcance médio. Enquanto ele estiver em pé, todos eles recebem vantagem em testes de perícia e causam mais um dado de dano do mesmo tipo até o fim da cena."
            },
            {
                nome: "COMPLETA - Ataque em Movimento",
                descricao: "O chefe mercenário pode percorrer seu deslocamento e atacar em qualquer ponto durante o movimento. Ele pode fazer seus dois ataques corpo a corpo ou à distância."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o comandante mercenário pode atacar com sua machete ou metralhadora."
            }
        ],
        habilidades: [
            {
                nome: "SADISMO",
                descricao: "Se causar dano em um inimigo, o comandante mercenário recebe vantagem em testes de ataque e, se acertar um ataque, causa mais um dado de dano do mesmo."
            }
        ]
    },
    //Destruidor
    {
        id: "destruidor",
        nome: "Destruidor",
        vd: 100,
        categoria: "desafio",
        elemento: "realidade",
        tipo: "Anomalia",
        descricao: "O caçador de agentes, considerado por vários o primeiro verdadeiro destruidor de grupos, a evolução de um Destruído após ser exposto a muito tempo dentro do Universo, esta aberração busca causar a todos o que sofreu durante sua existência.",
        pv: 200,
        defesa: 12,
        deslocamento: "9m - 6q",
        imunidades: "Dano e efeitos de Sangramento",
        resistencias: "Físico 10 e Realidade 20",
        vulnerabilidades: "Espaço e Frio",
        testesResistencia: { fortitude: 9, reflexos: 6, vontade: 2 },
        sentidos: { iniciativa: 6, percepcao: 0, outros: "Faro" },
        presencaCaotica: { dt: 10, danoMental: "4d6", nexIgnorar: 40 },
        pericias: [
            {nome: "Atletismo", bonus:11},
            {nome: "Furtividade", bonus:7},
            {nome: "Sobrevivência", bonus:3}
        ],
        atributos: {
            forca: 5,
            destreza: 4,
            constituicao: 3,
            poder: 2,
            inteligencia: -1,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Garras X2",
                bonus: 11,
                dano: "2d8+5",
                descricao: "Dano de Corte."
            },
            {
                nome: "PADRÃO - Mordida",
                bonus: 9,
                dano: "2d12+5",
                descricao: "Dano de Perfuração."
            }
            ,
            {
                nome: "REAÇÃO LIVRE - Arrancar Pedaço",
                descricao: "Quando realiza um acerto crítico com suas Garras, o Destruídor pode deixar o alvo Sangrando (Fortitude DT 10 evita)."
            },
            {
                nome: "LIVRE - Sequência de Carnificina",
                descricao: "Apenas observando o ódio, quando o Destruidor acerta dois ataques com Garras em um mesmo alvo em seu turno, ele pode realizar um ataque de Mordida contra o alvo e se acertar, recebe +1d12 de dano adicional do mesmo tipo, porém, sua Defesa é diminuída em -2 e suas RD física é diminuída para 5 até o início de seu próximo turno."
            },
            {
                nome: "COMPLETA - Grito Aberrante",
                descricao: "O Destruidor urra em dor enquanto observa a sua próxima vítima em alcance Médio, que deve fazer um teste de Vontade (Vontade DT 10) ou ficará Abalado até o fim da cena, e o Destruídor possuíra vantagem em todos os seus testes de ataques contra o ser. Esta habilidade só pode ser usada uma vez por cena, a não ser que o Destruidor mate o seu alvo, podendo então usar seu grito em outro alvo."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o Destruidor pode atacar com suas Garras como uma ação injusta."
            }
        ],
        habilidades: [
            {
                nome: "Furtivo e Letal",
                descricao: "Quando o Destruidor ataca um personagem Desprevenido, ele recebe vantagem no teste de ataque e, se acertar, cada ataque causa +2d6 de dano adicional do mesmo tipo."
            },
            {
                nome: "Faro Aguçado",
                descricao: "O que move o Destruidor se fortifica quando fica Machucado, assumindo uma pose assustadoramente brutal, perdendo seu instinto de caçador e se guiando apenas por sede de sangue. Ele recebe +2 em testes de ataque e +5 em rolagens de dano."
            }
        ]
    },
    //Enganchado
    {
        id: "enganchado",
        nome: "Enganchado",
        vd: 180,
        categoria: "desafio",
        elemento: "realidade",
        tipo: "Anomalia",
        tamanho: "Enorme",
        presencaCaotica: {danoMental: "6d6", dt: 14, nexIgnorar: 55},
        descricao: "Torneios e campeonatos nos tempos antigos eram coisas glorificadas e honradas, porém pouco se falava do amontoado de corpos que eram deixados para trás após todas as lutas sangrentas e brutais. Por conta do pouco cuidado e respeito que esses guerreiros com pouca “honra” tinham quando mortos, eles se moldaram e as carnes de seus corpos se juntaram em uma espécie de monstro imparável que tem como principal característica uma arma no lugar do braço, lanças, espadas, marretas, porém hoje apenas o conhecemos como Enganchado.",
        pv: 400,
        defesa: 14,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Impacto, Perfurante e Realidade 20",
        vulnerabilidades: "Espaço",
        testesResistencia: { fortitude: 11, reflexos: 7, vontade: 3 },
        sentidos: { iniciativa: 7, percepcao: 3},
        pericias: [
            {nome: "Atletismo", bonus:12}
        ],
        atributos: {forca: 6,
            destreza: 5,
            constituicao: 5,
            poder: 3,
            inteligencia: -2,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Pancada X3",
                bonus: 14,
                dano: "4d8+20",
                descricao: "Dano de Impacto"
            },
            {
                nome: "PADRÃO - Gancho X3",
                bonus: 16,
                dano: "3d12+15",
                descricao: "Dano de Realidade"
            },
            {
                nome: "LIVRE - Afundar",
                dano: "4d6",
                descricao: "Caso tenha acertado um golpe com Pancada, o alvo deve fazer um teste de Fortitude (DT 12) ou é empurrado a 9m, sofre 4d6 de dano de Impacto e fica Caído. Um personagem que passe é empurrado apenas 4,5m, sofre metade do dano e evita a condição."
            },
            {
                nome: "LIVRE - Enganchar",
                bonus: 17,
                dano: "4d6+4",
                descricao: "Caso tenha acertado um golpe com Gancho, o Enganchado pode fazer com que o alvo faça um teste de Luta contra o seu próprio teste, caso falhe, o alvo está agarrado e no início de seus turnos sofre 4d6+4 de dano de Realidade. O alvo pode gastar uma ação padrão e um teste de força (DT 12) para tentar sair do gancho, onde também sofre 2d6+2 de dano de Realidade, outros seres de foras podem tentar retirar o alvo com o mesmo teste e dificuldade."
            },
            {
                nome: "PADRÃO - Engolir",
                bonus: 19,
                dano: "10d10",
                descricao: "Caso o Enganchado esteja agarrando algum alvo, pode engoli-lo. O Enganchado faz um teste de ataque contra o alvo, caso passe, o alvo sofre o dano de Gancho e está engolido, onde ficara cego e paralisado, tendo cobertura total sobre ataques e outros efeitos que afetam o Enganchado e todo início de turno, sofre 10d10 de dano de Realidade. Caso o Enganchado sofra 50 de dano em um único turno por um ser, ele cospe quem estava engolindo e caso o Enganchado morra, quem estava engolido perde a condição de paralisado e pode escapar gastando 6m de deslocamento."
            },
            {
                nome: "COMPLETA - Onda Sangrenta",
                dano: "4d6+4",
                descricao: "O Enganchado usa seu gancho para girar rapidamente e destruir tudo aquilo que está ao seu redor. Todos os alvos em alcance curto têm de fazer um teste de Reflexos (DT 12) ou sofrem 4d6+4 de dano de Realidade e ficam Sangrando, um teste bem sucedido diminui o dano pela metade e evita a condição."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o Enganchado pode atacar com Pancada ou Gancho como uma ação injusta."
            }
        ],
        habilidades: [
            {
                nome:"ESCAPAR DA DESTRUIÇÃO",
                descricao: "Para cada pessoa que o Enganchado matar em uma cena, ele pode escolher passar automaticamente em um teste de resistência a sua escolha."
            },
            {
                nome:"SANGUE FORTALECEDOR",
                descricao: "O Enganchado está sempre se regenerando. Ele possui Cura Acelarada 10/Espaço."
            }
        ]
    },
    //Enpap
    {
        id: "enpap",
        nome: "Enpap-X",
        vd: 180,
        categoria: "desafio",
        elemento: "mente",
        elementosComplementares: ["realidade"],
        presencaCaotica: {dt: 14, 
            danoMental: "6d6", 
            nexIgnorar: 60},
        tipo: "Anomalia", tamanho: "Grande",
        descricao: "Originada de uma lenda perdida da antiga Suméria, a aberração pensante “Enpap-X” surgiu da dor e tortura de um homem posto através de diversos jogos brutais que são marcados em sua pele, cometidos pelo seu soberano.",
        descricaoLonga: "Um Enpap-X surge através do sofrimento e crueldade constante de uma pessoa que viveu sua vida presa, torturada e sendo forçada a participar de jogos paranormais por conta daqueles que a prenderam e mesmo depois de tudo isso, nunca foi realmente libertada, não tendo nem mesmo a sua liberdade na morte."+
        "A crueldade, ódio e dor ficaram marcados permanentemente não apenas em sua pele, através dos textos, mas no seu ser, que preenchem o vazio da sua mente com uma vontade pura de destruir os outros, acorrentando sua própria existência com o motivo que o atormentou a todo esse tempo." +
        "Antes de se tornar uma forma grandiosa, com quatro braços voltados em correntes com espinhos, o Enpap-x é apenas um Existido esperando a sua morte, apenas assim será transformado.",
        imagem: "assets/ameacas/enpap.png",
        pv: 420, defesa: 16,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Impacto, Perfurante 10, Mente e Realidade 20",
        vulnerabilidades: "Tempo",
        testesResistencia: { fortitude: 9, reflexos: 5, 
            vontade: 5 },
        sentidos: { iniciativa: 2, percepcao: 6, outros: "Percepção às Cegas"},
        pericias: [
            {nome: "Atletismo", bonus:11},
            {nome: "Ocultismo", bonus:5},
        ],
        atributos: {forca: 5,
            destreza: 2,
            constituicao: 4,
            poder: 1,
            inteligencia: -1,
            sabedoria: 2,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Soco X4",
                bonus: 12, dano: "2d10+10", danoCritico: "4d10+10",
                tipoDano: "Impacto", critico: "10/+2d", alcance: null,
            },
            {
                nome: "PADRÃO - Correntes X3",
                bonus: 12, dano: "2d6+10", danoCritico: "4d6+10",
                tipoDano: "Impacto", critico: "10/+2d", alcance: "Curto",
            },
            {
                nome: "LIVRE - Acorrentar",
                bonus: 14, dano: "4d6",
                tipoDano: "Impacto",
                descricao: "Quando acerta um ataque com suas correntes, " +
                "pode tentar agarrar o alvo à distância (1d10+14)."+
                " No começo de seu turno, se está agarrando um alvo dessa forma,"+
                " o ser agarrado sofre 4d6 pontos de dano de Impacto."+
                " O Enpap pode manter até dois seres agarrados desta forma."
            },
            {
                nome: "LIVRE - Pensamentos Brutais",
                descricao: "Quando realiza um acerto crítico, o Enpap pode escolher empurrar o alvo em até 3m ou derrubá-lo."
            },
            {
                nome: "LIVRE - Crescer",
                dano: "1d6",
                descricao: "Todos os pensamentos circulando o Enpap envoltam em assimilar seu ódio a sua força,"+
                " por isso, sempre que acerta um soco, ele recebe um bÔnus cumulativo de +1d6 em suas próximas rolagens de dano e +1 em testes de ataque até o fim de seu turno."+
                " Ou seja, se acertar o primeiro soco, recebe +1 e +1d6, se acertar o segundo, recebe +2 e +2d6 e assim por diante."
            },
            {
                nome: "PADRÃO - Marcas do Terror",
                dano: "8d6",
                tipoDano: "Mental", alcance: "Curto",
                descricao: "O Enpap faz com que todos os textos ao redor de seu corpo brilhem, fazendo com que todos em alcance Curto presenciem os horrores que ele sofreu."+
                " Todos os alvos sofrem 8d6 pontos de dano de Mental e ficam Esmorecidos por 1 rodada (Vontade DT 14 reduz o dano à metade e evita condição)."+
                " Seres que passarem no teste ficam imunes a está habilidade até o fim da cena."
            }
        ],
        habilidades: [
            {
                nome:"TORTURA INFINITA",
                descricao: "O Enpap começa a batalha como um Existido comum, somente quando o Existido é morto de forma sanguinária e brutal que então, a Realidade assume forma e então reanima a Mente, o transformando no Enpap, que começa a usar está ficha, ativando sua Presença Caótica e recuperando todos seus PV."
            }
        ]
    },
    //Entulhobo
    {
        id: "entulhobo",
        nome: "Entulhobo",
        vd: 220,
        categoria: "desafio",
        elemento: "tempo",
        presencaCaotica: {dt: 11, danoMental: "8d6", nexIgnorar: 65},
        elementosComplementares: ["realidade"],
        tipo: "Anomalia",
        tamanho: "Enorme",
        descricao: "Em meio a apartamentos antigos em áreas suburbanas e a grandes construções, este ser surge. Com uma aparência que tenta se assemelhar a um enorme lobo, com cerca de 5 metros de altura, ele age durante as noites, vagando pelos subúrbios de metrópoles, buscando por aqueles que tenham algo de extrema importância para perder. Normalmente, tais objetos são casas, carros ou presentes de familiares.",
        pv: 500,
        defesa: 16,
        deslocamento: "9m - 6q",
        resistencias: "Físico 10 e Tempo 20",
        testesResistencia: { fortitude: 10, reflexos: 5, vontade: 1 },
        sentidos: { iniciativa: 8, percepcao: 5},
        pericias: [
            {nome: "Atletismo", bonus:10},
            {nome: "Enganação", bonus:6},
            {nome: "Furtividade", bonus:8},
            {nome: "Intimidação", bonus:2},
            {nome: "Tática", bonus:3}
        ],
        atributos: {forca: 6,
            destreza: 4,
            constituicao: 4,
            poder: 3,
            inteligencia: 0,
            sabedoria: 2,
            carisma: 3
        },
        acoes: [
            {
                nome: "PADRÃO - Mordida Betoneira X2",
                bonus: 16,
                dano: "4d12+10",
                descricao: "Dano de Perfuração"
            },
            {
                nome: "PADRÃO - Garras de Tralha X2",
                bonus: 18,
                dano: "4d10+5",
                descricao: "Dano de Corte"
            },
            {
                nome: "LIVRE - Patas Ágeis",
                bonus: 19,
                descricao: "Uma vez por rodada, quando o Entulhobo acertar pelo menos dois de seus ataques em um mesmo alvo, ele pode fazer uma manobra contra este ser como uma ação livre (+19). Caso o agarre, o alvo ficará na boca do Entulhobo, ficando além de agarrado, enjoado. O Entulhobo, enquanto estiver agarrando um alvo dessa forma, só pode fazer sua Mordida Betoneira no alvo agarrado."
            },
            {
                nome: "LIVRE - Pele de Cimento",
                descricao: "Caso um objeto esteja caído ao lado do Entulhobo, ele pode com uma de suas muitas mãos, agarrar o objeto e prendê-lo à sua pele de cimento. Remover tal objeto requer uma ação padrão e um teste de Atletismo (DT 15). Se o Entulhobo cair em cima de um ser de tamanho médio ou menor, ele ficará preso neste pela, ficando agarrado (removê-lo funciona da mesma forma que remover um item)."
            },
            {
                nome: "MOVIMENTO - Emaranhado de Fios",
                dano: "4d6",
                descricao: "– Para simular uma cauda, o Entulhobo possui um grande emaranhado de fios que pode utilizar como uma arma. Uma vez por rodada, é possível utilizá-lo para atingir um alvo em alcance curto. O alvo irá sofrer 4d6 de dano de eletricidade e ficar paralisado por 1 rodada (Reflexos DT 11 evita)."
            },
            {
                nome: "PADRÃO - Asfaltamento Gástrico",
                dano: "2d12",
                descricao: "Como recurso um tanto desesperado, o Entulhobo é capaz de vomitar parte de seu cimento para se defender. Ele irá contar como se tivesse a habilidade Acumulador de Memórias duas vezes a menos. Seres em um cone de 6m irão sofrer 2d12 de dano de Impacto e ficara Enredados (Fortitude DT 11). Um ser que falhe neste teste por 3 pontos ou mais irá ficar petrificado. Caso tenha um ser dentro da boca do Entulhobo, ele será regurgitando em conjunto com o cimento, sendo consumido por ele, falhando automaticamente, ficando Petrificado"
            },
            {
                nome: "COMPLETA - NINHO SUBTERRÂNEO",
                descricao: "Em situações nas quais acredita que irá perder seu bem mais precioso (sua vida), o Entulhobo decide por fugir, fazendo o máximo para se manter longe das pessoas. Para isso, ele retorna para o subterrâneo deixando para trás toda sua tralha. Ao fazer isso, qualquer aumento de estatísticas pela habilidade Acumulador de Memórias é perdido e ele adentra o solo, ficando até 15m abaixo da terra. Nesta área, ele irá receber Cura Acelerada 20, mas perderá toda sua RD e ficará a todo momento desprevenido."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o Entulhobo pode usar Mordida Betoneira ou Garras de Tralha como uma ação injusta."
            }
        ],
        habilidades: [
            {
                nome:"ACUMULADOR DE MEMÓRIAS",
                descricao: "Ao destruir algo importante para uma pessoa (como a arma favorita de um duelista ou um item elemental de um individualista), o Entulhobo se revigora, recuperando 2d20 PV e se tornando momentaneamente mais grudento, como se o cimento em seu corpo se aquecesse. Caso isso ocorra, ele irá adicionar mais tralha ao seu corpo, ficando um pouco maior e mais pesado. O Entulhobo receberá +2 em RD e rolagens de dano, mas terá seu deslocamento reduzido em 1,5m. A cada 2 vezes que faz isso, a Defesa e Destreza do Entulhobo são diminuídas em 1. Além disso, ao fazer isso 5 vezes, a camada entulho no corpo da anomalia será tão densa que se tornará difícil de acertá-la, todo ataque corpo a corpo realizado contra ela irá causar 1d12 de dano Perfurante em quem atacou."
            },
            {
                nome:"TRALHA PROTETIVA",
                descricao: "O entulho presente no Entulhobo o protege em algumas situações complicadas. Três vezes por cena, quando realiza um teste de resistência, pode escolher elevar o teste em um nível, porém perde 10 PV."
            }
        ]
    },
    //Escutado
    {
        id: "escutado",
        nome: "Escutado",
        vd: 180,
        categoria: "calamidade",
        elemento: "alma",
        elementosComplementares: ["transformacao", "poder"],
        tipo: "Anomalia",
        tamanho: "Média",
        descricao: "Originado de alguém que escutou a “Melodia Espiral”, uma música paranormal proibida capaz de enlouquecer completamente alguém que a ouve por completo - o escutado é um corpo humanoide retorcido e magro. Essa criatura anda de forma quadrúpede e bizarramente invertida, com uma cabeça capaz de se desprender do corpo original deixando um rastro de Lodo vomitado.",
        presencaCaotica: {dt: 14, nexIgnorar: 55, danoMental:"6d6"},
        pv: 300,
        defesa: 16,
        deslocamento: "12m - 8q",
        resistencias: "Dano",
        vulnerabilidades: "Mente",
        testesResistencia: { fortitude: 3, reflexos: 9, vontade: 6 },
        sentidos: { iniciativa: 8, percepcao: 6},
        atributos: {forca: 2,
            destreza: 5,
            constituicao: 4,
            poder: 0,
            inteligencia: 0,
            sabedoria: 3,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Mordida X3",
                bonus: 10,
                dano: "4d6+10",
                descricao: "Dano de Perfuração"
            },
            {
                nome: "PADRÃO - Cabeça Arremessada",
                bonus: 10,
                dano: "2d12",
                descricao: "Dano de Impacto"
            },
            {
                nome: "PADRÃO - Vomitar Lodo",
                dano: "4d10+10",
                descricao: "Apenas uma vez por cópia de Escutado, ele pode disparar uma enorme massa de lodo agonizante em um alvo em alcance Curto, que sofre 4d10+10 pontos de dano de Alma e fica Lento até o fim da cena (Reflexos DT 14 reduz o dano à metade e evita condição)."
            }
        ],
        habilidades: [
            {
                nome:"MULTIPLICÃO MELÓDICA",
                descricao: "No início do turno do Escutado, se ele está ouvindo a melodia de sua criação, manifesta sua cópia em um ponto a sua escolha em alcance curto. A cópia possui 150 PV, não tem imunidade a dano e age junto com o Escutado original, a partir do próximo turno dele. As cópias também possuem essa habilidade, gerando novas cópias caso aplicável."
            },
            {
                nome:"VERDADE ABSOLUTA",
                descricao: "Tocar a melodia do Escutado exige gastar uma ação padrão e passar em um teste de Atuação (DT 12) por rodada, ou ligar um aparelho como um rádio ou celular que possua essa música. Enquanto a melodia estiver tocando, o escutado ficará se multiplicando. Porém, se escutar por 4 rodadas ininterruptas, perde sua imunidade a dano até o fim da cena e pode enfim ser derrotado."
            }
        ]
    },
    //Espectro
    {
        id: "espectro",
        nome: "Espectro",
        vd: 20,
        presencaCaotica:{dt: 8, danoMental: "2d6", nexIgnorar: 15},
        categoria: "comum",
        elemento: "alma",
        tipo: "Anomalia",
        descricao: "Seres que sofreram mortes terríveis, que não foram capazes de não ficar agonizados enquanto morriam, geralmente vindo de incêndios ou torturas, fazendo com que suas almas se mantem em nosso universo, com a Alma ainda os mantendo para que outros sofram as mesmas consequências.",
        pv: 30,
        defesa: 10,
        deslocamento: "Voo 9m - 6q",
        imunidades: "",
        resistencias: "Físico 5 e Alma 10",
        vulnerabilidades: "Mente",
        testesResistencia: { fortitude: -2, reflexos: 6, vontade: 0 },
        sentidos: { iniciativa: 6, percepcao: 3, outros: "Visão no Escuro" },
        atributos: {
            forca: 0,
            destreza: 4,
            constituicao: 0,
            poder: 1,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 2
        },
        acoes: [
            {
                nome: "PADRÃO - Garra Espectral",
                bonus: 5,
                dano: "1d10+4",
                descricao: "Dano de Alma."
            },
            {
                nome: "COMPLETA - Possessão Forçada",
                dano: "1d8",
                descricao: "O Espectro tenta fazer com que seu próprio espírito adentre um alvo adjacente, o possuindo (Vontade DT 8 anula), prendendo sua forma física dentro do ser. Enquanto estiver possuindo um ser, o Espectro pode utilizar quaisquer efeitos e habilidades que se originam do alvo e age no lugar do ser em seu turno. Qualquer dano causado no Espectro é reduzido pela metade, onde o alvo possuído sofre esta parte restante. No inicio dos turnos do alvo, ele perde 1d8 pontos de Sanidade e deve no final de seu turno, após ter perdido suas ações pelo Espectro, fazer novamente o teste de Vontade, com um bônus cumulativo de +1 para cada vez que tenha falhado nos testes durante esta possessão. Se um ser enlouquecer enquanto o Espectro estiver o possuindo, ele tem todo o seu corpo sendo completamente transformado em plasma e sendo absorvido pelo Espectro, que recebe +10% de Taxa de Adaptação e pode escolher ficar com uma das habilidades do alvo ao invés de uma habilidade de ameaça."
            }
        ],
        habilidades: [
            {
                nome: "ATRAIR E DESTRUIR",
                descricao: "O Espectro busca primeiro atrair as suas vítimas, assimilando uma forma mais inofensiva para poder ataca-los. Enquanto conseguir manter a aparência inofensiva, ele recebe vantagem em seus testes sociais e recebe vantagem no primeiro ataque que fizer contra seus alvos, que também sofrem uma penalidade de -2 em seus testes de Vontade na primeira rodada contra o Espectro."
            },
            {
                nome:"FANTASMA",
                descricao:"O Espectro é incorpóreo, portanto, consegue atravessar entre objetos sólidos, mas não pode os manipular e só pode ser afetado por itens elementais, poderes ou outras ameaças incorpóreas. Porém, caso o Espectro entre em contato com agua benta, ele deixa de ser incorpóreo até o fim da próxima rodada. "
            }
        ]
    },
    //Esqueleto de Lodo
    {
        id: "esqueletodelodo",
        nome: "Esqueleto de Lodo",
        vd: 20,
        categoria: "comum",
        elemento: "transformacao",
        presencaCaotica: {dt: 6, 
            danoMental: "2d6", 
            nexIgnorar: 15},
        tipo: "Anomalia", tamanho: "Médio",
        descricao: "Um cadáver que foi totalmente consumido pela Transformação, fazendo seu corpo entrar em uma espécie de decomposição paranormal avançada, apenas sobrando os ossos que são grudados com um lodo estranho, vivo e gosmento, que persegue a criatura a onde quer que ela passa.",
        descricaoLonga: "Um som constante pode ser ouvido de seu crânio, que parece repetir em ciclos conforme a anomalia avança em seus alvos. Os Esqueletos parecem ter uma regeneração absurda a danos, sendo considerados perigosos de serem lidados por agentes da Ordem."+
        "Um dos motivos de cemitérios serem considerados tão assustadores e perigosos são por conta dos Esqueletos, que gostam de vagar por lá, buscando novos corpos para fazerem parte.",
        imagem: "assets/ameacas/esqueleto.png",
        pv: 20, defesa: 8,
        deslocamento: "9m - 6q",
        resistencias: "Impacto e Perfuração 5, Transformação 10",
        vulnerabilidades: "Alma e Químico",
        imunidades: "Dano de Corte e Sangramento",
        testesResistencia: { fortitude: 4, reflexos: 5, 
            vontade: -1 },
        sentidos: { iniciativa: 5, percepcao: 1, outros: "Visão na Penumbra"},
        pericias: [
            {nome: "Furtividade", bonus:5},
            {nome: "Intimidação", bonus:2},
            {nome: "Prestidigitação", bonus:5}
        ],
        atributos: {forca: 1,
            destreza: 3,
            constituicao: 0,
            poder: 0,
            inteligencia: 0,
            sabedoria: 2,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Garras X2",
                bonus: 5, dano: "2d4+2", danoCritico: "4d4+2",
                tipoDano: "Corte", critico: "10", alcance: null,
            },
            {
                nome: "COMPLETA - Espiral de Lodo",
                bonus: 5, dano: "2d10",
                tipoDano: "Transformação",alcance: "Linha de 9m",
                descricao: "O Esqueleto de Lodo se transforma completamente em um lodo que busca a morte, se lançando em uma linha reta de 9m em uma espiral perfurante. Qualquer ser na linha sofre 2d10 de dano de Transformação (Reflexos DT 6 reduz à metade). O Esqueleto de Lodo se reforma no fim do trajeto."
            }
        ],
        habilidades: [
            {
                nome:"LODO FORTALECEDOR",
                descricao: "O lodo não quer que um de seus usuários caia, por isso, o Esqueleto de Lodo tem cura acelerada 5/Alma e Químico."
            }
        ]
    },
    //Existido
    {
        id: "existido",
        nome: "Existido",
        vd: 20,
        categoria: "comum",
        elemento: "mente",
        presencaCaotica: {dt: 6, 
            danoMental: "2d6", 
            nexIgnorar: 15},
        tipo: "Anomalia", tamanho: "Média",
        descricao: "Existe um ditado sussurrado entre as grandes mentes pensantes do Inexistente, que percorre em todos os lugares, todos os tempos, uma ideia que não pode ser esquecida quando o assunto é tentar desbravar essa outra dimensão assustadora."+
        "Saber Tudo É Perder Tudo",
        descricaoLonga: "Uma vez humano, hoje apenas uma casca buscando desesperadamente existir o existido faz o que for possível para continuar sendo observado por alguém consciente."+
        "Um Existido é alguém que foi longe demais, buscando algo que não pode ser entendido, ultrapassando a barreira da Mente e desbravando o Inexistente, conseguindo entende-lo por completo, porém entender é saber, e saber é perder, e por saber e não conseguir esquecer essa verdade esquecida, ele fica nesse novo estado."+
        "A única coisa que conseguem fazer é repetir e falar nomes e histórias antigas para serem percebidos, lembrados, para que assim consigam voltar mesmo que por pouco tempo ao nosso Universo, para sair da perturbação eterna que a Mente causa."+
        "É puramente hipotético, mas um Existido pode ser revertido de seu estado para um ser humano de novo caso algo bloqueie as informações do Inexistente que soube, porém de nada importa, uma vez que soube da verdade esquecida, vai saber de novo, preso eternamente num ciclo de saber e perder.",
        imagem: "assets/ameacas/existido.png",
        pv: 35, defesa: 6,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Corte e Impacto 5, Mente 10",
        vulnerabilidades: "Tempo",
        testesResistencia: { fortitude: 0, reflexos: -4, 
            vontade: 5 },
        sentidos: { iniciativa: 2, percepcao: 4},
        pericias: [
            {nome: "Ciências", bonus:6},
            {nome: "Ocultismo", bonus:6}
        ],
        atributos: {forca: 0,
            destreza: 0,
            constituicao: 0,
            poder: 2,
            inteligencia: 4,
            sabedoria: 2,
            carisma: 1
        },
        acoes: [
            {
                nome: "PADRÃO - Pancada",
                bonus: 4, dano: "1d4", danoCritico: "2d4",
                tipoDano: "Impacto", critico: "10", alcance: null
            },
            {
                nome: "LIVRE - Brilho Enlouquecedor",
                bonus: 5, dano: "2d6",
                alcance: "Curto",
                descricao: "Uma vez por rodada, o Existido faz com que seus textos brilhem em um verde forte, fazendo com que todos os seres em alcance Curto sofram 2d6 pontos de dano Mental (Vontade DT 7 reduz a metade)."
            },
            {
                nome: "MOVIMENTO - Fortalecimento Paranormal",
                bonus: 5, dano: "2d4",
                tipoDano: "Mente",
                descricao: " Até o fim da cena, o Existido recebe +1 em testes de Força, Destreza e Constituição e suas pancadas causam +2d4 de dano de Mente. O Existido só pode usar essa habilidade caso alguém tenha falhado em Brilho Enlouquecedor. Essa habilidade pode ser usada várias vezes, acumulando."
            }
        ]
    },
    //Fazendeiro Isolado
    {
        id: "fazendeiro",
        nome: "Fazendeiro Isolado",
        vd: 10,
        categoria: "lacaio",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "A vida em uma fazenda não é fácil. Muitas vezes distantes de outras famílias ou da cidade mais próxima, as pessoas do campo aprendem a resolver as coisas com as próprias mãos. Alguns se tornam naturalmente desconfiados de estranhos e desconhecidos, pois sabem que nem sempre podem contar com ajuda nas redondezas. Acostumados a contar apenas consigo e com sua família, se tornam estranhos e pouco receptivos.",
        pv: 16,
        defesa: 6,
        deslocamento: "9m - 6q",
        testesResistencia: { fortitude: 3, reflexos: 3, vontade: 0 },
        sentidos: { iniciativa: 3, percepcao: 1},
        pericias: [
            {nome: "Manufatura (fazendeiro)", bonus:2}
        ],
        atributos: {forca: 1,
            destreza: 1,
            constituicao: 0,
            poder: 0,
            inteligencia: 0,
            sabedoria: 1,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Pancada",
                bonus: 5,
                dano: "1d3+1",
                descricao: "Dano de Impacto"
            },
            {
                nome: "PADRÃO - Peixeira",
                bonus: 5,
                dano: "1d8+1",
                descricao: "Dano de Corte"
            },
            {
                nome: "PADRÃO - Espingarda",
                bonus: 5,
                dano: "4d6",
                descricao: "Distância Curta, dano Balístico"
            },
            {
                nome: "MOVIMENTO - Atiçar os Cães",
                dano: "1d8",
                descricao: "O fazendeiro comanda seus cães de guarda para avançar sobre um alvo em alcance curto. Os animais investem com ferocidade, cercando o alvo e esperando a melhor oportunidade para atacar. O próximo ataque que o fazendeiro acertar causa +1d8 pontos de dano de Perfuração e deixa o alvo caído (Luta DT 8 evita a condição)."
            }
        ],
        habilidades: [
            {
                nome:"DE SOL A SOL",
                descricao: "O fazendeiro isolado não fica inconsciente por ter seus PV reduzidos a 0."
            },
            {
                nome:"HISTÓRIAS DE PESCADOR",
                descricao: "Sendo uma fonte infinita de causos e histórias da região onde vive, o fazendeiro pode ajudar os personagens, se estiver disposto. Se os personagens compartilharem sua investigação com o fazendeiro, ele pode, a critério do mestre, fazer um teste de revisar o caso usando Manufatura (fazendeiro). Se passar, fornece uma pista para o caso usando sua vivência no mato ou histórias de antepassados para explicá-la."
            },
            {
                nome:"RESISILIÊNCIA DO CAMPO",
                descricao: "Acostumado a resolver os perrengues do dia a dia com as próprias mãos e com a paciência exigida pela natureza, o fazendeiro pode usar Manufatura (fazendeiro) no lugar de perícias baseadas em Força ou Sabedoria."
            }
        ]
    },
    //Mescla
    {
        id: "mescla",
        nome: "Mescla",
        vd: 80,
        categoria: "comum",
        elemento: "transformacao",
        elementosComplementares: ["realidade"],
        presencaCaotica: {dt: 10, 
            danoMental: "4d6", 
            nexIgnorar: 35},
        tipo: "Anomalia", tamanho: "Grande",
        descricao: "O resultado de um doentio experimento biológico, a Mescla é uma das manifestações mais asquerosas e repulsivas já identificadas no Universo. Uma forma repugnante e curvada do que um dia já foi uma pessoa, alguém que propositalmente se expôs à rotina nojosa de insetos, convivendo e se alimentando com vermes, larvas e seres parasitários em uma busca de uma revelação “natural” do que significa ser humano.",
        descricaoLonga: "Esse ato de tortura auto infligida lentamente devora qualquer resquício de humanidade além de traços físicos que insistem em sobreviver através da mutação abominável que seu corpo sofre. Uma fusão grotesca entre pessoa e inseto, uma amálgama de membros, longos que terminam em garras e uma pele mesclada entre a carapaça dura de um inseto gigantesco e a carne exposta humana avermelhada. "+
        "Seus olhos, devorados pela Transformação e moldados pela Realidade, agora buracos fétidos que servem como janelas de morada de larvas enormes e pequenas criaturas asquerosas que habitam e vagam por todo o interior de seu corpo."+
        "Na superfície do seu corpo é possível enxergar as enormes pústulas e chagas se movendo e contorcendo com o caminhar subcutâneo dos parasitas internos da Mescla, além dos inúmeros carrapatos e sanguessugas em sua camada externa. O cheiro é insuportável, corroendo qualquer ambiente que já tenha passado com um odor fétido capaz de causar desmaios e vômitos à mera exposição momentânea."+
        "Há relatos daqueles que enxergaram a anomalia como uma silhueta tormentosa voando pelos céus pela propulsão de asas como as de uma mosca gigantesca, enquanto outros relatam visões de um ser alongado com diversos membros como uma centopeia. Independente do ser que eclode a Transformação, a Mescla é um ser repugnante com as intenções análogas à aquilo em que se transformou: proliferar e consumir.",
        imagem: "assets/ameacas/mescla.png",
        pv: 100, defesa: 14,
        deslocamento: "12m - 8q, 12m - 8q Escalada, 9m - 6q Voo",
        resistencias: "Balístico, Corte, Perfuração 10, Realidade, Transformação 20",
        vulnerabilidades: "Alma, Fogo e Frio",
        imunidades: "Químico",
        testesResistencia: { fortitude: 2, reflexos: 7, 
            vontade: 3 },
        sentidos: { iniciativa: 10, percepcao: 2},
        pericias: [
            {nome: "Acrobacia", bonus:10},
            {nome: "Atletismo", bonus:5},
            {nome: "Furtividade", bonus:10}
        ],
        atributos: {forca: 2,
            destreza: 6,
            constituicao: 2,
            poder: 2,
            inteligencia: -1,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Garras X2",
                bonus: 8, dano: "2d6+5", danoCritico: "3d6+5",
                tipoDano: "Corte", critico: "9", alcance: null,
            },
            {
                nome: "PADRÃO - Cuspe Ácido",
                bonus: 8, dano: "3d12", danoCritico: "6d12",
                tipoDano: "Transformação ou Realidade", critico: "10", alcance: "Curto",
            },
            {
                nome: "LIVRE - Agarrão Nojento",
                bonus: 10,
                descricao: "Se acertar dois ataques com suas garras em um ser no mesmo turno, pode tentar agarrar o alvo (1d10+10)."
            },
            {
                nome: "COMPLETA - Camuflagem Sobrenatural",
                descricao: "Se não estiver sendo visto por nenhuma pessoa ou animal, a Mescla pode se misturar ao ambiente, ficando imóvel e alterando suas cores para que fique sob camuflagem total e recebe +5 em Furtividade."
            },
            {
                nome: "COMPLETA - Incubar Ovos",
                bonus: 10, dano: "1d4",
                tipoDano: "Ovos",
                descricao: "Se estiver agarrando um ser, a Mescla pode usar um ferrão tão fino como uma agulha, oculto em sua língua, para perfurar o ser (+10). Se acertar, o ferrão incuba 1d4 ovos da Mescla (Fortitude DT 3 + 3 para cada ovo, evita a incubação). Um alvo incubado sofre uma versão modificada da doença Sangue Quente, que tem um Estágio IV: ao alcançar esse estágio, uma nova Mescla nasce a partir do corpo da vítima, matando-a de dentro para fora."
            },
            {
                nome: "COMPLETA - Investida Insectoide",
                descricao: "Se estiver em um local acima de um ser em alcance médio, a Mescla salta na direção desse ser e aterrissa em um espaço adjacente a ele. Isso conta como uma investida, mas a Mescla pode fazer dois ataques de garra contra o alvo."
            },
            {
                nome: "PADRÃO - ",
                bonus: 5, dano: "", danoCritico: "",
                tipoDano: "", critico: "", alcance: "",
                descricao: ""
            },
        ],
        habilidades: [
            {
                nome:"FLUIDOS REPUGNANTES",
                descricao: "Além de serem corrosivos, os fluidos corporais da Mescla causam enjoo e repugnância. Sempre que um ser causa dano corpo a corpo ou em alcance Curto da anomalia, ou sempre que sofre dano de Realidade dela, o ser fica Enjoado por uma rodada (Fortitude DT 8 evita)."
            },
            {
                nome:"PERCEPÇÃO MULTIFACETADA",
                descricao: "A Mescla não pode ser flanqueada nem surpreendida."
            }
        ]
    },
    //Midas
    {
        id: "midas",
        nome: "Midas",
        vd: 40,
        categoria: "comum",
        elemento: "transformacao",
        elementosComplementares: ["espaco"],
        presencaCaotica: {dt: 6, 
            danoMental: "3d6", 
            nexIgnorar: 25},
        tipo: "Anomalia", tamanho: "Médio",
        descricao: "Uma anomalia que se formou após o conto de Midas, criada a partir da ganância dos homens em busca de fortunas e que trouxeram a sua morte. Talvez tenham sido enterrados em tesouros em alguma masmorra, talvez tenham sido assassinados por traíras para pegarem as suas riquezas ou apenas ficaram tão obcecados com o dinheiro que esqueceram de cuidar de sua própria saúde.",
        descricaoLonga: "A sua forma se mostra similar a de uma pessoa comum, porém totalmente formada por moedas e riquezas, onde o mesmo consegue se esconder para captar olhos interessados e assim transforma-los em ouro.",
        imagem: "assets/ameacas/midas.png",
        pv: 120, defesa: 11,
        deslocamento: "9m - 6q de Voo",
        resistencias: "Balístico, Impacto e Perfurante 5, Transformação 10",
        vulnerabilidades: "Alma e Químico",
        imunidades: "Dano de Corte e Sangramento",
        testesResistencia: { fortitude: 6, reflexos: 2, 
            vontade: -2 },
        sentidos: { iniciativa: 0, percepcao: 2},
        pericias: [
            {nome: "Enganação", bonus:5},
            {nome: "Tática", bonus:4},
            {nome: "Sobrevivência", bonus:4}
        ],
        atributos: {forca: 3,
            destreza: 0,
            constituicao: 1,
            poder: 2,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 1
        },
        acoes: [
            {
                nome: "PADRÃO - Toque do Ouro",
                bonus: 6, dano: "2d8+5", danoCritico: "3d8+5",
                tipoDano: "Impacto", critico: "8", alcance: null,
            },
            {
                nome: "REAÇÃO - Reflexo Dourado",
                dano: "2d10",
                tipoDano: "Perda de PV",
                descricao: "Quando é alvo de um ataque corpo a corpo, Midas pode fazer com que seu corpo atinja uma forma reflexiva. Se o ataque foi realizado por uma arma, ela perde 2d10 PV que ignora resistências, se a arma quebrar, se torna ouro, porém inútil em situações de combate. Se o ataque foi feito por um ataque desarmado ou uma arma natural, o ser que realizou o ataque perde 2d10 PV e sente parte de seu corpo virando ouro, se está perda deixar o alvo Morrendo, ele fica Petrificado, se transformando em ouro, continuando Petrificado até Midas ser destruído."
            }
        ],
        habilidades: [
            {
                nome:"DINHEIRO A VISTA!",
                descricao: "O Midas pode se camuflar para parecer algum tipo de dinheiro ou forma de lucro para as pessoas. Enquanto estiver nessa forma, ele fica Petrificado e não pode realizar ações. Um personagem pode fazer um teste de Percepção (DT 10) para notar que a algo diferente com esse dinheiro, notando a transformação. Se ninguém estiver olhando, Midas pode reverter essa transformação e fazer um ataque supressa contra quem o possuía, atacando com vantagem e causa +10 na rolagem de dano."
            },
            {
                nome:"GANÂNCIA ASSASSINA",
                descricao: "Só matar o Midas não soluciona os problemas, já que a ganância ainda faz parte do ser humano. Quando ele chega a 0 PV, antes de desaparecer, ele deixa algumas moedas e riquezas para trás como um último vestígio de sua natureza, similares a 4d10 pontos de crédito. Porém esses créditos ainda estão sob a sua influência e a pessoa que os pegar vão começar a sofrer sua influência após 1 dia ou 12 horas se gastarem os créditos rapidamente, onde perceberam que seu corpo começa a se moldar, como dedos ou orelhas se transformando lentamente em moedas, onde a cada dia perdem 1d6 PV permanentes. O único jeito de reverter isso e achar os vestígios que gastaram e dar um jeito de destruí-lo!"
            }
        ]
    },
    //Lembrado
    {
        id: "lembrado",
        nome: "Lembrado",
        vd: 100,
        categoria: "desafio",
        elemento: "mente",
        presencaCaotica: {dt: 8, 
            danoMental: "5d6", 
            nexIgnorar: 40},
        tipo: "Anomalia", tamanho: "Médio",
        descricao: "Existem aqueles dentro do Universo que vivem com um grande nível de Exposições em suas mentes. É inevitável que essas pessoas criem uma espécie de resistência psicológica aos traumas gerados pela Mente do Inexistente. Uma barreira mental capaz de suportar as lembranças mais enlouquecedoras.",
        descricaoLonga: "Mas o que acontece quando essa barreira se quebra, e a Mente o consome por completo? Como uma enxurrada de segredos proibidos, a mente humana se desintegra com as verdades impossíveis e as lembranças do que nunca deveria ser."+
        "O processo que transformaria alguém em um existido amplificado pela contenção psicológica de uma alta exposição gera uma manifestação ainda mais intensa dentro do Universo: o lembrado."+
        "Um ser amaldiçoado pelo desespero, que não se importa com a frivolidade da existência, o lembrado aspira apenas se tornar uma história memorável. Gritando o nome que lhe foi entregue pelo Inexistente, os lembrados são capazes de cometer as atrocidades mais absurdas apenas para jamais serem esquecidos.",
        imagem: "assets/ameacas/lembrado.png",
        pv: 180, defesa: 12,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Corte e Impacto 10, Mente 20",
        vulnerabilidades: "Tempo",
        testesResistencia: { fortitude: 3, reflexos: 3, 
            vontade: 7 },
        sentidos: { iniciativa: 4, percepcao: 5},
        pericias: [
            {nome: "Ciências", bonus:8},
            {nome: "Ocultismo", bonus:8}
        ],
        atributos: {forca: 1,
            destreza: 1,
            constituicao: 1,
            poder: 1,
            inteligencia: 4,
            sabedoria: 1,
            carisma: 1
        },
        acoes: [
            {
                nome: "PADRÃO - Pancada X2",
                bonus: 10, dano: "2d8+5", danoCritico: "3d8+5",
                tipoDano: "Impacto", critico: "10", alcance: null,
            },
            {
                nome: "PADRÃO - Expandir Aura",
                dano: "6d6",
                tipoDano: "Mental", alcance: "Curto",
                descricao: "O Lembrado expande sua aura. Seres em alcance curto sofrem 6d6 pontos de dano Mental (Vontade DT 10 reduz à metade)."
            },
            {
                nome: "PADRÃO - Roubar Conhecimento",
                bonus: 8,
                descricao: "O Lembrado toca em um alvo adjacente, que sente a informação de seus treinamentos sumindo. O alvo tem têm de fazer um teste de Ocultismo oposto ao Lembrado. Se falhar o alvo sofre -2 em uma perícia a escolha do lembrado e o Lembrado recebe +2 nessa mesma perícia até o fim da cena."
            }
        ],
        habilidades: [
            {
                nome:"AURA MANIFESTADA",
                descricao: "O Lembrado é cercado por uma aura dourada de faces flutuantes, que gritam com todos aqueles que se aproximam. Personagens em alcance Curto do lembrado sofrem duas desvantagens em todos os testes."
            }
        ]
    },
    //Lobo Mau
    {
        id: "lobomau",
        nome: "Lobo Mau",
        vd: 160,
        categoria: "desafio",
        elemento: "realidade",
        elementosComplementares: ["mente","transformacao"],
        tipo: "Anomalia",
        tamanho: "Médio",
        descricao: "A pequena garota, chapeuzinho vermelho, uma vez foi entregar doces para sua vó doente, onde descobriu que um lobo mau havia a devorado, até que um corajoso caçador chegou e salvou ambas, é isso que as pessoas dizem... mas a verdade está bem longe disso.",
        pv: 350,
        defesa: 14,
        deslocamento: "9m - 6q",
        presencaCaotica: {danoMental: "5d8", dt: 9, nexIgnorar: 50},
        resistencias: "Físico 15 e Realidade, Mente e Transformação 25",
        vulnerabilidades: "Espaço",
        testesResistencia: { fortitude: 8, reflexos: 3, vontade: 4 },
        sentidos: { iniciativa: 7, percepcao: 5, outros: "Percepção às Cegas (Longo), Faro"},
        pericias: [
            {nome: "Enganação", bonus:8}
        ],
        atributos: {forca: 4,
            destreza: 3,
            constituicao: 2,
            poder: 0,
            inteligencia: 1,
            sabedoria: 1,
            carisma: 2
        },
        acoes: [
            {
                nome: "PADRÃO - Garras X2",
                bonus: 14,
                dano: "2d10+5",
                descricao: "Dano de Corte"
            },
            {
                nome: "PADRÃO - Mordida X2",
                bonus: 12,
                dano: "3d12+5",
                descricao: "Dano de Perfuração"
            },
            {
                nome: "LIVRE - Abocanhar",
                descricao: "Quando o lobo mau acerta um ataque com sua mordida, ele pode tentar agarrar o alvo com sua boca (+13). Enquanto faz isso, não pode usar seu ataque de Mordida. Quando faz um ataque contra um ser agarrado, o lobo mau causa +1d em suas rolagens de dano."
            },
            {
                nome: "MOVIMENTO - Lobo em Pele de Cordeiro",
                descricao: "O lobo mau rouba a pele de uma de suas vítimas. Escolha um ser morto pelo lobo mau no último dia. O lobo mal assume a aparência, maneirismos, tom de voz, altura, cor de pele e qualquer outro detalhe do alvo, descobrindo também suas memórias recentes. O corpo do ser escolhido se torna irreconhecível. É possível reconhecer o disfarce através de um teste de Percepção (DT 18), ou Intuição (DT 15) se conhecer o alvo."
            },
            {
                nome: "PADRÃO - O Caminho mais rápido para a Vó",
                descricao: "O lobo mau descobre a localização exata de um ser que já tenha visto durante sua existência. Até o fim do dia, o deslocamento do lobo mau aumenta em 9 metros quando andar em direção ao ser escolhido."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o lobo mau pode atacar com garra ou mordida como uma ação injusta."
            }
        ],
        habilidades: [
            {
                nome:"FOME ABUNDANTE",
                descricao: "A fome que percorre o lobo mau o mantém ativo em meio a situações adversas. Duas vezes por cena, ele pode escolher elevar o resultado de um teste de resistência em um nível."
            },
            {
                nome:"POR QUE ESSAS ORELHAS TÃO GRANDES?",
                descricao: "A Percepção às Cegas do lobo mau percebe tudo dentro de alcance longo, diferente do normal."
            },
            {
                nome:"POR QUE ESSES OLHOS TÃO GRANDES?",
                descricao: "O lobo mau sempre tem sucesso em testes de Percepção, e não pode ficar desprevenido. Além disso, recebe +2 em Percepção (já somados na ficha)."
            },
            {
                nome:"POR QUE ESSA BOCA TÃO GRANDE?",
                descricao: "Quando o lobo mau reduz um ser à 0 PV com sua mordida, o devora, matando instantaneamente e recuperando 2d10+10 PV."
            },
            {
                nome:"SÁDICO",
                descricao: "A vontade de enganar e devorar pessoas queridas de suas vítimas faz com que o lobo mau sempre continue a lutar. Ele possui Cura Acelerada 15/balístico."
            },
        ]
    },
    //Minotauro
    {
        id: "minotauro",
        nome: "Minotauro",
        vd: 280,
        categoria: "desafio",
        elemento: "realidade",
        elementosComplementares: ["espaco"],
        tipo: "Anomalia",
        tamanho: "Grande",
        presencaCaotica: {dt: 14, danoMental: "9d6", nexIgnorar: 80},
        descricao: "A forma de um animal enorme, furioso e bípede com mais de três metros, infectado com pústulas nojentas de Realidade e veias pulsantes por um lado inteiro de seu corpo, o Minotauro é originada das lendas da mitologia grega sobre um monstro terrível que habita labirintos.",
        pv: 750,
        defesa: 19,
        deslocamento: "12m - 8q",
        resistencias: "Físico 10 e Realidade 20",
        vulnerabilidades: "Espaço",
        testesResistencia: { fortitude: 13, reflexos: 9, vontade: 5 },
        sentidos: { iniciativa: 5, percepcao: 2},
        pericias: [
            {nome: "Atletismo", bonus:12}
        ],
        atributos: {forca: 6,
            destreza: 4,
            constituicao: 6,
            poder: 3,
            inteligencia: -2,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Chifres X3",
                bonus: 19,
                dano: "4d6+25",
                descricao: "Dano de Perfuração"
            },
            {
                nome: "PADRÃO - Machado X2",
                bonus: 19,
                dano: "4d12+30",
                descricao: "Dano de Corte"
            },
            {
                nome: "LIVRE - Cravar Chifres",
                dano: "2d10+10",
                descricao: "Se fizer uma investida com seus chifres em um alvo e acertar o ataque, o Minotauro crava seus chifres no alvo, que fica agarrado. Enquanto mantem um ser agarrado dessa forma, o Minotauro não pode atacar com seus chifres. Porém, no final de cada turno da vítima na qual ela ainda esteja agarrada pelos chifres, elas 2d10 + 10 pontos de dano de Realidade."
            },
            {
                nome: "MOVIMENTO - Amaldiçoar Machado",
                bonus: 21,
                dano: "3d6",
                descricao: "O Minotauro cospe parte de seu sangue em seu machado, adicionando +3d6 de dano de Realidade e +2 em testes de ataque até o fim da cena."
            },
            {
                nome: "MOVIMENTO - Poça de Sangue",
                descricao: "Uma vez por cena, o Minotauro cria uma poça de sangue misturada com fragmentos de Gemma em algum espaço adjacente e então, atravessa por ele. Ele então, é teletransportado para algum ponto em alcance Longo."
            },
            {
                nome: "COMPLETA - Investida do Minotauro",
                bonus: 21,
                dano: "4d8+8",
                descricao: "O Minotauro faz uma investida em linha reta que acerta o primeiro alvo e pega os que estão de trás. Todo tem que fazer um teste de reflexos (DT 12) ou tomar 4d8+8 de dano de impacto e o primeiro alvo faz um teste de luta contra o Minotauro, se falhar, ele fica agarrado e o Minotauro realiza um ataque de chifres contra ele."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o minotauro pode utilizar Machado no final do turno de outro ser como sua ação injusta."
            }
        ],
        habilidades: [
            {
                nome:"ESCAPAR DA DESTRUIÇÃO",
                descricao: "A resistência do Enganchado faz com que ele aguente mais golpes do que qualquer outra pessoa. Três vezes por dia, ele pode escolher elevar o resultado de um teste de resistência em um nível."
            },
            {
                nome:"SANGUE FORTALECEDOR",
                descricao: "O Minotauro está sempre se regenerando. Ele possui Cura Acelerada 15"
            }
        ]
    },
    //Policial
    {
        id: "policial",
        nome: "Policial",
        vd: 20,
        categoria: "comum",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "O policial padrão, encontrado patrulhando as ruas e praças da maioria das cidades. Provavelmente nunca teve um encontro com o paranormal, e vai considerar qualquer menção a monstros e magias uma brincadeira de mau gosto – ou mesmo uma desculpa para esconder algum crime. Esta ficha também pode ser usada para vigias, seguranças corporativos e pessoas com algum treinamento com armas em geral.",
        pv: 20,
        defesa: 7,
        deslocamento: "9m - 6q",
        testesResistencia: { fortitude: 2, reflexos: 3, vontade: 0 },
        sentidos: { iniciativa: 5, percepcao: 1},
        pericias: [
            {nome: "Intimidação", bonus:2},
            {nome: "Tática", bonus:2}
        ],
        atributos: {
            forca: 1,
            destreza: 2,
            constituicao: 1,
            poder: 0,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Bastão",
                bonus: 5,
                dano: "1d6+2",
                descricao: "Dano de Impacto"
            },
            {
                nome: "PADRÃO - Pistola",
                bonus: 5,
                dano: "1d12+2",
                descricao: "Distância Curta, dano Balístico"
            }
        ],
        habilidades: [
            {
                nome:"AUTORIDADE SUPERIOR",
                descricao: "Os policiais tendem a se impor em meio a situações perigosas. Uma vez por cena, o policial pode passar em um teste de Vontade ou Intimidação a escolha dele."
            }
        ]
    },
    //Policial de Elite
    {
        id: "policialelite",
        nome: "Policial de Elite",
        vd: 60,
        categoria: "comum",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "Treinados e equipados para enfrentar situações extremas, os policiais de uma tropa de elite provavelmente serão os primeiros a aparecer quando uma investigação discreta se transformar em um confronto armado.",
        pv: 45,
        defesa: 12,
        deslocamento: "9m - 6q",
        testesResistencia: { fortitude: 4, reflexos: 4, vontade: 2 },
        sentidos: { iniciativa: 5, percepcao: 1},
        pericias: [
            {nome: "Intimidação", bonus:5},
            {nome: "Tática", bonus:5}
        ],
        atributos: {
            forca: 3,
            destreza: 3,
            constituicao: 1,
            poder: 0,
            inteligencia: 2,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Bastão X2",
                bonus: 7,
                dano: "2d8+2",
                descricao: "Dano de Impacto"
            },
            {
                nome: "PADRÃO - Fuzil X2",
                bonus: 7,
                dano: "2d10+2",
                descricao: "Distância Média, dano Balístico"
            },
            {
                nome: "PADRÃO - Empurrar e Atirar",
                bonus: 7,
                dano: "4d10+2",
                descricao: "O policial de elite empurra um personagem adjacente para 3m longe de si (Luta DT 12 evita) e em seguida atira com seu fuzil de assalto a curta distância. Se tiver conseguido empurrar o personagem, o policial de elite recebe vantagem no teste de ataque e, se acertar, +2d10 na rolagem de dano."
            },
            {
                nome: "PADRÃO - Lança-Granadas",
                dano: "8d6",
                descricao: "Uma vez por cena, o policial de elite dispara uma granada explosiva em alcance médio. Cada ser a 6m do ponto de impacto sofre 8d6 pontos de dano de impacto (Reflexos DT 8 reduz à metade)."
            }
        ],
        habilidades: [
            {
                nome:"FORTIFICAÇÃO",
                descricao: "Graças ao seu equipamento, o policial de elite tem 50% de chance de ignorar o dano adicional de um acerto crítico ou ataque furtivo." 
            }
        ]
    },
    //Soberano
    {
        id: "soberano",
        nome: "Soberano do Inverno Infernal",
        vd: 580,
        categoria: "calamidade",
        elemento: "espaco",
        elementosComplementares: ["poder"],
        tipo: "Artefato",
        descricao: "A supremacia em forma, com sua lâmina invertida e ventos frios que sempre lhe acompanham, o " +
        "Inverno Infernal encarnado não é apenas um presságio do fim, e sim de um novo começo. Sua forma física não " +
        "existia, apenas sua presença na verdadeira Ilha do Inverno era o suficiente para que todo o mundo presenciasse a "+
        "profecia que finalizaria tudo, porém, após a morte de seu grande campeão, Magus, o portador do Artefato de Espaço "+
        "decidiu que era o suficiente, ele removeria as pragas com suas próprias mãos, sem mais avisos, sem mais preparações,"+
        " um último massacre para que todas as revoltas finalmente dissipassem.",
        pv: 4000,
        defesa: 37,
        deslocamento: "12m - 8q Voo e Natação",
        imunidades: "Condições Físicas, Sensoriais e de Velocidade e efeitos de Espaço",
        resistencias: "Dano 50",
        vulnerabilidades: "Transformação",
        testesResistencia: { fortitude: 20, reflexos: 15, vontade: 29 },
        presencaCaotica: { dt: 34, danoMental: "18d6", nexIgnorar: "Impossível Ignorar" },
        sentidos: { iniciativa: 29, percepcao: 20, outros: "Percepção às Cegas (Extremo) e Visão no Escuro" },
        pericias: [{ nome: "Atletismo", bonus: 30}],
        atributos: {
            forca: 10,
            destreza: 5,
            constituicao: 5,
            poder: 8,
            inteligencia: 4,
            sabedoria: 4,
            carisma: 2
        },
        acoes: [
            {
                nome: "PADRÃO - Lança do Inverno X3",
                bonus: 34,
                dano: "6d10+50",
                descricao: "Dano de Espaço ou Perfuração, deixa Congelando."
            },
            {
                nome: "PADRÃO - Manopla do Frio X3",
                bonus: 34,
                dano: "6d8+30 ",
                descricao: "Dano de Frio."
            },
            {
                nome: "PADRÃO - Lança do Inverno X3 Distância Média",
                bonus: 34,
                dano: "6d10+30",
                descricao: "Dano de Espaço ou Perfuração, deixa Congelando."
            },
            {
                nome: "REAÇÃO LIVRE - Curve-se ❄️",
                descricao: "Uma vez por rodada, quando um ser tenta usar uma ação hostil contra o Soberano, ele apenas o observa, realizando um teste de Intimidação oposto à Vontade do agressor. Se o Soberano vencer, o ser perde a ação que iria fazer, ficando Caído e Lento até se levantar, se curvando ao verdadeiro governante. Um ser que vença o teste oposto fica imune a esta habilidade até o fim da cena."
            },
            {
                nome: "LIVRE - Agarrão Gravitacional",
                bonus: 36,
                dano: "2d10+20",
                descricao: "Uma vez por turno, quando acertar um ataque com suas Manoplas, o Soberano pode tentar agarrar o alvo (1d10+36). Se passar, o Soberano o agarra e o levita no ar manipulando a gravidade ao redor do alvo, onde o mesmo fica voando a 9m do chão, mas ainda está agarrando pela própria gravidade e, no início de seus turnos, sofre 2d10+20 (32) pontos de dano de Impacto, enquanto é esmagado."
            },
            {
                nome: "LIVRE - Desmaterializar ❄️",
                bonus: 36,
                dano: "6d8+30",
                descricao: "Uma vez por turno, quando acertar um ataque com suas Manoplas, o Soberano pode tentar quebrar um item visível do alvo (1d10+36). Se passar, o Soberano ignora a RD do item e caso o mesmo chegue a 0 PV, é completamente desmaterializado, se tornando parte do Soberano."
            },
            {
                nome: "COMPLETA - Ataque Giratório",
                dano: "2d12+30 + 3d12",
                descricao: "O Soberano gira sua lança ao redor do seu corpo, acertando todos os seres e objetos em um raio de 9m. Estes sofrem 2d12+30 (44) pontos de dano de Perfuração mais 3d12 (21) pontos de dano de Frio (Reflexos DT 34 reduz ambos à metade)."
            },
            {
                nome: "COMPLETA - Mostrar Visão",
                dano: "10d6",
                descricao: "O Soberano faz com que uma pessoa em alcance extremo veja o mundo como ele vê. Apenas ter um pequeno vislumbre de quão pequeno a pessoa é comparada ao Espaço de tudo, faz ele sofrer 10d6 (40) pontos de dano Mental e fica Atordoado até o fim de seu próximo turno (Vontade DT 34 reduz o dano à metade e evita condição)."
            },
            {
                nome: "DUAS AÇÕES INJUSTAS",
                descricao: "Duas vezes por rodada, o Soberano pode realizar um ataque com suas Manoplas do Frio como uma ação injusta."
            },
            {
                nome: "INJUSTA - Investida Infernal",
                descricao: "O Soberano segura sua lança com seus dois braços e então prepara uma postura de avanço, olhando na direção do último ser que o atingiu. Quando outro ser lhe ataca, ele volta o olhar na direção deste novo ser. No início de seu próximo turno, o Soberano avança em uma linha reta de 18m na direção onde o ser está, realizando uma investida contra o alvo, e, se o ataque for um crítico, o alvo é empalado pela lança, ficando Agarrado e Sangrando, porém, o dano de Sangramento causado por esta condição ocorre no início de cada turno, ao invés de apenas no turno do alvo. Enquanto estiver agarrando alguém desta forma, o Soberano não pode realizar ataques com sua Lança do Inverno."
            },
            {
                nome: "MOVIMENTO - Congelar",
                descricao: "O Soberano encara um personagem em alcance curto e repentinamente, o ambiente ao redor do personagem começa a esfriar completamente, fazendo o ficar Congelando e Debilitado (Fortitude DT 34 evita Debilitado)."
            },
            {
                nome: "PADRÃO - Ciclone",
                dano: "3d4",
                descricao: "O Soberano dispara um vento forte em alcance curto, que faz com que um cilindro de 4,5m de raio de 9m de altura levante e empurre todos os seres presentes nele em uma distância de 3d4 * 1,5m em uma direção aleatória e sofram 1d6 (4) de dano de Impacto para cada 1,5m que percorreram e ficam Caídos (Reflexos DT 34 reduz a distância à metade)."
            },
            {
                nome: "PADRÃO - Cone de Gelo",
                dano: "8d10",
                descricao: "Uma rajada de um ar frio expande das mãos do Soberano, fazendo com que todos em um cone de 4,5m sofram 8d10 (48) pontos de dano de Frio e ficam Petrificados por uma rodada e Lentos após isso (Fortitude DT 34 reduz o dano à metade e fica Lento apenas por uma rodada)."
            },
            {
                nome: "COMPLETA - Zero Absoluto ❄️",
                dano: "10d12+50",
                descricao: "O Soberano encosta sua manopla em seu próprio peito e então retira um fragmento de frio tão forte que é capaz de congelar qualquer coisa que toca, e então, realiza um ataque em um alvo adjacente (1d10+34). Se acertar, o alvo sofre 10d12+50 (120) pontos de dano de Frio e fica Petrificado até o fim da cena (Fortitude DT 34 reduz o dano à metade e evita a condição). Um ser que chegue a 0 PV por este efeito vira uma estátua de gelo, morrendo instantaneamente."
            },
            {
                nome: "INJUSTA - Cometa Azul ❄️",
                dano: "10d12+50",
                descricao: "O Soberano levanta uma de suas mãos ao céu, e então, manifesta uma quantidade absurda de energia elemental ao alto. Todos em até 5 quilômetros conseguem ver enquanto um meteoro é formado em cima de suas cabeças. Enquanto estiver conjurando o poder, o Soberano sofre os efeitos de sustentação. No início de seu próximo turno, o Soberano finaliza sua conjuração e então, um cometa azul cai em direção a área designada, fazendo com que todos os seres na área sofram 10d12+50 (120) pontos de dano (metade Espaço, metade Impacto). Objetos na área sofrem o dano triplicado."
            },
            {
                nome: "INJUSTA - Empuxo",
                dano: "4d10",
                descricao: "O Soberano cria uma esfera eletromagnética em alcance Longo, que começa a se formar. Ela possui PV 50 e RD 20. Se, no inicio de seu próximo turno, a esfera ainda não tiver sido destruída, todos os seres que estiverem segurando itens em alcance longo devem fazer um teste de Força, se falharem, o item que estavam empunhando é puxado em direção a esfera, que fica preso até ela ser destruída. Este efeito se repete no inicio de cada rodada. Ao destruir a esfera, todos em alcance adjacente a ela sofrem 4d10 (24) pontos de dano Eletrizante e ficam Eletrificados até o fim de seu próximo turno."
            }
        ],
        habilidades: [
            {
                nome: "ABDICAR O SANGUE",
                descricao: "O Soberano do Inverno Infernal é a única coisa capaz de revelar a Verdade Absoluta da Aberração."
            },
            {
                nome: "ARMADURA CENTENÁRIA",
                descricao: "A armadura que segura os ventos da destruição não foi feita para proteger o Soberano, e sim para conter seu poder. Por isso, toda vez que sofre um ataque corpo a corpo, o ser que lhe atacou perde 10 PV, por conta das fagulhas de seu poderio saindo conforme o ataque. Um ser pode escolher fazer com que sua arma perca esses PV, ao invés dele. Além disso, três vezes por cena, o Soberano pode escolher elevar o resultado de um teste der resistência em um nível. Por fim, duas vezes por cena faz com que um teste de resistência seja automaticamente um crítico. Porém, ao usar qualquer uma dessas ações, o Soberano perde 1 de Defesa até o início de seu próximo turno."
            },
            {
                nome: "ASCENSÃO - CATACLISMA SEM FIM",
                descricao: "Quando fica Machucado, o Soberano libera de seu peito os ventos do cataclismo, que são espalhados não somente no campo de batalha, mas no mundo todo. Todos os seus deslocamentos aumentam em +6m e pode usar todas as habilidades com o símbolo ❄️ ao lado. Além disso, uma aura de frio absoluto paira ao seu redor. Toda a área em alcance Longo ao redor do Soberano é considerada um Ambiente Horripilante, que causa 10 pontos de dano Mental e Frio por rodada. Por fim, todos os lugares (incluindo o campo de batalha) do mundo são tomados por uma Tempestade (Stars RPG, página XX), enquanto o Soberano libera sua fúria ao redor de todas as pessoas que não se mostraram dignas. Os personagens participando da luta não irão sofrer os efeitos diretos por isso, porém, o Soberano é cruel, e mostra o número exato de todas as pessoas que estão morrendo por conta deste confronto. Cada jogador, no início de seus turnos deve jogar 1d10, ao fim da rodada, o mestre deve somar todos esses valores e multiplicar por 10. Essa é a quantidade de pessoas que estão morrendo ao redor do mundo, por tempestades, tsunamis, terremotos e outros efeitos climáticos brutais. A cada rodada a partir dessa, o número multiplicado se torna 100, 1000 e 10000 respectivamente. Se este valor chegar a até 1 bilhão de pessoas, a Aurora não consegue se proteger da quantidade de Caos no mundo, fazendo com que a Aurora se rompa, abrindo uma passagem direta com o Inexistente, causando o fim do mundo."
            },
            {
                nome: "LANÇA DO INVERNO",
                descricao: "A lança do Soberano do Inverno Infernal é uma longa haste de metal escurecido e gasto, com a ponta lascada e cega. As marcas de batalha cobrem todo o corpo da arma, agora corroído por ferrugem e manchas de sangue. Um símbolo com diversos anagramas de cubos e outros símbolos, gravado à base; emana um frio sombrio. Embora pareça inútil, a lança carrega o poder do próprio frio consigo. Esta é uma lança (corpo a corpo com 9m de alcance, duas mãos, Custo 50, 2d12 pontos de dano de Perfuração + 2d12 pontos de dano de Frio, crítico 8/+2d que também aumentam o dano de Frio, pode ser arremessada em alcance Médio, pesa 3 espaços) que fornece +3 em testes de ataque com ela e deixa qualquer alvo que sofra dano com ela Congelando. Qualquer ser com 5 ou mais de Força consegue segurar a arma com apenas uma mão. "
            },
            {
                nome: "PROFECIA ETERNA",
                descricao: "O Inverno Infernal vai acontecer, não importa quantas vezes impeçam-no. Por isso, o Soberano é incapaz de morrer, ao invés disso, quando chega a 0 PV, ele apenas se desfaz de sua ira, se dissipando e se reunindo novamente na Verdadeira Ilha do Inverno, iniciando a profecia novamente, e então, após 2d100 * 10 anos, ele retorna, recuperando todos seus PV e se curando de quaisquer efeitos negativos que lhe afetavam. Além disso, ele possui Cura Acelerada 25. Quando sua Verdade Absoluta for descoberta, o Soberano perde sua Cura Acelerada e a capacidade de se dissipar, assim, pode morrer ao chegar em 0 PV."
            }
        ]
    },
    //Soldade de aluguel
    {
        id: "soldado de aluguel",
        nome: "Soldado de Aluguel",
        vd: 60,
        categoria: "lacaio",
        elemento: "nenhum",
        tipo: "Pessoa",
        tamanho: "Médio",
        descricao: "Um combatente profissional, que trabalha para quem pagar mais. ",
        pv: 45,
        defesa: 11,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Corte e Impacto 5",
        testesResistencia: { fortitude: 4, reflexos: 5, vontade: 0 },
        sentidos: { iniciativa: 5, percepcao: 2},
        pericias: [
            {nome: "Furtividade", bonus:6},
            {nome: "Intimidação", bonus:4},
            {nome: "Prestidigitação", bonus:6}
        ],
        atributos: {
            forca: 3,
            destreza: 3,
            constituicao: 2,
            poder: 1,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Machete",
                bonus: 6,
                dano: "2d6+5",
                descricao: "Dano de Corte."
            },
            {
                nome: "PADRÃO - Fuzil de Assalto",
                bonus: 6,
                dano: "2d8+5",
                descricao: "Distância Média, dano Balístico."
            },
            {
                nome: "COMPLETA - Disparada em Investida",
                bonus: 6,
                dano: "2d8+5",
                descricao: "O soldado de aluguel pode se mover em algum lugar dentro de seu deslocamento e realizar dois ataques em um ser esteja adjacente no lugar que chegou. Se acertar ambos os ataques, faz com que o alvo fique fraco até o final de seu próximo turno (Fortitude DT 10 evita)."
            }
        ]
    },
    //Titã da Destruição
    {
        id: "tita",
        nome: "Titã da Destruição",
        vd: 220,
        categoria: "desafio",
        elemento: "realidade",
        tipo: "Anomalia",
        tamanho: "Enorme",
        descricao: "A maior versão que um Destruído pode alcançar, os Titãs são anomalias gigantescas com mais de quatro metros de altura, totalmente deformados pela Realidade, com uma massa corporal endurecida e musculosa, parecendo constantemente em dor, com veias saltadas em todo o seu corpo e com bocas totalmente desfiguradas, com diversas quilíferas e dentes que são capazes de permanentemente desfigurar um ser.",
        presencaCaotica: {danoMental: "8d6", dt: 11, nexIgnorar: 65},
        pv: 500,
        defesa: 16,
        deslocamento: "9m - 6q",
        resistencias: "Balístico, Impacto, Perfurante 10 e Realidade 20",
        vulnerabilidades: "Espaço",
        testesResistencia: { fortitude: 10, reflexos: 6, vontade: 2 },
        sentidos: { iniciativa: 3, percepcao: 2},
        atributos: {forca: 5,
            destreza: 2,
            constituicao: 4,
            poder: 4,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - Mordida X3",
                bonus: 16,
                dano: "4d10+25",
                descricao: "Dano de Perfuração"
            },
            {
                nome: "PADRÃO - Garras X3",
                bonus: 18,
                dano: "4d8+10",
                descricao: "Dano de Corte"
            },
            {
                nome: "LIVRE - Estraçalhar",
                dano: "4d12+10",
                descricao: "Se o Titã acertar crítico em um ser com a Mordida, ele estraçalha o alvo, que sofre 4d12+12 de dano de perfuração, fica sangrando até o fim da cena (Reflexos DT 16 reduz o dano pela metade e evita condição). Caso o alvo esteja Machucado e falhar, ele adquiri uma cicatriz permanente, reduzindo em 1 seu Carisma."
            },
            {
                nome: "MOVIMENTO - Espinhos Expostos",
                dano: "3d6",
                descricao: "O Titã faz com que espinhos fiquem ao redor de todo o seu corpo, fazendo com que qualquer ser que o ataque corpo a corpo sofra 3d6 de dano de Realidade até o final da sua próxima rodada."
            },
            {
                nome: "MOVIMENTO - Expelir Espinhos",
                dano: "4d6+10",
                descricao: "Se Espinhos Expostos estiver ativo, o Titã pode fazer com que os mesmos voem na direção de todos os seres em alcance curto, sofrendo 4d6+10 de dano Perfurante e fica sangrando (Reflexos DT 16 reduz a metade do dano e evita condição)."
            },
            {
                nome: "UMA AÇÃO INJUSTA",
                descricao: "Uma vez por rodada, o Titã pode atacar com suas Garras ou sua Mordida como uma ação injusta."
            }
        ],
        habilidades: [
            {
                nome:"SEDE DE SANGUE",
                descricao: "Se realizar um ataque contra um alvo Machucado ou Sangrando, o Titã adiciona +4d6 de dano de Realidade."
            }
        ]
    },
    //Vermellion
    {
        id: "vermellion",
        nome: "Vermellion",
        vd: 40,
        categoria: "comum",
        elemento: "alma",
        elementosComplementares: ["tempo", "poder"],
        tipo: "Anomalia",
        tamanho: "Média",
        presencaCaotica: {dt: 8, danoMental: "4d6", nexIgnorar: 30},
        descricao: "O desejo de satisfazer as necessidades carnais fazem parte da vida dos seres humanos desde os primórdios. As pessoas realizam os piores dos atos tudo por uma única noite de prazer e a Alma e o Tempo perceberam disso e decidiram montar anomalias capazes de se aproveitar destas pessoas, criando os Vermellions, ou Aparadores de Desejos.",
        pv: 120,
        defesa: 10,
        deslocamento: "9m - 6q",
        resistencias: "Físico 5, Alma e Tempo 10",
        testesResistencia: { fortitude: -2, reflexos: 2, vontade: 6 },
        sentidos: { iniciativa: 4, percepcao: 3, outros: "Percepção às Cegas, Visão no Escuro"},
        pericias: [
            {nome: "Atuação", bonus:7},
            {nome: "Diplomacia", bonus:7},
            {nome: "Enganação", bonus:7},
            {nome: "Intimidação", bonus:7}
        ],
        atributos: {forca: 0,
            destreza: 2,
            constituicao: 0,
            poder: 2,
            inteligencia: 0,
            sabedoria: 0,
            carisma: 3
        },
        acoes: [
            {
                nome: "PADRÃO - Cuspir Vermes",
                bonus: 8,
                dano: "2d8+5",
                descricao: "Dano de Tempo"
            },
            {
                nome: "LIVRE - Comandar",
                descricao: "Vermellion pode ordenar qualquer personagem que esteja em um transe com ela, que deve fazer um teste de Vontade oposto ao de Diplomacia de Vermellion, se falhar, tem seu turno controlado pela anomalia."
            },
            {
                nome: "PADRÃO - Sugar Energia Potencial",
                dano: "3d8",
                descricao: "Vermellion busca se fortalecer retirando a energia potencial de seus alvos, usando em um alvo adjacente. Se o alvo estiver em um transe, ele fica Exausto e reduz sua expectativa de vida em 1d4+1 anos e Vermellion recupera 1d8 PV para cada ano perdido. Se o alvo não estiver em transe, sofre 3d8 de dano de Alma e fica Abalado (em ambos os casos, Fortitude DT 10 reduz os efeitos numéricos pela metade e anula condição)."
            }
        ],
        habilidades: [
            {
                nome:"ESCONDER APARÊNCIAS",
                descricao: "Vermellion tem a aparência de uma pessoa extremamente linda e chamativa para todos. Ela recebe vantagem em testes que envolvam o atributo de Carisma. Adicionalmente, uma vez por cena, pode automaticamente passar em um teste que envolva seu alvo e todas as pessoas que possam a achar atraente recebem -2 em testes de ataque e testes de resistência contra Vermellion."
            },
            {
                nome:"TRANSE DO DESEJO",
                descricao: "Quando uma pessoa tem contato prolongado com Vermellion, começa a ter desejos por ela, sejam carnais ou platônicos. A pessoa deve fazer um teste de Vontade (DT 15) ou entrara no transe, ficando obcecado com Vermellion. Enquanto o alvo estiver no transe, ele não pode realizar ações ofensivas contra Vermellion e também tentará a defender em quaisquer situações hostis da melhor forma que poder."
            },
            {
                nome:"VERDADE ABSOLUTA",
                descricao: "A principal arma de Vermellion é o isolamento emocional e a manipulação do desejo, fazendo a vítima esquecer sua vida anterior. No entanto, o que Vermellion não pode apagar são os laços verdadeiros que o alvo teve antes de conhecê-lo. Para achar a Verdade, alguém próximo à vítima precisa fazê-la se lembrar de um amor sincero – seja romântico, familiar ou fraternal. Fotografias antigas, cartas, memórias de infância ou mesmo uma música significativa podem quebrar a ilusão e revelar a verdadeira forma da anomalia. Em termos mecânicos, fazer isso é considerado um Teste Estendido que os personagens tem de chegar a até sete sucessos contra a DT 12. Os testes variam em testes de Diplomacia, para conversas sobre o passado, Atuação para musicas favoritas ou até mesmo Investigação mostrando as mudanças de comportamento do alvo. Uma vez que foi descoberto, Vermellion tentará de todas as formas matar o seu alvo para finalizar o que começou e o alvo sairá do transe."
            }
        ]
    },
    //Template
    {
        id: "",
        nome: "",
        vd: 20,
        categoria: "",
        elemento: "",
        elementosComplementares: [""],
        presencaCaotica: {dt: 8, 
            danoMental: "4d6", 
            nexIgnorar: 0},
        tipo: "", tamanho: "",
        descricao: "",
        descricaoLonga: "",
        imagem: "assets/ameacas/template.png",
        verdadeAbsoluta: "",
        pv: 20, defesa: 9,
        deslocamento: "9m - 6q",
        resistencias: "",
        vulnerabilidades: "",
        imunidades: "",
        testesResistencia: { fortitude: 4, reflexos: 5, 
            vontade: -1 },
        sentidos: { iniciativa: 5, percepcao: 1},
        pericias: [
            {nome: "Furtividade", bonus:5},
            {nome: "Intimidação", bonus:2},
            {nome: "Prestidigitação", bonus:5}
        ],
        atributos: {forca: 2,
            destreza: 2,
            constituicao: 1,
            poder: 0,
            inteligencia: -1,
            sabedoria: -1,
            carisma: 0
        },
        acoes: [
            {
                nome: "PADRÃO - ",
                bonus: 5, dano: "", danoCritico: "",
                tipoDano: "", critico: "", alcance: "",
                descricao: ""
            },
            {
                nome: "PADRÃO - ",
                bonus: 5, dano: "", danoCritico: "",
                tipoDano: "", critico: "", alcance: "",
                descricao: ""
            },
            {
                nome: "PADRÃO - ",
                bonus: 5, dano: "", danoCritico: "",
                tipoDano: "", critico: "", alcance: "",
                descricao: ""
            },
            {
                nome: "PADRÃO - ",
                bonus: 5, dano: "", danoCritico: "",
                tipoDano: "", critico: "", alcance: "",
                descricao: ""
            },
        ],
        habilidades: [
            {
                nome:"",
                descricao: ""
            },
            {
                nome:"",
                descricao: ""
            },
            {
                nome:"",
                descricao: ""
            },
            {
                nome:"",
                descricao: ""
            },
        ]
    },
];
