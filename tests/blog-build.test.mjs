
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

import { chromium, expect } from "@playwright/test";
import { createServer } from "node:http";

const projectRoot = resolve(".");

test("compila e pré-renderiza um novo artigo automaticamente", async (t) => {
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

    const originalArticles = JSON.parse(
        readFileSync(articlesPath, "utf8"),
    );

    const articles = [];

    const slug = "teste-integracao-blog";

    const title = "Artigo de integração do Blog Coguis";

    const content =
        "Conteúdo exclusivo para validar a pré-renderização estática.";

    articles.push({
        ...originalArticles[0],
        slug,
        title,
        summary: "Artigo fictício de integração.",
        category: "seguranca",
        body: `<p>${content}</p>`,
    });

    // Cria artigos fictícios para validar a paginação
    // e diferentes tempos estimados de leitura.
    for (let i = 1; i <= 8; i++) {
        const number = String(i).padStart(2, "0");

        const wordCount = i * 100;

        const articleBody = Array(wordCount)
            .fill("tecnologia")
            .join(" ");

        articles.push({
            ...articles[0],
            slug: `teste-editorial-${number}`,
            title: `Proteção Digital ${number}`,
            summary: `Conteúdo editorial fictício número ${number}.`,
            category: "seguranca",
            datePublished: `2099-01-${number}`,
            body: `<p>${articleBody}</p>`,
        });
    }

    // Cria um artigo isolado para validar a ausência de recomendações.
    articles.push({
        ...originalArticles[0],
        slug: "teste-artigo-isolado",
        title: "Artigo isolado de integração",
        summary: "Conteúdo para validar a ausência de recomendações.",
        category: "presenca-digital",
        datePublished: "2026-01-01",
        body: "<p>Artigo fictício sem conteúdos relacionados.</p>",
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


    // ========================================
    // VALIDAÇÃO DA INTERFACE EDITORIAL
    // ========================================

    const basePath = "/coguisinformatica-site-coguis/";
    const distRoot = join(directory, "dist");

    const mimeTypes = {
        html: "text/html; charset=utf-8",
        js: "text/javascript; charset=utf-8",
        css: "text/css; charset=utf-8",
        json: "application/json",
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        webp: "image/webp",
        svg: "image/svg+xml",
        woff2: "font/woff2",
        ico: "image/x-icon",
    };

    const server = createServer((req, res) => {
        try {
            const pathname = new URL(
                req.url,
                "http://localhost",
            ).pathname;

            if (!pathname.startsWith(basePath)) {
                res.writeHead(404);
                res.end();
                return;
            }

            const relative =
                pathname.slice(basePath.length) || "index.html";

            const file = join(distRoot, relative);
            const extension = file.split(".").pop();

            const data = readFileSync(file);

            res.writeHead(200, {
                "Content-Type":
                    mimeTypes[extension] ||
                    "application/octet-stream",
            });

            res.end(data);
        } catch {
            res.writeHead(404);
            res.end();
        }
    });

    let browser;

    try {
        await new Promise((resolve, reject) => {
            server.once("error", reject);
            server.listen(0, "127.0.0.1", resolve);
        });

        const port = server.address().port;
        const origin = `http://127.0.0.1:${port}`;
        const url = `${origin}${basePath}`;

        browser = await chromium.launch({
            executablePath:
                process.env.CHROMIUM_PATH ||
                (existsSync("/usr/bin/chromium")
                    ? "/usr/bin/chromium"
                    : undefined),
            args: ["--no-sandbox"],
        });

        const page = await browser.newPage();

        // Impede requisições externas durante os testes.
        await page.route("**/*", (route) =>
            route.request().url().startsWith(`${origin}/`)
                ? route.continue()
                : route.abort(),
        );

        const cards = page.locator(".article-card");

        const previous = page.getByRole("button", {
            name: "Anterior",
            exact: true,
        });

        const next = page.getByRole("button", {
            name: "Próxima",
            exact: true,
        });

        const search = page.locator("#search");

        const current = page.locator(".pagination-current");

        // 1. Valida os três artigos mais recentes na Home.
        await page.goto(url);

        await expect(cards).toHaveCount(3);

        await expect(cards.locator("h3")).toHaveText([
            "Proteção Digital 08",
            "Proteção Digital 07",
            "Proteção Digital 06",
        ]);

        // 2. Valida a primeira página do blog.
        await page.goto(`${url}blog/index.html`);

        const totalPages = Math.ceil(articles.length / 6);

        await expect(cards).toHaveCount(6);
        await expect(previous).toBeDisabled();
        await expect(next).toBeEnabled();

        await expect(current).toHaveText(
            `Página 1 de ${totalPages}`,
        );

        await expect(cards.locator("h3")).toHaveText([
            "Proteção Digital 08",
            "Proteção Digital 07",
            "Proteção Digital 06",
            "Proteção Digital 05",
            "Proteção Digital 04",
            "Proteção Digital 03",
        ]);

        // 3. Avança para a segunda página.
        await next.click();

        await expect(current).toHaveText(
            `Página 2 de ${totalPages}`,
        );

        await expect(previous).toBeEnabled();

        await expect(cards.first().locator("h3")).toHaveText(
            "Proteção Digital 02",
        );

        // 4. Navega até a última página.
        for (let i = 2; i < totalPages; i++) {
            await next.click();
        }

        await expect(next).toBeDisabled();

        await expect(cards).toHaveCount(
            articles.length % 6 || 6,
        );

        // 5. Retorna à página anterior.
        await previous.click();

        await expect(current).toHaveText(
            `Página ${totalPages - 1} de ${totalPages}`,
        );

        // 6. Pesquisa sem acentos e reinicia a paginação.
        await next.click();
        await search.fill("protecao digital");

        await expect(cards).toHaveCount(6);
        await expect(current).toHaveText("Página 1 de 2");
        await expect(previous).toBeDisabled();

        // 7. Pesquisa com apenas um resultado.
        await search.fill("protecao digital 08");

        await expect(cards).toHaveCount(1);

        await expect(cards.first().locator("h3")).toHaveText(
            "Proteção Digital 08",
        );

        await expect(
            page.locator(".blog-pagination"),
        ).toHaveCount(0);

        // 8. Pesquisa sem resultados.
        await search.fill("xyz123semresultado");

        await expect(cards).toHaveCount(0);

        await expect(
            page.locator(".empty-state"),
        ).toBeVisible();

        // 9. Valida a filtragem por categoria.
        await page.goto(
            `${url}blog/categorias/seguranca.html`,
        );

        const securityArticles = articles
            .filter((article) => article.category === "seguranca")
            .sort((a, b) =>
                b.datePublished.localeCompare(a.datePublished) ||
                a.slug.localeCompare(b.slug),
            );

        const securityPages = Math.ceil(
            securityArticles.length / 6,
        );

        for (let i = 0; i < securityPages; i++) {
            await expect(cards.locator("h3")).toHaveText(
                securityArticles
                    .slice(i * 6, (i + 1) * 6)
                    .map((article) => article.title),
            );

            if (i < securityPages - 1) {
                await next.click();
            }
        }

        await expect(next).toBeDisabled();

        // 10. Valida a pré-renderização sem JavaScript.
        const staticPage = await browser.newPage({
            javaScriptEnabled: false,
        });

        await staticPage.route("**/*", (route) =>
            route.request().url().startsWith(`${origin}/`)
                ? route.continue()
                : route.abort(),
        );

        await staticPage.goto(`${url}blog/index.html`);

        await expect(
            staticPage.locator(".article-card"),
        ).toHaveCount(6);

        await expect(
            staticPage.locator(".article-card h3").first(),
        ).toHaveText("Proteção Digital 08");

        await staticPage.close();


        // 11. Valida os artigos relacionados.
        await page.goto(
            `${url}blog/artigos/teste-editorial-08.html`,
        );

        const relatedSection = page.locator(".related-articles");

        const relatedCards = relatedSection.locator(".article-card");

        await expect(relatedSection).toBeVisible();

        await expect(relatedCards).toHaveCount(3);

        // Confirma a ordem cronológica e a exclusão do artigo atual.
        await expect(relatedCards.locator("h3")).toHaveText([
            "Proteção Digital 07",
            "Proteção Digital 06",
            "Proteção Digital 05",
        ]);

        // Confirma os destinos dos links.
        for (const number of ["07", "06", "05"]) {
            await expect(
                relatedSection.locator(
                    `a[href="${basePath}blog/artigos/teste-editorial-${number}.html"]`,
                ),
            ).toHaveCount(1);
        }

        // Confirma a navegação para um artigo relacionado.
        await relatedCards.first().click();

        await expect(page).toHaveURL(
            `${url}blog/artigos/teste-editorial-07.html`,
        );

        await expect(page.locator("h1")).toHaveText(
            "Proteção Digital 07",
        );

        // 12. Oculta a seção quando não existem recomendações.
        await page.goto(
            `${url}blog/artigos/teste-artigo-isolado.html`,
        );

        await expect(
            page.locator(".related-articles"),
        ).toHaveCount(0);

        // 13. Valida os artigos relacionados sem JavaScript.
        const staticArticlePage = await browser.newPage({
            javaScriptEnabled: false,
        });

        try {
            await staticArticlePage.route("**/*", (route) =>
                route.request().url().startsWith(`${origin}/`)
                    ? route.continue()
                    : route.abort(),
            );

            await staticArticlePage.goto(
                `${url}blog/artigos/teste-editorial-08.html`,
            );

            await expect(
                staticArticlePage.locator(".related-articles .article-card"),
            ).toHaveCount(3);

            await expect(
                staticArticlePage.locator(".related-articles .article-card h3"),
            ).toHaveText([
                "Proteção Digital 07",
                "Proteção Digital 06",
                "Proteção Digital 05",
            ]);
        } finally {
            await staticArticlePage.close();
        }

        console.log(
            "Artigos relacionados validados com sucesso.",
        );


        // ========================================
        // PESQUISA E ACESSIBILIDADE EDITORIAL
        // ========================================

        // 14. Valida o contador inicial de artigos.
        await page.goto(`${url}blog/index.html`);

        const resultsCount = page.locator(".blog-results-count");

        const clearSearchButton = page.getByRole("button", {
            name: "Limpar pesquisa",
            exact: true,
        });

        const categoryNavigation = page.getByRole("navigation", {
            name: "Categorias do blog",
            exact: true,
        });

        await expect(resultsCount).toHaveText(
            `${articles.length} artigos encontrados`,
        );

        await expect(clearSearchButton).toHaveCount(0);

        // 15. Valida a acessibilidade do contador.
        await expect(resultsCount).toHaveAttribute(
            "role",
            "status",
        );

        await expect(resultsCount).toHaveAttribute(
            "aria-live",
            "polite",
        );

        await expect(resultsCount).toHaveAttribute(
            "aria-atomic",
            "true",
        );

        // 16. Valida a categoria inicialmente selecionada.
        await expect(
            categoryNavigation.getByRole("link", {
                name: "Todos",
                exact: true,
            }),
        ).toHaveAttribute("aria-current", "page");

        await expect(
            categoryNavigation.locator('[aria-current="page"]'),
        ).toHaveCount(1);

        // 17. Valida pesquisa e contador de resultados.
        await next.click();

        await search.fill("protecao digital");

        await expect(resultsCount).toHaveText(
            "8 artigos encontrados",
        );

        await expect(cards).toHaveCount(6);

        await expect(current).toHaveText(
            "Página 1 de 2",
        );

        await expect(previous).toBeDisabled();

        await expect(clearSearchButton).toBeVisible();

        // 18. Valida o contador no singular.
        await search.fill("protecao digital 08");

        await expect(resultsCount).toHaveText(
            "1 artigo encontrado",
        );

        await expect(cards).toHaveCount(1);

        // 19. Valida a limpeza da pesquisa.
        await clearSearchButton.click();

        await expect(search).toHaveValue("");

        await expect(search).toBeFocused();

        await expect(clearSearchButton).toHaveCount(0);

        await expect(resultsCount).toHaveText(
            `${articles.length} artigos encontrados`,
        );

        await expect(cards).toHaveCount(6);

        await expect(current).toHaveText(
            `Página 1 de ${totalPages}`,
        );

        // 20. Valida a recuperação de uma busca sem resultados.
        await search.fill("xyz123semresultado");

        await expect(resultsCount).toHaveText(
            "0 artigos encontrados",
        );

        await expect(cards).toHaveCount(0);

        const emptyState = page.locator(".empty-state");

        await expect(emptyState).toBeVisible();

        await emptyState.getByRole("button", {
            name: "Limpar busca",
            exact: true,
        }).click();

        await expect(search).toHaveValue("");

        await expect(search).toBeFocused();

        await expect(emptyState).toHaveCount(0);

        await expect(cards).toHaveCount(6);

        await expect(resultsCount).toHaveText(
            `${articles.length} artigos encontrados`,
        );

        // 21. Valida a preservação da categoria selecionada.
        await page.goto(
            `${url}blog/categorias/seguranca.html`,
        );

        const securityLink = categoryNavigation.locator(
            `a[href="${basePath}blog/categorias/seguranca.html"]`,
        );

        await expect(securityLink).toHaveAttribute(
            "aria-current",
            "page",
        );

        await expect(
            categoryNavigation.locator('[aria-current="page"]'),
        ).toHaveCount(1);

        await search.fill("protecao digital 08");

        await expect(resultsCount).toHaveText(
            "1 artigo encontrado",
        );

        await clearSearchButton.click();

        await expect(search).toHaveValue("");

        await expect(search).toBeFocused();

        await expect(page).toHaveURL(
            `${url}blog/categorias/seguranca.html`,
        );

        await expect(securityLink).toHaveAttribute(
            "aria-current",
            "page",
        );

        await expect(resultsCount).toHaveText(
            `${securityArticles.length} artigos encontrados`,
        );

        await expect(cards.locator("h3")).toHaveText(
            securityArticles
                .slice(0, 6)
                .map((article) => article.title),
        );

        console.log(
            "Pesquisa e acessibilidade editorial validadas com sucesso.",
        );

        // ========================================
        // TEMPO ESTIMADO DE LEITURA
        // ========================================

        // 22. Valida o tempo de leitura na Home.
        await page.goto(url);

        await expect(
            cards.locator(".article-reading-time"),
        ).toHaveText([
            "4 min de leitura",
            "4 min de leitura",
            "3 min de leitura",
        ]);

        // 23. Valida o tempo de leitura no Blog.
        await page.goto(`${url}blog/index.html`);

        await expect(
            cards.locator(".article-reading-time"),
        ).toHaveText([
            "4 min de leitura",
            "4 min de leitura",
            "3 min de leitura",
            "3 min de leitura",
            "2 min de leitura",
            "2 min de leitura",
        ]);

        // 24. Valida o tempo de leitura nas categorias.
        await page.goto(
            `${url}blog/categorias/seguranca.html`,
        );

        await expect(
            cards.locator(".article-reading-time"),
        ).toHaveText([
            "4 min de leitura",
            "4 min de leitura",
            "3 min de leitura",
            "3 min de leitura",
            "2 min de leitura",
            "2 min de leitura",
        ]);

        // 25. Valida o tempo de leitura após uma pesquisa.
        await search.fill("protecao digital 01");

        await expect(cards).toHaveCount(1);

        await expect(
            cards.locator(".article-reading-time"),
        ).toHaveText("1 min de leitura");

        // 26. Valida o tempo de leitura no artigo.
        await page.goto(
            `${url}blog/artigos/teste-editorial-08.html`,
        );

        await expect(
            page.locator(".article-byline .article-reading-time"),
        ).toHaveText("4 min de leitura");

        // 27. Valida o tempo de leitura dos relacionados.
        await expect(
            page.locator(
                ".related-articles .article-reading-time",
            ),
        ).toHaveText([
            "4 min de leitura",
            "3 min de leitura",
            "3 min de leitura",
        ]);

        // 28. Valida o tempo de leitura sem JavaScript.
        const staticReadingPage = await browser.newPage({
            javaScriptEnabled: false,
        });

        try {
            await staticReadingPage.route("**/*", (route) =>
                route.request().url().startsWith(`${origin}/`)
                    ? route.continue()
                    : route.abort(),
            );

            await staticReadingPage.goto(
                `${url}blog/index.html`,
            );

            await expect(
                staticReadingPage.locator(
                    ".article-card .article-reading-time",
                ),
            ).toHaveText([
                "4 min de leitura",
                "4 min de leitura",
                "3 min de leitura",
                "3 min de leitura",
                "2 min de leitura",
                "2 min de leitura",
            ]);

            await staticReadingPage.goto(
                `${url}blog/artigos/teste-editorial-08.html`,
            );

            await expect(
                staticReadingPage.locator(
                    ".article-byline .article-reading-time",
                ),
            ).toHaveText("4 min de leitura");

            await expect(
                staticReadingPage.locator(
                    ".related-articles .article-reading-time",
                ),
            ).toHaveText([
                "4 min de leitura",
                "3 min de leitura",
                "3 min de leitura",
            ]);
        } finally {
            await staticReadingPage.close();
        }

        console.log(
            "Tempo estimado de leitura validado com sucesso.",
        );

        // ========================================
        // NAVEGAÇÃO NO FINAL DO ARTIGO
        // ========================================

        // 29. Valida o link de retorno ao Blog.
        await page.goto(
            `${url}blog/artigos/teste-editorial-08.html`,
        );

        const articleNavigation = page.getByRole("navigation", {
            name: "Navegação do artigo",
            exact: true,
        });

        const backToBlog = articleNavigation.getByRole("link", {
            name: "Voltar para o Blog",
            exact: true,
        });

        await expect(articleNavigation).toBeVisible();

        await expect(backToBlog).toBeVisible();

        await expect(backToBlog).toHaveAttribute(
            "href",
            `${basePath}blog/index.html`,
        );

        await expect(backToBlog).toHaveClass(/button-secondary/);

        // 30. Valida a navegação efetiva.
        await backToBlog.click();

        await expect(page).toHaveURL(
            `${url}blog/index.html`,
        );

        await expect(cards).toHaveCount(6);

        console.log(
            "Navegação de retorno ao Blog validada com sucesso.",
        );

        console.log(
            "Interface editorial validada com sucesso.",
        );

        // ========================================
        // RESPONSIVIDADE MOBILE
        // ========================================

        const mobilePage = await browser.newPage({
            viewport: {
                width: 375,
                height: 812,
            },
            isMobile: true,
            hasTouch: true,
            deviceScaleFactor: 2,
        });

        try {
            await mobilePage.route("**/*", (route) =>
                route.request().url().startsWith(`${origin}/`)
                    ? route.continue()
                    : route.abort(),
            );

            // 31. Valida o Blog em dispositivos móveis.
            await mobilePage.goto(`${url}blog/index.html`);

            await expect(
                mobilePage.locator(".article-card"),
            ).toHaveCount(6);

            await expect(
                mobilePage.locator(
                    ".article-card .article-reading-time",
                ).first(),
            ).toBeVisible();

            // Confirma a ausência de rolagem horizontal.
            assert.ok(
                await mobilePage.evaluate(() =>
                    document.documentElement.scrollWidth <=
                    window.innerWidth + 1,
                ),
                "O Blog não deve apresentar overflow horizontal no mobile",
            );

            // 32. Valida a página do artigo no mobile.
            await mobilePage.goto(
                `${url}blog/artigos/teste-editorial-08.html`,
            );

            await expect(
                mobilePage.locator(
                    ".article-byline .article-reading-time",
                ),
            ).toHaveText("4 min de leitura");

            const mobileBackToBlog = mobilePage.getByRole(
                "link",
                {
                    name: "Voltar para o Blog",
                    exact: true,
                },
            );

            await expect(mobileBackToBlog).toBeVisible();

            assert.ok(
                await mobilePage.evaluate(() =>
                    document.documentElement.scrollWidth <=
                    window.innerWidth + 1,
                ),
                "O artigo não deve apresentar overflow horizontal no mobile",
            );

            // 33. Valida o dimensionamento do botão.
            const navigationBox = await mobilePage
                .locator(".article-footer-navigation")
                .boundingBox();

            const buttonBox = await mobileBackToBlog.boundingBox();

            assert.ok(navigationBox);
            assert.ok(buttonBox);

            assert.ok(
                Math.abs(navigationBox.width - buttonBox.width) <= 2,
                "O botão deve ocupar toda a largura da navegação no mobile",
            );

            // 34. Valida a navegação por toque.
            await mobileBackToBlog.tap();

            await expect(mobilePage).toHaveURL(
                `${url}blog/index.html`,
            );
        } finally {
            await mobilePage.close();
        }

        console.log(
            "Responsividade mobile validada com sucesso.",
        );

    } finally {
        try {
            await browser?.close();
        } finally {
            await new Promise((resolve) =>
                server.close(resolve),
            );
        }
    }

});
