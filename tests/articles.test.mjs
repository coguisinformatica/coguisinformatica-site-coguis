
import test from "node:test";
import assert from "node:assert/strict";

import {
    normalizeText,
    sortArticles,
    filterArticles,
    getRecentArticles,
    getRelatedArticles,
    paginateArticles,
    getReadingTime,
} from "../src/utils/articles.js";

// Dados fictícios utilizados exclusivamente nos testes.
const articles = [
    {
        slug: "manutencao-notebook",
        title: "Manutenção de notebook",
        summary: "Cuidados com seu equipamento.",
        category: "manutencao",
        datePublished: "2026-07-10",
    },
    {
        slug: "seguranca-digital",
        title: "Segurança digital",
        summary: "Proteção de dados pessoais.",
        category: "seguranca",
        datePublished: "2026-12-20",
    },
    {
        slug: "presenca-digital",
        title: "Presença digital",
        summary: "Estratégias para empresas.",
        category: "presenca-digital",
        datePublished: "2026-08-19",
    },
    {
        slug: "senhas-seguras",
        title: "Como criar senhas seguras",
        summary: "Proteja suas contas online.",
        category: "seguranca",
        datePublished: "2026-12-25",
    },
];

// NORMALIZAÇÃO

test("normaliza acentos e letras maiúsculas", () => {
    assert.equal(
        normalizeText("SEGURANÇA DIGITAL"),
        "seguranca digital",
    );
});

test("remove espaços excedentes", () => {
    assert.equal(
        normalizeText("  Presença   Digital  "),
        "presenca digital",
    );
});

test("normaliza texto vazio", () => {
    assert.equal(normalizeText(), "");
});

// ORDENAÇÃO

test("ordena artigos do mais recente ao mais antigo", () => {
    const result = sortArticles(articles);

    assert.deepEqual(
        result.map((article) => article.slug),
        [
            "senhas-seguras",
            "seguranca-digital",
            "presenca-digital",
            "manutencao-notebook",
        ],
    );
});

test("não modifica o array original ao ordenar", () => {
    const original = structuredClone(articles);

    sortArticles(articles);

    assert.deepEqual(articles, original);
});

test("desempata datas iguais utilizando o slug", () => {
    const result = sortArticles([
        {
            slug: "b-artigo",
            datePublished: "2026-12-20",
        },
        {
            slug: "a-artigo",
            datePublished: "2026-12-20",
        },
    ]);

    assert.equal(result[0].slug, "a-artigo");
});

// PESQUISA E FILTRAGEM

test("pesquisa artigos sem distinção de acentos", () => {
    const result = filterArticles(articles, {
        query: "presenca",
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].slug, "presenca-digital");
});

test("pesquisa sem distinção de maiúsculas", () => {
    const result = filterArticles(articles, {
        query: "NOTEBOOK",
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].slug, "manutencao-notebook");
});

test("pesquisa múltiplos termos no título e resumo", () => {
    const result = filterArticles(articles, {
        query: "seguranca dados",
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].slug, "seguranca-digital");
});

test("filtra artigos por categoria", () => {
    const result = filterArticles(articles, {
        category: "seguranca",
    });

    assert.equal(result.length, 2);

    assert.ok(
        result.every(
            (article) => article.category === "seguranca",
        ),
    );
});

test("combina categoria e pesquisa", () => {
    const result = filterArticles(articles, {
        category: "seguranca",
        query: "senhas",
    });

    assert.equal(result.length, 1);
    assert.equal(result[0].slug, "senhas-seguras");
});

test("retorna lista vazia quando não encontra artigos", () => {
    const result = filterArticles(articles, {
        query: "assunto inexistente",
    });

    assert.deepEqual(result, []);
});

test("retorna todos os artigos ordenados na pesquisa vazia", () => {
    assert.deepEqual(
        filterArticles(articles),
        sortArticles(articles),
    );
});

// ARTIGOS RECENTES

test("retorna somente os artigos mais recentes", () => {
    const result = getRecentArticles(articles, 2);

    assert.deepEqual(
        result.map((article) => article.slug),
        ["senhas-seguras", "seguranca-digital"],
    );
});

test("limita os artigos recentes a três por padrão", () => {
    assert.equal(getRecentArticles(articles).length, 3);
});

// ARTIGOS RELACIONADOS

test("retorna artigos relacionados da mesma categoria", () => {
    const current = articles[1];

    const result = getRelatedArticles(articles, current);

    assert.equal(result.length, 1);
    assert.equal(result[0].slug, "senhas-seguras");
});

test("exclui o artigo atual das recomendações", () => {
    const current = articles[1];

    const result = getRelatedArticles(articles, current);

    assert.ok(
        result.every(
            (article) => article.slug !== current.slug,
        ),
    );
});

test("retorna lista vazia quando não existem relacionados", () => {
    const result = getRelatedArticles(articles, articles[0]);

    assert.deepEqual(result, []);
});

// PAGINAÇÃO

test("retorna corretamente a primeira página", () => {
    const result = paginateArticles(articles, 1, 2);

    assert.equal(result.items.length, 2);
    assert.equal(result.currentPage, 1);
    assert.equal(result.totalPages, 2);
    assert.equal(result.totalItems, 4);
    assert.equal(result.hasPreviousPage, false);
    assert.equal(result.hasNextPage, true);
});

test("retorna corretamente a última página", () => {
    const result = paginateArticles(articles, 2, 2);

    assert.deepEqual(result.items, articles.slice(2));
    assert.equal(result.currentPage, 2);
    assert.equal(result.hasPreviousPage, true);
    assert.equal(result.hasNextPage, false);
});

test("ajusta páginas superiores ao limite disponível", () => {
    const result = paginateArticles(articles, 99, 2);

    assert.equal(result.currentPage, 2);
});

test("trata corretamente uma coleção vazia", () => {
    const result = paginateArticles([]);

    assert.deepEqual(result.items, []);
    assert.equal(result.totalItems, 0);
    assert.equal(result.totalPages, 0);
    assert.equal(result.currentPage, 1);
    assert.equal(result.hasPreviousPage, false);
    assert.equal(result.hasNextPage, false);
});

test("rejeita números de página inválidos", () => {
    for (const page of [0, -1, 1.5, NaN]) {
        assert.throws(
            () => paginateArticles(articles, page),
            RangeError,
        );
    }
});

test("rejeita tamanhos de página inválidos", () => {
    for (const pageSize of [0, -1, 2.5, NaN]) {
        assert.throws(
            () => paginateArticles(articles, 1, pageSize),
            RangeError,
        );
    }
});


// TEMPO ESTIMADO DE LEITURA

test("calcula o tempo estimado de leitura", () => {
    const body = "palavra ".repeat(600);

    assert.equal(getReadingTime(body), 3);
});

test("arredonda o tempo de leitura para cima", () => {
    const body = "palavra ".repeat(201);

    assert.equal(getReadingTime(body), 2);
});

test("retorna no mínimo um minuto de leitura", () => {
    assert.equal(getReadingTime("Segurança digital"), 1);
});

test("trata corretamente conteúdo vazio", () => {
    assert.equal(getReadingTime(""), 1);
    assert.equal(getReadingTime(), 1);
    assert.equal(getReadingTime(null), 1);
});

test("desconsidera as tags HTML", () => {
    const body = `
        <h2>Segurança digital</h2>
        <p>Proteja seus dados.</p>
    `;

    assert.equal(getReadingTime(body, 1), 5);
});

test("desconsidera atributos das tags HTML", () => {
    const body = `
        <img src="imagem.png" alt="Imagem de segurança digital">
        <p>Proteja seus dados.</p>
    `;

    assert.equal(getReadingTime(body, 1), 3);
});

test("desconsidera scripts, estilos e comentários HTML", () => {
    const body = `
        <!-- Comentário interno do artigo -->
        <style>body { color: red; }</style>
        <script>console.log("teste");</script>
        <p>Segurança digital.</p>
    `;

    assert.equal(getReadingTime(body, 1), 2);
});

test("trata entidades HTML de espaçamento", () => {
    const body = "<p>Segurança&nbsp;digital&#160;online</p>";

    assert.equal(getReadingTime(body, 1), 3);
});

test("aceita uma velocidade de leitura personalizada", () => {
    const body = "palavra ".repeat(600);

    assert.equal(getReadingTime(body, 300), 2);
});

test("rejeita velocidades de leitura inválidas", () => {
    for (const speed of [0, -1, NaN, Infinity, "200"]) {
        assert.throws(
            () => getReadingTime("Segurança digital", speed),
            RangeError,
        );
    }
});
