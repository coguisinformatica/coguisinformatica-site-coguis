
import { test } from "node:test";
import assert from "node:assert/strict";

import {
    mkdtempSync,
    cpSync,
    rmSync,
    readFileSync,
    writeFileSync,
    existsSync,
} from "node:fs";

import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const projectRoot = resolve(".");

// Cria um ambiente isolado para cada teste
function createEnvironment(t) {
    const directory = mkdtempSync(
        join(tmpdir(), "coguis-seo-"),
    );

    t.after(() => {
        rmSync(directory, {
            recursive: true,
            force: true,
        });
    });

    const paths = [
        "scripts",
        "src",
        "blog",
        "ferramentas",
        "index.html",
        "package.json",
        ".generated",
    ];

    for (const path of paths) {
        const source = join(projectRoot, path);

        if (existsSync(source)) {
            cpSync(source, join(directory, path), {
                recursive: true,
            });
        }
    }

    return directory;
}

// Executa o gerador SEO no ambiente temporário
function runSeo(directory) {
    return spawnSync(
        process.execPath,
        ["scripts/seo.mjs"],
        {
            cwd: directory,
            encoding: "utf8",
        },
    );
}

// Lê o conteúdo de um arquivo temporário
function readFile(directory, path) {
    return readFileSync(
        join(directory, path),
        "utf8",
    );
}

// Primeiro teste: execução do gerador SEO
test("executa o gerador SEO em ambiente isolado", (t) => {
    const directory = createEnvironment(t);

    const result = runSeo(directory);

    assert.equal(
        result.status,
        0,
        result.stderr || result.error?.message,
    );

    assert.ok(
        existsSync(join(directory, "sitemap.xml")),
    );

    assert.ok(
        existsSync(join(directory, "robots.txt")),
    );
});


test("gera automaticamente o HTML de um novo artigo e inclui sua URL no sitemap", (t) => {
    const directory = createEnvironment(t);

    const articlesPath = join(
        directory,
        "src/content/articles.json",
    );

    const articles = JSON.parse(
        readFileSync(articlesPath, "utf8"),
    );

    const site = JSON.parse(
        readFile(directory, "src/content/site.json"),
    );

    const slug = "teste-seguranca-digital";

    // Cria um artigo fictício utilizando a estrutura existente
    const newArticle = {
        ...articles[0],
        slug,
        title: "Artigo de teste sobre segurança digital",
        summary: "Conteúdo utilizado exclusivamente em testes automatizados.",
        category: "seguranca",
        body: "<p>Conteúdo fictício para validação do SEO.</p>",
    };

    articles.push(newArticle);

    writeFileSync(
        articlesPath,
        JSON.stringify(articles, null, 2),
        "utf8",
    );

    const articlePath = `blog/artigos/${slug}.html`;

    // Confirma que o HTML ainda não existe
    assert.equal(
        existsSync(join(directory, articlePath)),
        false,
    );

    const result = runSeo(directory);

    assert.equal(
        result.status,
        0,
        result.stderr || result.error?.message,
    );

    // Confirma a geração automática do HTML
    assert.ok(
        existsSync(join(directory, articlePath)),
    );

    const html = readFile(directory, articlePath);
    const sitemap = readFile(directory, "sitemap.xml");

    const articleUrl = new URL(
        articlePath,
        site.url,
    ).href;

    const categoryUrl = new URL(
        "blog/categorias/seguranca.html",
        site.url,
    ).href;

    // Valida os metadados
    assert.ok(html.includes(newArticle.title));

    assert.match(
        html,
        /name="robots" content="index, follow, max-image-preview:large"/,
    );

    // Valida a inclusão do artigo no sitemap
    assert.ok(
        sitemap.includes(`<loc>${articleUrl}</loc>`),
    );

    // Valida a inclusão da categoria Segurança
    assert.ok(
        sitemap.includes(`<loc>${categoryUrl}</loc>`),
    );
});


test("impede a indexação de artigos não cadastrados no JSON", (t) => {
    const directory = createEnvironment(t);

    const site = JSON.parse(
        readFile(directory, "src/content/site.json"),
    );

    const articlePath =
        "blog/artigos/artigo-nao-cadastrado.html";

    // Cria um HTML sem cadastro editorial
    writeFileSync(
        join(directory, articlePath),
        "<html><body>Artigo não cadastrado</body></html>",
        "utf8",
    );

    const result = runSeo(directory);

    assert.equal(
        result.status,
        0,
        result.stderr || result.error?.message,
    );

    const html = readFile(directory, articlePath);
    const sitemap = readFile(directory, "sitemap.xml");

    const articleUrl = new URL(
        articlePath,
        site.url,
    ).href;

    // Confirma a diretiva noindex
    assert.match(
        html,
        /name="robots" content="noindex, follow"/,
    );

    // Confirma a ausência no sitemap
    assert.ok(
        !sitemap.includes(`<loc>${articleUrl}</loc>`),
    );
});


test("rejeita artigos com slugs inválidos", (t) => {
    const directory = createEnvironment(t);

    const articlesPath = join(
        directory,
        "src/content/articles.json",
    );

    const articles = JSON.parse(
        readFileSync(articlesPath, "utf8"),
    );

    const invalidSlugs = [
        "",
        "Artigo-Com-Maiusculas",
        "artigo com espaços",
        "artigo_com_underscore",
        "artigo--duplicado",
        "artigo-com-acentuação",
        "../artigo-invalido",
        "-artigo",
        "artigo-",
        null,
        123,
    ];

    for (const slug of invalidSlugs) {
        const invalidArticle = {
            ...articles[0],
            slug,
        };

        writeFileSync(
            articlesPath,
            JSON.stringify(
                [...articles, invalidArticle],
                null,
                2,
            ),
            "utf8",
        );

        const result = runSeo(directory);

        assert.equal(
            result.status,
            1,
            `O gerador deveria rejeitar o slug: ${slug}`,
        );

        assert.match(
            result.stderr,
            /Slug de artigo inválido/,
        );
    }
});


test("rejeita artigos com slugs duplicados", (t) => {
    const directory = createEnvironment(t);

    const articlesPath = join(
        directory,
        "src/content/articles.json",
    );

    const articles = JSON.parse(
        readFileSync(articlesPath, "utf8"),
    );

    const duplicateArticle = {
        ...articles[0],
        title: "Artigo duplicado para teste",
    };

    articles.push(duplicateArticle);

    writeFileSync(
        articlesPath,
        JSON.stringify(articles, null, 2),
        "utf8",
    );

    const result = runSeo(directory);

    assert.equal(
        result.status,
        1,
        "O gerador deveria rejeitar slugs duplicados",
    );

    assert.match(
        result.stderr,
        /Existem artigos com slugs duplicados/,
    );
});


test("exclui os templates do sitemap e aplica noindex", (t) => {
    const directory = createEnvironment(t);

    const site = JSON.parse(
        readFile(directory, "src/content/site.json"),
    );

    const templatePath =
        "blog/templates/article-template.html";

    const result = runSeo(directory);

    assert.equal(
        result.status,
        0,
        result.stderr || result.error?.message,
    );

    const html = readFile(directory, templatePath);
    const sitemap = readFile(directory, "sitemap.xml");

    const templateUrl = new URL(
        templatePath,
        site.url,
    ).href;

    // Verifica a diretiva de indexação
    assert.match(
        html,
        /name="robots" content="noindex, follow"/,
    );

    // Confirma que o template não está no sitemap
    assert.ok(
        !sitemap.includes(`<loc>${templateUrl}</loc>`),
    );
});


test("indexa somente categorias que possuem artigos cadastrados", (t) => {
    const directory = createEnvironment(t);

    const site = JSON.parse(
        readFile(directory, "src/content/site.json"),
    );

    const articles = JSON.parse(
        readFile(directory, "src/content/articles.json"),
    );

    const categories = JSON.parse(
        readFile(directory, "src/content/categories.json"),
    );

    const result = runSeo(directory);

    assert.equal(
        result.status,
        0,
        result.stderr || result.error?.message,
    );

    const sitemap = readFile(directory, "sitemap.xml");

    for (const [slug] of categories) {
        const categoryPath =
            `blog/categorias/${slug}.html`;

        const categoryUrl = new URL(
            categoryPath,
            site.url,
        ).href;

        const html = readFile(directory, categoryPath);

        const hasArticles = articles.some(
            (article) => article.category === slug,
        );

        if (hasArticles) {
            assert.match(
                html,
                /name="robots" content="index, follow, max-image-preview:large"/,
                `Categoria com conteúdo: ${slug}`,
            );

            assert.ok(
                sitemap.includes(`<loc>${categoryUrl}</loc>`),
                `Categoria ausente no sitemap: ${slug}`,
            );
        } else {
            assert.match(
                html,
                /name="robots" content="noindex, follow"/,
                `Categoria vazia: ${slug}`,
            );

            assert.ok(
                !sitemap.includes(`<loc>${categoryUrl}</loc>`),
                `Categoria vazia incluída no sitemap: ${slug}`,
            );
        }
    }
});
