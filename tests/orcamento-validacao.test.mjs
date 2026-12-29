import test from "node:test";
import assert from "node:assert/strict";

import {
    validarOrcamento,
    formatarQuantidadeOrcamento,
    formatarDataOrcamento
} from "../src/utils/orcamento.js";

// Dados utilizados nos testes

function criarDados() {
    return {
        empresa: {
            nome: "Empresa teste"
        },

        cliente: {
            nome: "Cliente teste"
        },

        orcamento: {
            numeroOrcamento: "001",
            dataEmissao: "2026-12-29",
            dataValidade: "2027-01-10",
            titulo: "Instalação de rede"
        },

        itens: [
            {
                tipo: "servico",
                nome: "Consultoria",
                quantidade: "2,5",
                unidade: "Hora",
                valorUnitario: "120,00"
            },
            {
                tipo: "produto",
                nome: "Cabo de rede",
                quantidade: "25,5",
                unidade: "Metro",
                valorUnitario: "3,80"
            }
        ],

        despesasAdicionais: "30,00",
        desconto: "20,00"
    };
}

// Teste 1

test("valida orçamento com produtos e serviços", () => {
    const totais = validarOrcamento(criarDados());

    assert.equal(totais.servicos, 30000);
    assert.equal(totais.produtos, 9690);
    assert.equal(totais.subtotal, 39690);
    assert.equal(totais.total, 40690);
});

// Teste 2

test("aceita orçamento somente com produtos ou serviços", () => {
    const dados = criarDados();

    dados.despesasAdicionais = "";
    dados.desconto = "";

    const produtos = dados.itens.filter(
        (item) => item.tipo === "produto"
    );

    const servicos = dados.itens.filter(
        (item) => item.tipo === "servico"
    );

    assert.equal(
        validarOrcamento({
            ...dados,
            itens: produtos
        }).total,
        9690
    );

    assert.equal(
        validarOrcamento({
            ...dados,
            itens: servicos
        }).total,
        30000
    );
});

// Teste 3

test("rejeita campos obrigatórios preenchidos com espaços", () => {
    const campos = [
        ["empresa", "nome"],
        ["cliente", "nome"],
        ["orcamento", "numeroOrcamento"],
        ["orcamento", "titulo"]
    ];

    for (const [grupo, campo] of campos) {
        const dados = criarDados();

        dados[grupo][campo] = "   ";

        assert.throws(
            () => validarOrcamento(dados),
            /Informe/
        );
    }
});

// Teste 4

test("rejeita orçamento sem itens", () => {
    const dados = criarDados();

    dados.itens = [];

    assert.throws(
        () => validarOrcamento(dados),
        /Adicione pelo menos um/
    );
});

// Teste 5

test("rejeita datas de emissão inválidas", () => {
    const datasInvalidas = [
        "",
        "2026-02-29",
        "2026-13-01",
        "1899-12-31"
    ];

    for (const data of datasInvalidas) {
        const dados = criarDados();

        dados.orcamento.dataEmissao = data;

        assert.throws(
            () => validarOrcamento(dados),
            /Data de emissão inválida/
        );
    }
});

// Teste 6

test("valida a validade da proposta", () => {
    const dados = criarDados();

    dados.orcamento.dataValidade = "2026-12-28";

    assert.throws(
        () => validarOrcamento(dados),
        /não pode ser anterior/
    );

    dados.orcamento.dataValidade = "2026-12-29";

    assert.doesNotThrow(
        () => validarOrcamento(dados)
    );

    dados.orcamento.dataValidade = "";

    assert.doesNotThrow(
        () => validarOrcamento(dados)
    );
});

// Teste 7

test("valida informações obrigatórias dos itens", () => {
    const dados = criarDados();

    dados.itens[0].nome = " ";

    assert.throws(
        () => validarOrcamento(dados),
        /Item 1/
    );

    dados.itens[0].nome = "Consultoria";

    dados.itens[0].unidade = "Personalizada";
    dados.itens[0].unidadePersonalizada = "";

    assert.throws(
        () => validarOrcamento(dados),
        /unidade personalizada/
    );

    dados.itens[0].unidadePersonalizada = "Projeto";

    assert.doesNotThrow(
        () => validarOrcamento(dados)
    );
});

// Teste 8

test("rejeita quantidades e valores inválidos", () => {
    const dados = criarDados();

    dados.itens[0].quantidade = "0";

    assert.throws(
        () => validarOrcamento(dados),
        /quantidade/i
    );

    dados.itens[0].quantidade = "2,5";
    dados.itens[0].valorUnitario = "-100";

    assert.throws(
        () => validarOrcamento(dados),
        /valor monetário/i
    );
});

// Teste 9

test("rejeita desconto superior ao subtotal", () => {
    const dados = criarDados();

    dados.desconto = "400,00";

    assert.throws(
        () => validarOrcamento(dados),
        /desconto não pode ultrapassar/
    );
});

// Teste 10

test("formata datas e quantidades no padrão brasileiro", () => {
    assert.equal(
        formatarQuantidadeOrcamento("25.500"),
        "25,5"
    );

    assert.equal(
        formatarQuantidadeOrcamento("1000,125"),
        "1.000,125"
    );

    assert.equal(
        formatarQuantidadeOrcamento("2"),
        "2"
    );

    assert.equal(
        formatarDataOrcamento("2026-12-29"),
        "29/12/2026"
    );
});