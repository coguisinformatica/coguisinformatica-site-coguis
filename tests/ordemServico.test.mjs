import test from "node:test";
import assert from "node:assert/strict";

import {
    calcularSubtotal,
    calcularTotais,
    formatarMoeda,
} from "../src/utils/ordemServico.js";

test("calcula o subtotal de um serviço", () => {

    const item = {
        quantidade: "1",
        valorUnitario: "150.00",
    };

    assert.equal(calcularSubtotal(item), 15000);
});

test("calcula o subtotal de várias unidades", () => {

    const item = {
        quantidade: "3",
        valorUnitario: "19.99",
    };

    assert.equal(calcularSubtotal(item), 5997);
});

test("calcula corretamente valores decimais", () => {

    const item = {
        quantidade: "3",
        valorUnitario: "0.10",
    };

    assert.equal(calcularSubtotal(item), 30);
});

test("rejeita quantidade inválida", () => {

    const item = {
        quantidade: "0",
        valorUnitario: "150.00",
    };

    assert.equal(calcularSubtotal(item), 0);
});

test("rejeita quantidade fracionada", () => {

    const item = {
        quantidade: "1.5",
        valorUnitario: "100.00",
    };

    assert.equal(calcularSubtotal(item), 0);
});

test("rejeita valores negativos", () => {

    const item = {
        quantidade: "1",
        valorUnitario: "-100.00",
    };

    assert.equal(calcularSubtotal(item), 0);
});

test("separa os totais de serviços e peças", () => {

    const itens = [
        {
            tipo: "servico",
            quantidade: "1",
            valorUnitario: "150.00",
        },
        {
            tipo: "peca",
            quantidade: "1",
            valorUnitario: "250.00",
        },
    ];

    assert.deepEqual(calcularTotais(itens), {
        servicos: 15000,
        pecas: 25000,
        total: 40000,
    });
});

test("calcula os totais de uma OS sem itens", () => {

    assert.deepEqual(calcularTotais([]), {
        servicos: 0,
        pecas: 0,
        total: 0,
    });
});

test("formata corretamente a moeda brasileira", () => {

    const valor = formatarMoeda(40000)
        .replace(/\u00a0/g, " ");

    assert.equal(valor, "R$ 400,00");
});