// =========================================
// CRIACAO-PODERES.JS — assistente de criação de poderes
// =========================================
//
// Reaproveita: dice.js (mountToast/escapeHtml), elementos.js (elementos e
// cores), modal.css (tabela consultável), e o padrão de seções
// recolhíveis (data-section-toggle) já usado em ficha.js.

let state = {
    conceito: "",
    descricaoNarrativa: "",
    nivel: 0,

    alvoArea: {
        modo: null, // "escolhidos" | "numerado" | "area"
        escolhidos: { alcance: null, extraEscolha: false },
        numerado: { tipo: null, quantidade: 2 }, // tipo: "unico" | "self" | "multiplo"
        area: { tipo: null, metros: 3, espessura: 3 }, // tipo: "cuboEsfera" | "cone" | "linha"
        limitacao: 0
    },

    elemento: null,
    afinidade: 0,

    execucao: null,

    resistencia: { pericia: null, outraPericia: "", tipo: null, comArma: false },

    alcance: null,
    duracao: null,

    efeitos: [],

    nome: "",
    descricaoFinal: ""
};

let proximoEfeitoId = 1;


// =========================================
// CÁLCULO DE PONTOS
// =========================================

function calcularCustoEfeito(ef) {
    const n = state.nivel;

    if (ef.categoria === "bonus") {
        const row = TABELA_BONUS.find(r => r.key === ef.tipo);
        return getValorTabela(row, n) ?? 0;
    }
    if (ef.categoria === "penalidade") {
        const row = TABELA_PENALIDADES.find(r => r.key === ef.tipo);
        let v = getValorTabela(row, n) ?? 0;
        if (ef.periciaReduzida) v = arredondarParaCima(v / 3);
        return v;
    }
    if (ef.categoria === "cura") {
        // Custo é sempre os pontos que o jogador decide gastar (15 por
        // padrão, mínimo 5) — não vem da tabela. A tabela só indica o
        // valor médio de cura obtido gastando exatamente 15 pontos.
        return Math.max(5, Number(ef.pontosGastos) || 15);
    }
    if (ef.categoria === "dano") {
        const gasto = Math.max(5, Number(ef.pontosGastos) || 15);
        const extra = (ef.tipoDano === "outro") ? 1 : 0;
        return gasto + extra;
    }
    if (ef.categoria === "condicao") {
        // "Condições": só uma condição é escolhida da lista — sem opção
        // de +50% por mais duas (essa regra é exclusiva de Recuperar
        // Condição, ver abaixo).
        const row = TABELA_CONDICOES[ef.gravidade];
        return getValorTabela(row, n) ?? 0;
    }
    if (ef.categoria === "recuperarCondicao") {
        const row = TABELA_RECUPERAR_CONDICAO[ef.gravidade];
        let v = getValorTabela(row, n) ?? 0;
        if (ef.maisDuas) v += arredondarParaCima(v * 0.5);
        return v;
    }
    return 0;
}

// Valor médio de cura/dano resultante do tanto que o jogador decidiu
// gastar (cada 2 pontos de diferença dos 15 base = 10% de variação).
function calcularValorMedioEfeito(ef) {
    const n = state.nivel;
    const tabela = ef.categoria === "cura" ? TABELA_CURA : ef.categoria === "dano" ? TABELA_DANO : null;
    if (!tabela) return null;

    const base = getValorTabela(tabela, n);
    if (base === null) return null;

    const gasto = Math.max(5, Number(ef.pontosGastos) || 15);
    const passos = (gasto - 15) / 2;
    return Math.round(base * (1 + 0.10 * passos));
}

function calcularPontos() {
    const n = state.nivel;
    const itens = [];
    const avisos = [];
    let percentualEfeitos = 0;

    // -------- Alvo / Área --------
    const aa = state.alvoArea;

    if (aa.modo === "escolhidos" && aa.escolhidos.alcance) {
        const custo = ALVO_ESCOLHIDOS_CUSTOS[aa.escolhidos.alcance];
        itens.push({ label: `Alvos Escolhidos (${aa.escolhidos.alcance})`, valor: custo });
        percentualEfeitos += 50;
        if (aa.escolhidos.extraEscolha) percentualEfeitos += 50;
        avisos.push("⚠️ \"Alvos Escolhidos\" usa nomes de alcance (Curto/Médio/Longo/Extremo) só pra definir o custo — o Alcance real do poder ainda é escolhido separado no Passo 7. O guia não deixa claro se isso é intencional; regra preservada como está escrita.");
    } else if (aa.modo === "numerado") {
        if (aa.numerado.tipo === "self") {
            itens.push({ label: "Alvo: você mesmo", valor: -2 });
        } else if (aa.numerado.tipo === "multiplo") {
            const qtd = Math.max(2, Number(aa.numerado.quantidade) || 2);
            const pct = computeAlvoNumeradoPercentual(qtd);
            percentualEfeitos += pct;
            itens.push({ label: `Múltiplos alvos (${qtd}) — efeitos +${pct}%`, valor: 0 });
        }
    } else if (aa.modo === "area") {
        if (aa.area.tipo === "cuboEsfera") {
            const m = Number(aa.area.metros) || 3;
            const pct = 20 * arredondarParaCima(m / 3);
            percentualEfeitos += pct;
            itens.push({ label: `Área cubo/esfera (${m}m) — efeitos +${pct}%`, valor: 0 });
        } else if (aa.area.tipo === "cone") {
            const m = Number(aa.area.metros) || 4.5;
            const pct = 20 * arredondarParaCima(m / 4.5);
            percentualEfeitos += pct;
            itens.push({ label: `Área cone (${m}m) — efeitos +${pct}%`, valor: 0 });
        } else if (aa.area.tipo === "linha") {
            const esp = Number(aa.area.espessura) || 3;
            const custoEsp = 2 * arredondarParaCima(esp / 3);
            itens.push({ label: `Linha — espessura ${esp}m`, valor: custoEsp });
        }
    }

    if (aa.limitacao) {
        itens.push({ label: "Limitação de alvo", valor: aa.limitacao });
    }

    // -------- Elemento --------
    if (state.elemento === "primordial") {
        const custo = 3 * n;
        itens.push({ label: "Elemento Primordial", valor: custo });
    } else if (state.elemento && state.afinidade) {
        itens.push({ label: `Afinidade com ${ELEMENT_LABELS[state.elemento] || state.elemento}`, valor: -Number(state.afinidade) });
    }

    // -------- Execução --------
    if (state.execucao) {
        const ex = TABELA_EXECUCAO[state.execucao];
        itens.push({ label: `Execução: ${ex.label}`, valor: ex.custo });
    }

    // -------- Resistência --------
    if (state.resistencia.pericia === "outra" && state.resistencia.outraPericia) {
        itens.push({ label: `Perícia de resistência: ${state.resistencia.outraPericia} (fora do padrão)`, valor: -3 });
        avisos.push("⚠️ Requer aprovação do mestre.");
    }
    if (state.resistencia.tipo) {
        const rt = TABELA_RESISTENCIA_TIPO[state.resistencia.tipo];
        const custo = (state.resistencia.tipo === "testeAtaque" && state.resistencia.comArma) ? rt.custoComArma : rt.custo;
        itens.push({ label: `Resistência: ${rt.label}`, valor: custo });
    }

    // -------- Alcance --------
    let custoAlcanceBase = 0;
    if (state.alcance) {
        const tabela = TABELA_ALCANCE[state.alcance];
        custoAlcanceBase = getValorTabela(tabela, n) ?? 0;
        const dobrar = aa.modo === "area" && aa.area.tipo === "linha";
        const valorFinal = dobrar ? custoAlcanceBase * 2 : custoAlcanceBase;
        itens.push({ label: `Alcance: ${tabela.label}${dobrar ? " (dobrado — linha)" : ""}`, valor: valorFinal });
    }

    // -------- Duração --------
    if (state.duracao) {
        const tabela = TABELA_DURACAO[state.duracao];
        const v = getValorTabela(tabela, n) ?? 0;
        itens.push({ label: `Duração: ${tabela.label}`, valor: v });
    }

    // -------- Efeitos --------
    let efeitosBase = 0;
    let descontoSecundario = 0;

    state.efeitos.forEach(ef => {
        const custo = calcularCustoEfeito(ef);
        if (ef.secundario) {
            const limite = Math.floor(efeitosBase / 3);
            descontoSecundario += Math.max(0, Math.min(custo, limite));
        } else {
            efeitosBase += custo;
        }
    });

    if (efeitosBase !== 0) {
        const efeitosAjustado = percentualEfeitos > 0
            ? arredondarParaCima(efeitosBase * (1 + percentualEfeitos / 100))
            : efeitosBase;
        itens.push({ label: `Efeitos${percentualEfeitos ? ` (+${percentualEfeitos}%)` : ""}`, valor: efeitosAjustado });
    }
    if (descontoSecundario > 0) {
        itens.push({ label: "Efeito(s) secundário(s)", valor: -descontoSecundario });
    }

    const gastos = itens.filter(i => i.valor > 0).reduce((a, b) => a + b.valor, 0);
    const recebidos = itens.filter(i => i.valor < 0).reduce((a, b) => a + Math.abs(b.valor), 0);
    const saldo = 30 + recebidos - gastos;

    return { itens, gastos, recebidos, saldo, avisos };
}


// =========================================
// VALIDAÇÃO
// =========================================

function validar() {
    const problemas = [];
    const avisosGm = [];

    if (state.execucao === "reacao" || state.execucao === "reacaoLivre") {
        if (state.duracao && state.duracao !== "instantanea") {
            problemas.push("Reação não pode ter duração diferente de Instantânea.");
        }
    }
    if (state.resistencia.tipo === "testeAtaque" && state.alcance === "ilimitado") {
        problemas.push("Teste de Ataque não pode ser usado com alcance Ilimitado.");
    }
    if (state.resistencia.tipo === "metade") {
        const temSoDano = state.efeitos.length > 0 && state.efeitos.every(e => e.categoria === "dano");
        if (!temSoDano) problemas.push("Reduz à Metade só pode ser usado em poderes com apenas efeitos de dano.");
    }
    if (state.resistencia.tipo === "semResistencia") {
        const temNocivaFatal = state.efeitos.some(e => (e.categoria === "condicao") && (e.gravidade === "nocivas" || e.gravidade === "fatais"));
        if (temNocivaFatal) problemas.push("Sem Resistência não pode ser usado com condições Nocivas ou Fatais.");
    }
    if (state.duracao === "permanente") {
        const soCondicao = state.efeitos.length > 0 && state.efeitos.every(e => e.categoria === "condicao");
        if (!soCondicao) problemas.push("Duração Permanente só permite efeitos de Condição.");
    }
    if (state.alcance) {
        const v = getValorTabela(TABELA_ALCANCE[state.alcance], state.nivel);
        if (v === null) problemas.push(`Alcance "${TABELA_ALCANCE[state.alcance].label}" não está disponível no nível atual.`);
    }
    if (state.duracao) {
        const v = getValorTabela(TABELA_DURACAO[state.duracao], state.nivel);
        if (v === null) problemas.push(`Duração "${TABELA_DURACAO[state.duracao].label}" não está disponível no nível atual.`);
    }
    if (state.alcance === "ilimitado" && !(state.alvoArea.modo === "numerado" && (state.alvoArea.numerado.tipo === "unico" || state.alvoArea.numerado.tipo === "self"))) {
        avisosGm.push("Alcance Ilimitado é exclusivo de poderes com alvo único ou alvos escolhidos — confira se o Alvo/Área selecionado se qualifica.");
    }
    if (state.resistencia.pericia === "outra") {
        avisosGm.push("Perícia de resistência fora de Fortitude/Reflexos/Vontade requer aprovação do mestre.");
    }

    return { problemas, avisosGm };
}


// =========================================
// UTIL DE RENDER
// =========================================

function opcaoBtn(id, label, valor, ativo, disabled) {
    const valorTxt = valor === null || valor === undefined ? "" : `<span class="cp-opcao-valor">${valor >= 0 ? "+" : ""}${valor} pts</span>`;
    return `<button type="button" class="cp-opcao-btn${ativo ? " active" : ""}" data-id="${id}" ${disabled ? "disabled" : ""}>${escapeHtml(label)}${valorTxt}</button>`;
}


// =========================================
// PASSO 2 — NÍVEL
// =========================================

function renderNivel() {
    const grid = document.getElementById("cp-nivel-grid");
    grid.innerHTML = NIVEL_LABELS.map((label, i) =>
        `<button type="button" class="cp-nivel-btn${state.nivel === i ? " active" : ""}" data-nivel="${i}">${label}</button>`
    ).join("");

    grid.querySelectorAll(".cp-nivel-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            state.nivel = Number(btn.dataset.nivel);
            renderTudo();
        });
    });
}


// =========================================
// PASSO 3 — ALVO / ÁREA
// =========================================

function renderAlvoArea() {
    const el = document.getElementById("cp-alvo-content");

    const modos = [
        ["escolhidos", "Alvos Escolhidos"],
        ["numerado", "Alvos Numerados"],
        ["area", "Área"]
    ];

    let subHtml = "";

    if (state.alvoArea.modo === "escolhidos") {
        subHtml = `
            <div class="cp-sub-campos">
                <label>Alcance (define o custo)
                    <select id="cp-escolhidos-alcance">
                        <option value="">Selecione</option>
                        ${Object.entries(ALVO_ESCOLHIDOS_CUSTOS).map(([k, v]) => `<option value="${k}" ${state.alvoArea.escolhidos.alcance === k ? "selected" : ""}>${k[0].toUpperCase() + k.slice(1)} (${v} pts)</option>`).join("")}
                    </select>
                </label>
            </div>
            <label style="display:flex; align-items:center; gap:8px; font-size:13px; color:#999;">
                <input type="checkbox" id="cp-escolhidos-extra" ${state.alvoArea.escolhidos.extraEscolha ? "checked" : ""}>
                +50% adicional para escolher quem recebe efeitos positivos/negativos
            </label>
            <p class="cp-nota">Todos os efeitos custam +50% (ou +100% com a opção acima).</p>
        `;
    } else if (state.alvoArea.modo === "numerado") {
        const tipos = [["unico", "Um alvo (0 pts)"], ["self", "Você mesmo (-2 pts)"], ["multiplo", "Múltiplos alvos"]];
        subHtml = `
            <div class="cp-opcoes">
                ${tipos.map(([k, l]) => `<button type="button" class="cp-opcao-btn${state.alvoArea.numerado.tipo === k ? " active" : ""}" data-numerado="${k}">${l}</button>`).join("")}
            </div>
            ${state.alvoArea.numerado.tipo === "multiplo" ? `
                <div class="cp-sub-campos">
                    <label>Quantidade de alvos
                        <input type="number" id="cp-numerado-qtd" min="2" value="${state.alvoArea.numerado.quantidade}">
                    </label>
                </div>
                <p class="cp-nota">+10% no custo dos efeitos por alvo (até 5); acima disso, +25% a cada vez que a quantidade dobra a partir de 5 (arredondado pra cima). 6 alvos tem o mesmo custo de 10.</p>
            ` : ""}
        `;
    } else if (state.alvoArea.modo === "area") {
        const tipos = [["cuboEsfera", "Cubo/Esfera"], ["cone", "Cone"], ["linha", "Linha"]];
        subHtml = `
            <div class="cp-opcoes">
                ${tipos.map(([k, l]) => `<button type="button" class="cp-opcao-btn${state.alvoArea.area.tipo === k ? " active" : ""}" data-area="${k}">${l}</button>`).join("")}
            </div>
            ${state.alvoArea.area.tipo === "cuboEsfera" ? `
                <div class="cp-sub-campos">
                    <label>Lado/raio (m)
                        <input type="number" id="cp-area-metros" min="3" step="3" value="${state.alvoArea.area.metros}">
                    </label>
                </div>
                <p class="cp-nota">+20% no custo dos efeitos a cada 3m.</p>
            ` : ""}
            ${state.alvoArea.area.tipo === "cone" ? `
                <div class="cp-sub-campos">
                    <label>Alcance do cone (m)
                        <input type="number" id="cp-area-metros" min="4.5" step="4.5" value="${state.alvoArea.area.metros}">
                    </label>
                </div>
                <p class="cp-nota">+20% no custo dos efeitos a cada 4,5m.</p>
            ` : ""}
            ${state.alvoArea.area.tipo === "linha" ? `
                <div class="cp-sub-campos">
                    <label>Espessura (m)
                        <input type="number" id="cp-area-espessura" min="3" step="3" value="${state.alvoArea.area.espessura}">
                    </label>
                </div>
                <p class="cp-nota">O custo do Alcance (Passo 7) dobra, e soma-se +2 pontos a cada 3m de espessura.</p>
            ` : ""}
        `;
    }

    el.innerHTML = `
        <div class="cp-opcoes">
            ${modos.map(([k, l]) => `<button type="button" class="cp-opcao-btn${state.alvoArea.modo === k ? " active" : ""}" data-modo="${k}">${l}</button>`).join("")}
        </div>
        ${subHtml}
        <div class="cp-sub-campos" style="margin-top:20px;">
            <label>Limitação do alvo (opcional — decisão do mestre)
                <select id="cp-limitacao">
                    ${[-3, -2, -1, 0, 1, 2, 3].map(v => `<option value="${v}" ${state.alvoArea.limitacao === v ? "selected" : ""}>${v > 0 ? "+" : ""}${v}</option>`).join("")}
                </select>
            </label>
        </div>
    `;

    el.querySelectorAll("[data-modo]").forEach(btn => {
        btn.addEventListener("click", () => {
            state.alvoArea.modo = state.alvoArea.modo === btn.dataset.modo ? null : btn.dataset.modo;
            renderTudo();
        });
    });
    el.querySelectorAll("[data-numerado]").forEach(btn => {
        btn.addEventListener("click", () => {
            state.alvoArea.numerado.tipo = btn.dataset.numerado;
            renderTudo();
        });
    });
    el.querySelectorAll("[data-area]").forEach(btn => {
        btn.addEventListener("click", () => {
            state.alvoArea.area.tipo = btn.dataset.area;
            renderTudo();
        });
    });

    const escolhidosSel = document.getElementById("cp-escolhidos-alcance");
    if (escolhidosSel) escolhidosSel.addEventListener("change", (e) => { state.alvoArea.escolhidos.alcance = e.target.value || null; renderTudo(); });

    const escolhidosExtra = document.getElementById("cp-escolhidos-extra");
    if (escolhidosExtra) escolhidosExtra.addEventListener("change", (e) => { state.alvoArea.escolhidos.extraEscolha = e.target.checked; renderTudo(); });

    const numeradoQtd = document.getElementById("cp-numerado-qtd");
    if (numeradoQtd) numeradoQtd.addEventListener("input", (e) => { state.alvoArea.numerado.quantidade = Number(e.target.value) || 2; atualizarPontos(); });

    const areaMetros = document.getElementById("cp-area-metros");
    if (areaMetros) areaMetros.addEventListener("input", (e) => { state.alvoArea.area.metros = Number(e.target.value) || 0; atualizarPontos(); });

    const areaEspessura = document.getElementById("cp-area-espessura");
    if (areaEspessura) areaEspessura.addEventListener("input", (e) => { state.alvoArea.area.espessura = Number(e.target.value) || 0; atualizarPontos(); });

    document.getElementById("cp-limitacao").addEventListener("change", (e) => { state.alvoArea.limitacao = Number(e.target.value); renderTudo(); });
}


// =========================================
// PASSO 4 — ELEMENTO
// =========================================

function renderElemento() {
    const el = document.getElementById("cp-elemento-content");
    const elementosValidos = Object.keys(ELEMENT_LABELS).filter(k => k !== "nenhum");

    el.innerHTML = `
        <div class="cp-sub-campos">
            <label>Elemento
                <select id="cp-elemento-select">
                    <option value="">Selecione</option>
                    ${elementosValidos.map(k => `<option value="${k}" ${state.elemento === k ? "selected" : ""}>${ELEMENT_LABELS[k]}</option>`).join("")}
                </select>
            </label>
            ${state.elemento && state.elemento !== "primordial" ? `
                <label>Afinidade com ${escapeHtml(ELEMENT_LABELS[state.elemento])}
                    <input type="number" id="cp-afinidade" min="0" value="${state.afinidade}">
                </label>
            ` : ""}
        </div>
        ${state.elemento === "primordial" ? `<p class="cp-nota">Elemento Primordial custa +3 pontos por nível de estrela do poder (nível atual: ${state.nivel} × 3 = ${3 * state.nivel} pts).</p>` : ""}
        ${state.elemento && state.elemento !== "primordial" ? `<p class="cp-nota">O poder recebe pontos iguais à sua afinidade com esse elemento.</p>` : ""}
    `;

    document.getElementById("cp-elemento-select").addEventListener("change", (e) => {
        state.elemento = e.target.value || null;
        renderTudo();
    });

    const afinidadeInput = document.getElementById("cp-afinidade");
    if (afinidadeInput) afinidadeInput.addEventListener("input", (e) => { state.afinidade = Number(e.target.value) || 0; atualizarPontos(); });
}


// =========================================
// PASSO 5 — EXECUÇÃO
// =========================================

function renderExecucao() {
    const el = document.getElementById("cp-execucao-content");
    el.innerHTML = `
        <div class="cp-opcoes">
            ${Object.entries(TABELA_EXECUCAO).map(([k, v]) => opcaoBtn(k, v.label, v.custo, state.execucao === k)).join("")}
        </div>
        ${state.execucao && TABELA_EXECUCAO[state.execucao].nota ? `<p class="cp-nota">${escapeHtml(TABELA_EXECUCAO[state.execucao].nota)}</p>` : ""}
    `;
    el.querySelectorAll("[data-id]").forEach(btn => {
        btn.addEventListener("click", () => {
            state.execucao = state.execucao === btn.dataset.id ? null : btn.dataset.id;
            if (state.execucao === "reacao" || state.execucao === "reacaoLivre") {
                state.duracao = "instantanea";
            }
            renderTudo();
        });
    });
}


// =========================================
// PASSO 6 — RESISTÊNCIA
// =========================================

function renderResistencia() {
    const el = document.getElementById("cp-resistencia-content");
    const periciasPadrao = [["fortitude", "Fortitude"], ["reflexos", "Reflexos"], ["vontade", "Vontade"], ["outra", "Outra (mestre aprova)"]];

    el.innerHTML = `
        <p class="cp-label">Perícia de resistência</p>
        <div class="cp-opcoes">
            ${periciasPadrao.map(([k, l]) => `<button type="button" class="cp-opcao-btn${state.resistencia.pericia === k ? " active" : ""}" data-pericia="${k}">${l}</button>`).join("")}
        </div>
        ${state.resistencia.pericia === "outra" ? `
            <div class="cp-sub-campos">
                <label>Qual perícia? (ex: Atletismo, Acrobacia, Intuição, Luta, Percepção)
                    <input type="text" id="cp-outra-pericia" value="${escapeHtml(state.resistencia.outraPericia)}">
                </label>
            </div>
            <p class="cp-aviso-inline">⚠️ Requer aprovação do mestre. Custo: -3 pontos.</p>
        ` : ""}

        <p class="cp-label" style="margin-top:22px;">Tipo de resistência</p>
        <div class="cp-opcoes">
            ${Object.entries(TABELA_RESISTENCIA_TIPO).map(([k, v]) => opcaoBtn(k, v.label, k === "testeAtaque" && state.resistencia.comArma ? v.custoComArma : v.custo, state.resistencia.tipo === k)).join("")}
        </div>
        ${state.resistencia.tipo === "testeAtaque" ? `
            <label style="display:flex; align-items:center; gap:8px; font-size:13px; color:#999; margin-top:10px;">
                <input type="checkbox" id="cp-resist-arma" ${state.resistencia.comArma ? "checked" : ""}>
                Adiciona dano da arma empunhada (custo cai de +5 para +1)
            </label>
        ` : ""}
        ${state.resistencia.tipo ? `<p class="cp-nota">${escapeHtml(TABELA_RESISTENCIA_TIPO[state.resistencia.tipo].nota || "")}</p>` : ""}
        <p class="cp-nota">Poderes só positivos ou de alcance Pessoal podem não ter resistência sem gastar pontos, por decisão do conjurador (não precisa escolher "Sem Resistência" nesse caso).</p>
    `;

    el.querySelectorAll("[data-pericia]").forEach(btn => {
        btn.addEventListener("click", () => {
            state.resistencia.pericia = state.resistencia.pericia === btn.dataset.pericia ? null : btn.dataset.pericia;
            renderTudo();
        });
    });
    el.querySelectorAll("[data-id]").forEach(btn => {
        btn.addEventListener("click", () => {
            state.resistencia.tipo = state.resistencia.tipo === btn.dataset.id ? null : btn.dataset.id;
            renderTudo();
        });
    });
    const outraInput = document.getElementById("cp-outra-pericia");
    if (outraInput) outraInput.addEventListener("input", (e) => { state.resistencia.outraPericia = e.target.value; });

    const armaCheck = document.getElementById("cp-resist-arma");
    if (armaCheck) armaCheck.addEventListener("change", (e) => { state.resistencia.comArma = e.target.checked; renderTudo(); });
}


// =========================================
// PASSO 7 — ALCANCE
// =========================================

function renderAlcance() {
    const el = document.getElementById("cp-alcance-content");
    el.innerHTML = `
        <div class="cp-opcoes">
            ${Object.entries(TABELA_ALCANCE).map(([k, v]) => {
                const valor = getValorTabela(v, state.nivel);
                return opcaoBtn(k, v.label, valor, state.alcance === k, valor === null);
            }).join("")}
        </div>
        <button type="button" class="cp-tabela-link" data-tabela="alcance">Consultar tabela completa</button>
    `;
    el.querySelectorAll("[data-id]").forEach(btn => {
        btn.addEventListener("click", () => {
            state.alcance = state.alcance === btn.dataset.id ? null : btn.dataset.id;
            renderTudo();
        });
    });
    el.querySelector("[data-tabela]").addEventListener("click", () => abrirTabela("alcance"));
}


// =========================================
// PASSO 8 — DURAÇÃO
// =========================================

function renderDuracao() {
    const el = document.getElementById("cp-duracao-content");
    const travadaEmInstantanea = state.execucao === "reacao" || state.execucao === "reacaoLivre";

    el.innerHTML = `
        <div class="cp-opcoes">
            ${Object.entries(TABELA_DURACAO).map(([k, v]) => {
                const valor = getValorTabela(v, state.nivel);
                const disabled = valor === null || (travadaEmInstantanea && k !== "instantanea");
                return opcaoBtn(k, v.label, valor, state.duracao === k, disabled);
            }).join("")}
        </div>
        ${travadaEmInstantanea ? `<p class="cp-aviso-inline">Execução por Reação obriga duração Instantânea.</p>` : ""}
        <button type="button" class="cp-tabela-link" data-tabela="duracao">Consultar tabela completa</button>
    `;
    el.querySelectorAll("[data-id]").forEach(btn => {
        btn.addEventListener("click", () => {
            if (btn.disabled) return;
            state.duracao = state.duracao === btn.dataset.id ? null : btn.dataset.id;
            renderTudo();
        });
    });
    el.querySelector("[data-tabela]").addEventListener("click", () => abrirTabela("duracao"));
}


// =========================================
// PASSO 9 — EFEITOS
// =========================================

const EFEITO_CATEGORIAS = {
    bonus: "Bônus",
    penalidade: "Penalidade",
    cura: "Cura",
    dano: "Dano",
    condicao: "Condição",
    recuperarCondicao: "Recuperar Condição"
};

function renderEfeitos() {
    const list = document.getElementById("cp-efeitos-list");

    if (state.efeitos.length === 0) {
        list.innerHTML = `<p class="empty-state">Nenhum efeito adicionado ainda.</p>`;
        return;
    }

    list.innerHTML = state.efeitos.map(ef => renderEfeitoCard(ef)).join("");

    list.querySelectorAll(".cp-efeito-card").forEach(card => {
        const id = Number(card.dataset.id);
        const ef = state.efeitos.find(e => e.id === id);

        card.querySelector(".cp-efeito-categoria")?.addEventListener("change", (e) => {
            ef.categoria = e.target.value;
            ef.tipo = null;
            renderTudo();
        });
        card.querySelector(".cp-efeito-remove").addEventListener("click", () => {
            state.efeitos = state.efeitos.filter(e => e.id !== id);
            renderTudo();
        });
        card.querySelector(".cp-efeito-secundario")?.addEventListener("change", (e) => {
            ef.secundario = e.target.checked;
            renderTudo();
        });

        card.querySelectorAll("[data-campo]").forEach(input => {
            const evt = input.tagName === "SELECT" || input.type === "checkbox" ? "change" : "input";
            input.addEventListener(evt, (e) => {
                const campo = input.dataset.campo;
                ef[campo] = input.type === "checkbox" ? e.target.checked : e.target.value;

                if (["categoria", "tipo", "gravidade", "tipoDano"].includes(campo)) {
                    renderTudo();
                } else if (campo === "pontosGastos") {
                    // atualiza só este card (sem perder o foco do campo)
                    const pontosEl = card.querySelector(".cp-efeito-pontos");
                    const notaEl = card.querySelector(".cp-valor-medio");
                    if (pontosEl) {
                        const pts = calcularCustoEfeito(ef);
                        pontosEl.textContent = `${pts >= 0 ? "+" : ""}${pts} pts`;
                    }
                    if (notaEl) notaEl.textContent = calcularValorMedioEfeito(ef) ?? "indisponível neste nível";
                    atualizarPontos();
                } else {
                    atualizarPontos();
                }
            });
        });

        card.querySelectorAll("[data-condicao]").forEach(check => {
            check.addEventListener("change", (e) => {
                if (!ef.condicoes) ef.condicoes = [];
                const nomeCondicao = check.dataset.condicao;
                const limite = ef.maisDuas ? 5 : 3;

                if (e.target.checked) {
                    if (ef.condicoes.length >= limite) {
                        e.target.checked = false;
                        return;
                    }
                    ef.condicoes.push(nomeCondicao);
                } else {
                    ef.condicoes = ef.condicoes.filter(c => c !== nomeCondicao);
                }
                renderTudo();
            });
        });
    });
}

function renderEfeitoCard(ef) {
    const pontos = calcularCustoEfeito(ef);

    let camposHtml = "";

    if (ef.categoria === "bonus" || ef.categoria === "penalidade") {
        const tabela = ef.categoria === "bonus" ? TABELA_BONUS : TABELA_PENALIDADES;
        camposHtml = `
            <label class="cp-label">Efeito
                <select data-campo="tipo">
                    <option value="">Selecione</option>
                    ${tabela.map(r => {
                        const v = getValorTabela(r, state.nivel);
                        return `<option value="${r.key}" ${ef.tipo === r.key ? "selected" : ""} ${v === null ? "disabled" : ""}>${escapeHtml(r.label)} (${v === null ? "indisponível" : (v >= 0 ? "+" : "") + v})</option>`;
                    }).join("")}
                </select>
            </label>
            ${ef.categoria === "penalidade" ? `
                <label style="display:flex; align-items:center; gap:8px; font-size:12px; color:#999; margin-top:8px;">
                    <input type="checkbox" data-campo="periciaReduzida" ${ef.periciaReduzida ? "checked" : ""}>
                    Perícia fora de Vontade/Fortitude/Reflexos/Percepção (ou atributo Inteligência) — conta só 1/3
                </label>
            ` : ""}
        `;
    } else if (ef.categoria === "cura" || ef.categoria === "dano") {
        const valorMedio = calcularValorMedioEfeito(ef);
        const gasto = Math.max(5, Number(ef.pontosGastos) || 15);
        camposHtml = `
            ${ef.categoria === "dano" ? `
                <label class="cp-label">Tipo de dano
                    <select data-campo="tipoDano">
                        <option value="">Selecione</option>
                        <option value="balistico" ${ef.tipoDano === "balistico" ? "selected" : ""}>Balístico</option>
                        <option value="corte" ${ef.tipoDano === "corte" ? "selected" : ""}>Corte</option>
                        <option value="impacto" ${ef.tipoDano === "impacto" ? "selected" : ""}>Impacto</option>
                        <option value="perfuracao" ${ef.tipoDano === "perfuracao" ? "selected" : ""}>Perfuração</option>
                        <option value="outro" ${ef.tipoDano === "outro" ? "selected" : ""}>Outro (+1 pt)</option>
                    </select>
                </label>
            ` : `
                <p class="cp-nota">Curar PP ou SAN exige sacrifício permanente e aprovação do mestre (ver guia).</p>
            `}
            <label class="cp-label" style="margin-top:10px;">Pontos gastos em ${ef.categoria === "cura" ? "Cura" : "Dano"} (padrão 15, mínimo 5 — cada 2 pontos = 10% de variação no valor médio)
                <input type="number" data-campo="pontosGastos" min="5" step="2" value="${gasto}">
            </label>
            <p class="cp-nota">${ef.categoria === "cura" ? "Cura" : "Dano"} médio resultante: <strong class="cp-valor-medio" style="color:#ccc;">${valorMedio === null ? "indisponível neste nível" : valorMedio}</strong></p>
        `;
    } else if (ef.categoria === "condicao") {
        camposHtml = `
            <label class="cp-label">Categoria da condição
                <select data-campo="gravidade">
                    <option value="">Selecione</option>
                    ${Object.entries(TABELA_CONDICOES).map(([k, v]) => {
                        const val = getValorTabela(v, state.nivel);
                        return `<option value="${k}" ${ef.gravidade === k ? "selected" : ""} ${val === null ? "disabled" : ""}>${v.label} (${val === null ? "indisponível" : val})</option>`;
                    }).join("")}
                </select>
            </label>
            ${ef.gravidade ? `
                <label class="cp-label" style="margin-top:8px;">Condição (o guia só permite escolher uma aqui)
                    <select data-campo="condicaoNome">
                        <option value="">Selecione</option>
                        ${CONDICOES_LISTAS[ef.gravidade].map(c => `<option value="${c}" ${ef.condicaoNome === c ? "selected" : ""}>${c}</option>`).join("")}
                    </select>
                </label>
            ` : ""}
        `;
    } else if (ef.categoria === "recuperarCondicao") {
        const limite = ef.maisDuas ? 5 : 3;
        const selecionadas = ef.condicoes || [];
        camposHtml = `
            <label class="cp-label">Categoria da condição a recuperar
                <select data-campo="gravidade">
                    <option value="">Selecione</option>
                    ${Object.entries(TABELA_RECUPERAR_CONDICAO).map(([k, v]) => {
                        const val = getValorTabela(v, state.nivel);
                        return `<option value="${k}" ${ef.gravidade === k ? "selected" : ""} ${val === null ? "disabled" : ""}>${v.label} (${val === null ? "indisponível" : val})</option>`;
                    }).join("")}
                </select>
            </label>
            ${ef.gravidade ? `
                <p class="cp-label" style="margin-top:8px;">Condições que este poder pode recuperar (${selecionadas.length}/${limite}) — recupera uma por vez</p>
                <div class="cp-condicoes-checklist">
                    ${CONDICOES_LISTAS[ef.gravidade].map(c => `
                        <label class="cp-condicao-check">
                            <input type="checkbox" data-condicao="${escapeHtml(c)}" ${selecionadas.includes(c) ? "checked" : ""} ${(!selecionadas.includes(c) && selecionadas.length >= limite) ? "disabled" : ""}>
                            ${escapeHtml(c)}
                        </label>
                    `).join("")}
                </div>
                <label style="display:flex; align-items:center; gap:8px; font-size:12px; color:#999; margin-top:10px;">
                    <input type="checkbox" data-campo="maisDuas" ${ef.maisDuas ? "checked" : ""}>
                    Escolher mais duas condições (5 no total, +50% do custo)
                </label>
            ` : ""}
        `;
    }

    return `
        <div class="cp-efeito-card" data-id="${ef.id}">
            <div class="cp-efeito-top">
                <select class="cp-efeito-categoria" data-campo="categoria" style="max-width:220px;">
                    ${Object.entries(EFEITO_CATEGORIAS).map(([k, l]) => `<option value="${k}" ${ef.categoria === k ? "selected" : ""}>${l}</option>`).join("")}
                </select>
                <span class="cp-efeito-pontos">${pontos >= 0 ? "+" : ""}${pontos} pts</span>
                <button type="button" class="cp-efeito-remove" aria-label="Remover efeito">✕</button>
            </div>
            ${camposHtml}
            <div class="cp-efeito-secundario-toggle">
                <input type="checkbox" class="cp-efeito-secundario" ${ef.secundario ? "checked" : ""}>
                <span>Efeito secundário (máx. 1/3 do efeito principal; cada ponto usado aqui desconta 1 do custo total)</span>
            </div>
        </div>
    `;
}

document.getElementById("cp-add-efeito").addEventListener("click", () => {
    state.efeitos.push({ id: proximoEfeitoId++, categoria: "bonus", tipo: null, secundario: false });
    renderTudo();
});


// =========================================
// CONTADOR DE PONTOS (lateral / topo fixo)
// =========================================

function atualizarPontos() {
    const r = calcularPontos();

    document.getElementById("cp-pontos-nivel").textContent = NIVEL_LABELS[state.nivel];
    document.getElementById("cp-pontos-base").textContent = 30;
    document.getElementById("cp-pontos-recebidos").textContent = r.recebidos;
    document.getElementById("cp-pontos-gastos").textContent = r.gastos;
    document.getElementById("cp-pontos-saldo").textContent = r.saldo;

    const statusEl = document.getElementById("cp-pontos-status");
    if (r.saldo < 0) {
        statusEl.textContent = "🔴 Poder excede o limite de pontos.";
    } else if (r.saldo > 0) {
        statusEl.textContent = "🟡 Você ainda possui pontos disponíveis.";
    } else {
        statusEl.textContent = "🟢 Poder finalizado dentro do limite.";
    }

    const detalheEl = document.getElementById("cp-pontos-detalhe");
    detalheEl.innerHTML = r.itens.map(i => `
        <div class="cp-pontos-detalhe-item">
            <span>${escapeHtml(i.label)}</span>
            <span>${i.valor >= 0 ? "+" : ""}${i.valor}</span>
        </div>
    `).join("");

    renderResultado(r);

    return r;
}


// =========================================
// PASSO FINAL — RESULTADO
// =========================================

function gerarDescricaoAutomatica() {
    const partes = [];
    if (state.descricaoNarrativa) partes.push(state.descricaoNarrativa);

    const efeitosDesc = state.efeitos
        .filter(ef => ef.categoria === "bonus" && ef.tipo)
        .map(ef => TABELA_BONUS.find(r => r.key === ef.tipo)?.label)
        .filter(Boolean);

    if (efeitosDesc.length > 0) {
        partes.push(`Você recebe ${efeitosDesc.join(", ")}.`);
    }

    return partes.join(" ");
}

function renderResultado(r) {
    const card = document.getElementById("cp-resultado-card");
    const { problemas, avisosGm } = validar();

    const alcanceLabel = state.alcance ? TABELA_ALCANCE[state.alcance].label : "—";
    const duracaoLabel = state.duracao ? TABELA_DURACAO[state.duracao].label : "—";
    const execucaoLabel = state.execucao ? TABELA_EXECUCAO[state.execucao].label : "—";

    let alvoLabel = "—";
    if (state.alvoArea.modo === "numerado") {
        alvoLabel = state.alvoArea.numerado.tipo === "self" ? "Você"
            : state.alvoArea.numerado.tipo === "multiplo" ? `${state.alvoArea.numerado.quantidade} alvos`
            : "Um alvo";
    } else if (state.alvoArea.modo === "escolhidos") {
        alvoLabel = "Alvos escolhidos";
    } else if (state.alvoArea.modo === "area") {
        alvoLabel = "Área";
    }

    const resistLabel = state.resistencia.tipo ? TABELA_RESISTENCIA_TIPO[state.resistencia.tipo].label : "Nenhuma";

    const efeitosResumo = state.efeitos.map(ef => {
        if (ef.categoria === "bonus" || ef.categoria === "penalidade") {
            const tabela = ef.categoria === "bonus" ? TABELA_BONUS : TABELA_PENALIDADES;
            const row = tabela.find(r => r.key === ef.tipo);
            return row ? row.label : null;
        }
        if (ef.categoria === "cura") {
            const v = calcularValorMedioEfeito(ef);
            return `Cura (${v === null ? "?" : v} em média)`;
        }
        if (ef.categoria === "dano") {
            const v = calcularValorMedioEfeito(ef);
            return `Dano${ef.tipoDano ? ` (${ef.tipoDano})` : ""} — ${v === null ? "?" : v} em média`;
        }
        if (ef.categoria === "condicao") return ef.condicaoNome ? `Condição: ${ef.condicaoNome}` : "Condição";
        if (ef.categoria === "recuperarCondicao") {
            const lista = (ef.condicoes || []).join(", ");
            return lista ? `Recupera uma de: ${lista}` : "Recuperação de Condição";
        }
        return null;
    }).filter(Boolean);

    card.innerHTML = `
        <p class="cp-resultado-nome">${escapeHtml(state.nome || "Poder sem nome")}</p>
        <p class="cp-resultado-linha">${escapeHtml(ELEMENT_LABELS[state.elemento] || "Sem elemento")} ${NIVEL_LABELS[state.nivel]}</p>

        <div class="cp-resultado-stats">
            <div><strong>Execução</strong>${escapeHtml(execucaoLabel)}</div>
            <div><strong>Alcance</strong>${escapeHtml(alcanceLabel)}</div>
            <div><strong>Alvo</strong>${escapeHtml(alvoLabel)}</div>
            <div><strong>Duração</strong>${escapeHtml(duracaoLabel)}</div>
            <div><strong>Resistência</strong>${escapeHtml(resistLabel)}</div>
            <div><strong>Pontos</strong>${r.saldo >= 0 ? "30 −" : "30 −"} ${r.gastos - r.recebidos} = ${r.saldo}/30</div>
        </div>

        ${efeitosResumo.length > 0 ? `
            <div class="cp-resultado-efeitos">
                <strong style="display:block; margin-bottom:6px; color:#888; font-size:10px; text-transform:uppercase; letter-spacing:1px;">Efeitos</strong>
                ${efeitosResumo.map(e => `• ${escapeHtml(e)}`).join("<br>")}
            </div>
        ` : ""}

        ${problemas.length > 0 ? `
            <div class="cp-resultado-efeitos" style="color:#c0392b;">
                ${problemas.map(p => `🔴 ${escapeHtml(p)}`).join("<br>")}
            </div>
        ` : ""}
        ${avisosGm.length > 0 ? `
            <div class="cp-resultado-efeitos" style="color:#d97a3d;">
                ${avisosGm.map(p => `⚠️ ${escapeHtml(p)}`).join("<br>")}
            </div>
        ` : ""}

        <div class="cp-resultado-descricao">
            <label class="cp-label">Descrição (editável)</label>
            <textarea id="cp-descricao-final">${escapeHtml(state.descricaoFinal || gerarDescricaoAutomatica())}</textarea>
        </div>
    `;

    document.getElementById("cp-descricao-final").addEventListener("input", (e) => {
        state.descricaoFinal = e.target.value;
    });
}


// =========================================
// AÇÕES FINAIS — COPIAR / SALVAR
// =========================================

function montarTextoResultado() {
    const r = calcularPontos();
    const linhas = [
        state.nome || "Poder sem nome",
        `${(ELEMENT_LABELS[state.elemento] || "Sem elemento")} ${NIVEL_LABELS[state.nivel]}`,
        `Execução: ${state.execucao ? TABELA_EXECUCAO[state.execucao].label : "—"}`,
        `Alcance: ${state.alcance ? TABELA_ALCANCE[state.alcance].label : "—"}`,
        `Duração: ${state.duracao ? TABELA_DURACAO[state.duracao].label : "—"}`,
        `Resistência: ${state.resistencia.tipo ? TABELA_RESISTENCIA_TIPO[state.resistencia.tipo].label : "Nenhuma"}`,
        `Pontos: ${r.saldo}/30`,
        "",
        state.descricaoFinal || gerarDescricaoAutomatica()
    ];
    return linhas.join("\n");
}

document.getElementById("cp-copiar-btn").addEventListener("click", () => {
    const texto = montarTextoResultado();
    navigator.clipboard.writeText(texto).then(() => {
        mountToast(`<div class="roll-toast-title">Copiado</div><div class="roll-toast-dice">O resumo do poder foi copiado.</div>`);
    }).catch(() => {
        mountToast(`<div class="roll-toast-title">Não foi possível copiar</div><div class="roll-toast-error">Selecione e copie manualmente.</div>`, true);
    });
});

document.getElementById("cp-salvar-btn").addEventListener("click", () => {
    const STORAGE_KEY = "reino-alem-ficha";
    let fichaState;
    try {
        fichaState = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
        fichaState = null;
    }

    if (!fichaState || !Array.isArray(fichaState.powers)) {
        document.getElementById("cp-save-note").textContent = "Nenhuma ficha encontrada neste navegador ainda — abra a Ficha pelo menos uma vez antes de salvar.";
        return;
    }

    fichaState.powers.push({
        title: state.nome || "Poder sem nome",
        stars: state.nivel,
        element: state.elemento || "",
        execucao: state.execucao ? TABELA_EXECUCAO[state.execucao].label : "",
        alcance: state.alcance ? TABELA_ALCANCE[state.alcance].label : "",
        alvo: "",
        duracao: state.duracao ? TABELA_DURACAO[state.duracao].label : "",
        resistencia: state.resistencia.tipo ? TABELA_RESISTENCIA_TIPO[state.resistencia.tipo].label : "",
        desc: state.descricaoFinal || gerarDescricaoAutomatica(),
        collapsed: false
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(fichaState));
    document.getElementById("cp-save-note").textContent = "Salvo na ficha! Abra a aba Ficha para ver o poder na lista de Poderes.";
});


// =========================================
// MODAL — CONSULTAR TABELA COMPLETA
// =========================================

const tabelaModalOverlay = document.getElementById("cp-tabela-modal-overlay");
const tabelaModalContent = document.getElementById("cp-tabela-modal-content");

function renderTabelaGenerica(titulo, linhas) {
    return `
        <p class="section-label">TABELA</p>
        <h2 style="font-family:'Cinzel',serif; font-size:24px; margin-bottom:20px;">${escapeHtml(titulo)}</h2>
        <div class="cp-tabela">
            <table>
                <thead><tr><th></th>${NIVEL_LABELS.map(n => `<th>${n}</th>`).join("")}</tr></thead>
                <tbody>
                    ${linhas.map(l => `<tr><td>${escapeHtml(l.label)}</td>${l.valores.map(v => `<td>${v === null ? "—" : v}</td>`).join("")}</tr>`).join("")}
                </tbody>
            </table>
        </div>
    `;
}

function abrirTabela(qual) {
    let html = "";
    if (qual === "alcance") html = renderTabelaGenerica("Alcance", Object.values(TABELA_ALCANCE));
    else if (qual === "duracao") html = renderTabelaGenerica("Duração", Object.values(TABELA_DURACAO));
    else if (qual === "bonus") html = renderTabelaGenerica("Bônus", TABELA_BONUS);
    else if (qual === "penalidades") html = renderTabelaGenerica("Penalidades", TABELA_PENALIDADES);
    else if (qual === "cura") html = renderTabelaGenerica("Cura", [TABELA_CURA]);
    else if (qual === "dano") html = renderTabelaGenerica("Dano", [TABELA_DANO]);
    else if (qual === "condicoes") html = renderTabelaGenerica("Condições", Object.values(TABELA_CONDICOES));
    else if (qual === "recuperarCondicao") html = renderTabelaGenerica("Recuperar Condição", Object.values(TABELA_RECUPERAR_CONDICAO));

    tabelaModalContent.innerHTML = html;
    tabelaModalOverlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
}

document.getElementById("cp-tabela-modal-close").addEventListener("click", () => {
    tabelaModalOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
});
tabelaModalOverlay.addEventListener("click", (e) => {
    if (e.target === tabelaModalOverlay) {
        tabelaModalOverlay.classList.remove("is-open");
        document.body.style.overflow = "";
    }
});


// =========================================
// SEÇÕES RECOLHÍVEIS (mesmo padrão da ficha)
// =========================================

function aplicarColapso() {
    document.querySelectorAll("[data-section-toggle]").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.dataset.sectionToggle;
            const content = document.querySelector(`[data-section="${key}"]`);
            const colapsado = content.classList.toggle("is-section-hidden");
            btn.classList.toggle("is-collapsed", colapsado);
        });
    });
}


// =========================================
// EVENTOS — CONCEITO / NOME
// =========================================

document.getElementById("cp-conceito").addEventListener("input", (e) => { state.conceito = e.target.value; });
document.getElementById("cp-descricao-narrativa").addEventListener("input", (e) => { state.descricaoNarrativa = e.target.value; });
document.getElementById("cp-nome").addEventListener("input", (e) => { state.nome = e.target.value; renderResultado(calcularPontos()); });


// =========================================
// RENDER GERAL
// =========================================

function renderTudo() {
    renderNivel();
    renderAlvoArea();
    renderElemento();
    renderExecucao();
    renderResistencia();
    renderAlcance();
    renderDuracao();
    renderEfeitos();
    atualizarPontos();
}

aplicarColapso();
renderTudo();
