import { test } from "node:test";
import assert from "node:assert/strict";

import {
    converterValorEmCentavos,
    converterQuantidade,
    calcularSubtotalOrcamento,
    calcularTotaisOrcamento,
    formatarMoedaOrcamento
} from "../src/utils/orcamento.js";


// Teste 1

test("converte valores monetários em centavos", () => {

    assert.equal(
        converterValorEmCentavos("150,25"),
        15025
    );

    assert.equal(
        converterValorEmCentavos("150.25"),
        15025
    );

});


// Teste 2

test("converte quantidades fracionadas", () => {

    assert.equal(
        converterQuantidade("25,5"),
        25500
    );

    assert.equal(
        converterQuantidade("12,750"),
        12750
    );

});


// Teste 3

test("calcula subtotal de quantidade fracionada", () => {

    assert.equal(

        calcularSubtotalOrcamento({
            quantidade: "25,5",
            valorUnitario: "3,80"
        }),

        9690

    );

});


// Teste 4

test("arredonda corretamente frações de centavo", () => {

    assert.equal(

        calcularSubtotalOrcamento({
            quantidade: "0,125",
            valorUnitario: "0,04"
        }),

        1

    );

});


// Teste 5

test("rejeita quantidades inválidas", () => {

    for (const quantidade of [
        "",
        "abc",
        "0",
        "-1",
        "1,1234"
    ]) {

        assert.throws(
            () => converterQuantidade(quantidade)
        );

    }

});


// Teste 6

test("rejeita valores monetários inválidos", () => {

    for (const valor of [
        "",
        "abc",
        "-50",
        "10,123"
    ]) {

        assert.throws(
            () => converterValorEmCentavos(valor)
        );

    }

});


// Teste 7

test("calcula serviços, produtos, despesas e desconto", () => {

    const itens = [
        {
            tipo: "servico",
            quantidade: "2,5",
            valorUnitario: "120"
        },
        {
            tipo: "produto",
            quantidade: "25,5",
            valorUnitario: "3,80"
        }
    ];

    const totais = calcularTotaisOrcamento(
        itens,
        {
            despesasAdicionais: "30",
            desconto: "20"
        }
    );

    assert.deepEqual(totais, {
        servicos: 30000,
        produtos: 9690,
        subtotal: 39690,
        despesasAdicionais: 3000,
        desconto: 2000,
        total: 40690
    });

});


// Teste 8

test("rejeita descontos superiores ao subtotal", () => {

    assert.throws(

        () => calcularTotaisOrcamento(

            [
                {
                    tipo: "servico",
                    quantidade: "1",
                    valorUnitario: "100"
                }
            ],

            {
                desconto: "150"
            }

        ),

        /O desconto não pode ultrapassar o subtotal/

    );

});


// Teste 9

test("calcula os totais de um orçamento vazio", () => {

    assert.deepEqual(

        calcularTotaisOrcamento([]),

        {
            servicos: 0,
            produtos: 0,
            subtotal: 0,
            despesasAdicionais: 0,
            desconto: 0,
            total: 0
        }

    );

});


// Teste 10

test("formata valores em moeda brasileira", () => {

    assert.equal(
        formatarMoedaOrcamento(9690),
        "R$ 96,90"
    );

    assert.equal(
        formatarMoedaOrcamento(123456),
        "R$ 1.234,56"
    );

});