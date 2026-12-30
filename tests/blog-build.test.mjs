
import { test } from "node:test";
import assert from "node:assert/strict";

import {
    mkdtempSync,
    cpSync,
    rmSync,
    readFileSync,
    writeFileSync,
    existsSync,
    symlinkSync,
} from "node:fs";

import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const projectRoot = resolve(".");

test("compila e pré-renderiza um novo artigo automaticamente", (t) => {
    const directory = mkdtempSync(
        join(projectRoot, ".blog-build-test-"),
    );

    t.after(() => {
        rmSync(directory, {
            recursive: true,
            force: true,
        });
    });

    // Copia os arquivos necessários para o build
    const paths = [
        "scripts",
        "src",
        "blog",
        "ferramentas",
        "images",
        "public",
        "css",
        "js",
        ".generated",
        "index.html",
        "package.json",
        "package-lock.json",
        "vite.config.js",
        "robots.txt",
        "sitemap.xml",
    ];

    for (const path of paths) {
        const source = join(projectRoot, path);

        if (existsSync(source)) {
            cpSync(source, join(directory, path), {
                recursive: true,
            });
        }
    }

    // Reutiliza as dependências instaladas
    symlinkSync(
        join(projectRoot, "node_modules"),
        join(directory, "node_modules"),
        process.platform === "win32"
            ? "junction"
            : "dir",
    );

    const articlesPath = join(
        directory,
        "src/content/articles.json",
    );

    const articles = JSON.parse(
        readFileSync(articlesPath, "utf8"),
    );

    const slug = "teste-integracao-blog";

    const title = "Artigo de integração do Blog Coguis";

    const content =
        "Conteúdo exclusivo para validar a pré-renderização estática.";

    articles.push({
        ...articles[0],
        slug,
        title,
        summary: "Artigo fictício de integração.",
        category: "seguranca",
        body: `<p>${content}</p>`,
    });

    writeFileSync(
        articlesPath,
        JSON.stringify(articles, null, 2),
        "utf8",
    );

    const articlePath = `blog/artigos/${slug}.html`;

    // Confirma que o artigo ainda não possui HTML
    assert.equal(
        existsSync(join(directory, articlePath)),
        false,
    );

    // Executa o pipeline completo
    const result = spawnSync(
        "npm run build",
        {
            cwd: directory,
            encoding: "utf8",
            shell: true,
            timeout: 180000,
            env: {
                ...process.env,
                VITE_BASE_PATH: "/coguisinformatica-site-coguis/",
            },
        },
    );

    assert.equal(
        result.status,
        0,
        result.error?.message ||
        `${result.stdout}\n${result.stderr}`,
    );

    // Valida a geração do HTML original
    assert.ok(
        existsSync(join(directory, articlePath)),
    );

    // Valida a compilação pelo Vite
    const distArticlePath = join(
        directory,
        "dist",
        articlePath,
    );

    assert.ok(existsSync(distArticlePath));

    const html = readFileSync(
        distArticlePath,
        "utf8",
    );

    // Valida os metadados e o conteúdo pré-renderizado
    assert.ok(html.includes(title));

    assert.ok(
        html.includes(content),
        "O conteúdo deve estar presente no HTML sem JavaScript",
    );

    assert.ok(
        !html.includes('<div id="root"></div>'),
        "O React deve preencher o elemento root",
    );

    // Valida o sitemap de produção
    const sitemap = readFileSync(
        join(directory, "dist/sitemap.xml"),
        "utf8",
    );

    const site = JSON.parse(
        readFileSync(
            join(directory, "src/content/site.json"),
            "utf8",
        ),
    );

    const articleUrl = new URL(
        articlePath,
        site.url,
    ).href;

    assert.ok(
        sitemap.includes(`<loc>${articleUrl}</loc>`),
    );
});
