import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const articles = JSON.parse(
  readFileSync("src/content/articles.json", "utf8"),
);

const categories = JSON.parse(
  readFileSync("src/content/categories.json", "utf8"),
);

const ferramentas = JSON.parse(
  readFileSync("src/content/ferramentas.json", "utf8"),
);

let server, browser, page;
const origin =
  "http://127.0.0.1:4174" +
  (process.env.TEST_BASE_PATH || "").replace(/\/$/, "");
before(async () => {
  server = spawn(
    process.execPath,
    [
      "node_modules/vite/bin/vite.js",
      "preview",
      "--host",
      "127.0.0.1",
      "--port",
      "4174",
      "--strictPort",
    ],
    { stdio: "ignore" },
  );
  let ready = false;
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(origin + "/")).ok) {
        ready = true;
        break;
      }
    } catch { }
    await new Promise((r) => setTimeout(r, 100));
  }
  assert.ok(ready, "Production preview must start");
  browser = await chromium.launch({
    executablePath:
      process.env.CHROMIUM_PATH ||
      (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    args: ["--no-sandbox"],
  });
  page = await browser.newPage();
  await page.route("**/*", (route) =>
    route.request().url().startsWith("http://127.0.0.1:4174/")
      ? route.continue()
      : route.abort(),
  );
});
after(async () => {
  await browser?.close();
  server?.kill();
});
test("all public pages render without broken loaded resources or runtime errors", async () => {
  const failures = [],
    errors = [];
  page.on("response", (r) => {
    if (r.status() >= 400) failures.push(`${r.status()} ${r.url()}`);
  });
  page.on("pageerror", (e) => errors.push(e.message));
  const paths = [
    "/",
    "/ferramentas/index.html",
    "/blog/index.html",

    ...articles.map(
      (article) => `/blog/artigos/${article.slug}.html`,
    ),

    ...categories.map(
      ([slug]) => `/blog/categorias/${slug}.html`,
    ),
  ];
  for (const path of paths) {
    assert.equal((await page.goto(origin + path)).status(), 200);
    await page.locator("h1").waitFor();
    assert.ok((await page.locator("h1").innerText()).trim());
    await page.evaluate(async () => {
      for (const img of document.images) img.loading = "eager";
      await Promise.all(
        [...document.images].map((img) => img.decode().catch(() => { })),
      );
    });
    assert.deepEqual(
      await page
        .locator("img")
        .evaluateAll((imgs) =>
          imgs.filter((i) => !i.naturalWidth).map((i) => i.src),
        ),
      [],
      path,
    );
    assert.equal(await page.locator("h1").count(), 1);
  }
  assert.deepEqual(failures, []);
  assert.deepEqual(errors, []);
});
test("mobile navigation, FAQ and responsive layout work", async () => {
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin + "/");
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `No horizontal overflow at ${width}px`,
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  await toggle.click();
  assert.equal(
    await page.locator(".menu-toggle").getAttribute("aria-expanded"),
    "true",
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await page.locator(".menu-toggle").getAttribute("aria-expanded"),
    "false",
  );
  await toggle.click();
  await page.getByRole("link", { name: "O que fazemos" }).click();
  assert.equal(
    await page.locator(".menu-toggle").getAttribute("aria-expanded"),
    "false",
  );
  await page.locator("summary").first().click();
  assert.equal(await page.locator("details").first().getAttribute("open"), "");
  assert.ok(
    (
      await page.locator(".hero-buttons a").first().getAttribute("href")
    ).includes("wa.me/5511960281070"),
  );
});


test("blog search and category empty states work, articles retain full text", async () => {
  const pageSize = 6;

  const normalize = (value) =>
    String(value ?? "")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");

  await page.goto(origin + "/blog/index.html");

  // Valida a quantidade de artigos na primeira página
  assert.equal(
    await page.locator(".article-card").count(),
    Math.min(articles.length, pageSize),
    "Quantidade incorreta de artigos na primeira página",
  );

  // Valida a pesquisa por notebook
  const searchTerm = "notebook";

  const expectedResults = articles.filter((article) =>
    normalize(
      `${article.title} ${article.summary}`,
    ).includes(normalize(searchTerm)),
  );

  assert.ok(
    expectedResults.length > 0,
    "A coleção deve possuir artigos relacionados a notebook",
  );

  await page.getByRole("searchbox").fill(searchTerm);

  assert.equal(
    await page.locator(".article-card").count(),
    Math.min(expectedResults.length, pageSize),
    "Quantidade incorreta de resultados na primeira página",
  );

  // Valida pesquisa sem resultados
  await page.getByRole("searchbox").fill("zzzzzz");

  await page
    .getByText("Nenhum conteúdo encontrado.")
    .waitFor();

  assert.equal(
    await page.locator(".article-card").count(),
    0,
    "Uma pesquisa sem resultados não deve exibir artigos",
  );

  // Valida todas as categorias cadastradas
  for (const [slug] of categories) {
    const categoryArticles = articles.filter(
      (article) => article.category === slug,
    );

    await page.goto(
      origin + `/blog/categorias/${slug}.html`,
    );

    assert.equal(
      await page.locator(".article-card").count(),
      Math.min(categoryArticles.length, pageSize),
      `Quantidade incorreta de artigos na categoria: ${slug}`,
    );

    if (categoryArticles.length === 0) {
      await page
        .getByText("Novas ideias estão chegando.")
        .waitFor();
    }
  }

  // Preserva o teste de regressão do artigo original
  await page.goto(
    origin + "/blog/artigos/notebook-esquentando.html",
  );

  assert.ok(
    (await page.locator(".prose").innerText()).length > 5000,
  );
});



test("production HTML exposes content and consistent SEO without JavaScript", async () => {
  const { readFileSync, existsSync } = await import("node:fs");
  const site = JSON.parse(readFileSync("src/content/site.json", "utf8"));
  const xml = readFileSync("dist/sitemap.xml", "utf8");
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

  const expectedUrls = [
    // Página institucional
    site.url,

    // Página principal do blog
    new URL("blog/index.html", site.url).href,

    // Artigos cadastrados
    ...articles.map((article) =>
      new URL(
        `blog/artigos/${article.slug}.html`,
        site.url,
      ).href,
    ),

    // Categorias que possuem artigos
    ...categories
      .filter(([slug]) =>
        articles.some((article) => article.category === slug),
      )
      .map(([slug]) =>
        new URL(
          `blog/categorias/${slug}.html`,
          site.url,
        ).href,
      ),

    // Ferramentas autorizadas para indexação
    ...ferramentas
      .filter((ferramenta) => ferramenta.indexable === true)
      .map((ferramenta) =>
        new URL(ferramenta.path, site.url).href,
      ),
  ];

  assert.deepEqual(
    [...urls].sort(),
    [...expectedUrls].sort(),
    "O sitemap deve conter exatamente as URLs indexáveis",
  );


  assert.equal(new Set(urls).size, urls.length);
  assert.ok(
    readFileSync("dist/robots.txt", "utf8").includes(
      `Sitemap: ${site.url}sitemap.xml`,
    ),
  );
  for (const url of urls) {
    const path = url.slice(site.url.length) || "index.html";
    const response = await fetch(
      origin + "/" + (path === "index.html" ? "" : path),
    );
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, /<h1[\s>]/);
    assert.match(html, /<div id="root">[\s\S]*Coguis/);
    assert.ok(html.includes(`href="${url}"`), `canonical ${path}`);
    assert.match(
      html,
      /name="robots" content="index, follow, max-image-preview:large"/,
    );
    const schemas = [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ];
    assert.equal(schemas.length, 1, "A single generated schema graph");
    const graph = JSON.parse(schemas[0][1])["@graph"];
    const organization = graph.find((n) => n["@type"] === "LocalBusiness");
    assert.equal(organization.name, site.name);
    assert.equal(organization.telephone, site.telephone);
    assert.equal(organization.address.streetAddress, "Rua Guarizinho, 242");
    assert.equal(organization.address.postalCode, "02530-010");
    assert.equal(organization.address.addressLocality, "São Paulo");
    assert.equal(organization.areaServed.name, "São Paulo");
    assert.equal(organization.hasMap, site.googleMaps);
    assert.deepEqual(
      organization.openingHoursSpecification.map((hours) => [
        hours.opens,
        hours.closes,
      ]),
      [
        ["08:00", "18:00"],
        ["09:00", "13:00"],
      ],
    );
    assert.equal(organization.openingHoursSpecification[0].dayOfWeek.length, 5);
    assert.deepEqual(organization.openingHoursSpecification[1].dayOfWeek, [
      "https://schema.org/Saturday",
    ]);
    assert.equal(
      organization.aggregateRating,
      undefined,
      "Do not fabricate ratings",
    );
    const posting = graph.find((n) => n["@type"] === "BlogPosting");
    if (posting) {
      assert.ok(existsSync("dist/" + posting.image[0].slice(site.url.length)));
      assert.match(posting.datePublished, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(html.includes('class="prose"'));
    }
  }
  for (const path of [
    "blog/categorias/dicas.html",
    "blog/templates/article-template.html",
  ]) {
    assert.match(
      readFileSync(`dist/${path}`, "utf8"),
      /name="robots" content="noindex, follow"/,
    );
    assert.ok(!urls.includes(site.url + path));
  }
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  try {
    const staticPage = await noJs.newPage();
    await staticPage.goto(origin + "/");
    assert.ok(
      (await staticPage.locator("h1").innerText()).includes("Tecnologia"),
    );
    assert.ok(
      (
        await staticPage
          .getByRole("link", { name: /Fale com a Coguis/ })
          .getAttribute("href")
      ).includes("wa.me/"),
    );
    await staticPage
      .getByRole("heading", { name: "Horário de atendimento" })
      .waitFor();
    assert.ok(
      (await staticPage.locator(".business-details").innerText()).includes(
        "08h00 às 18h00",
      ),
    );
    assert.ok(
      (await staticPage.locator(".business-details").innerText()).includes(
        "Domingo: fechado",
      ),
    );
    assert.ok(
      (
        await staticPage
          .getByRole("link", { name: "Agendar atendimento pelo WhatsApp" })
          .getAttribute("href")
      ).includes("wa.me/5511960281070?text="),
    );
    await staticPage.goto(origin + "/blog/artigos/notebook-esquentando.html");
    assert.ok((await staticPage.locator(".prose").innerText()).length > 5000);
  } finally {
    await noJs.close();
  }
});

test("responsive images preserve originals and use much smaller WebP resources", async () => {
  const { readFileSync, statSync, existsSync } = await import("node:fs");
  const manifest = JSON.parse(readFileSync(".generated/images.json", "utf8"));
  let originals = 0,
    optimized = 0;
  for (const [source, image] of Object.entries(manifest)) {
    assert.ok(existsSync(source));
    originals += statSync(source).size;
    for (const variant of image.variants) {
      assert.ok(existsSync(`dist/${variant.path}`));
      assert.ok(variant.width <= image.width);
    }
    optimized += statSync(`dist/${image.variants.at(-1).path}`).size;
  }
  assert.ok(
    optimized < originals * 0.25,
    "Largest responsive variants should reduce source bytes by at least 75%",
  );
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
  });
  try {
    const p = await mobile.newPage();
    await p.route("**/*", (r) =>
      r.request().url().startsWith("http://127.0.0.1:4174/")
        ? r.continue()
        : r.abort(),
    );
    await p.goto(origin + "/");
    await p.locator(".mascot").evaluate((img) => img.decode());
    assert.match(
      await p.locator(".mascot").evaluate((img) => img.currentSrc),
      /-480\.webp$/,
    );
    for (const path of [
      "/",
      "/blog/artigos/notebook-esquentando.html",
      "/blog/artigos/o-que-e-presenca-digital.html",
    ]) {
      await p.goto(origin + path);
      const images = await p
        .locator("main img")
        .evaluateAll((imgs) =>
          imgs.map((img) => ({
            src: img.getAttribute("src"),
            srcset: img.getAttribute("srcset"),
            width: img.getAttribute("width"),
            height: img.getAttribute("height"),
          })),
        );
      assert.ok(images.length > 0);
      assert.ok(
        images.every(
          (i) =>
            i.src.endsWith(".webp") &&
            i.srcset &&
            Number(i.width) > 0 &&
            Number(i.height) > 0,
        ),
      );
    }
  } finally {
    await mobile.close();
  }
});

test("contact clicks measure channel and placement without message or destination data", async () => {
  await page.goto(origin + "/");
  await page.evaluate(() => {
    window.contactEvents = [];
    window.gtag = (...args) => window.contactEvents.push(args);
    // Registered after the application listener so the event is measured before navigation is cancelled.
    document.addEventListener("click", (e) => {
      if (e.target.closest("a")) e.preventDefault();
    });
  });
  await page.locator(".hero-buttons a").first().click();
  await page
    .getByRole("link", { name: "Agendar atendimento pelo WhatsApp" })
    .click();
  await page.locator('footer a[href^="tel:"]').click();
  await page.locator('footer a[href^="mailto:"]').click();
  const events = await page.evaluate(() => window.contactEvents);
  assert.deepEqual(
    events.map((e) => [e[0], e[1], e[2].contact_method, e[2].placement]),
    [
      ["event", "contact_click", "whatsapp", "hero"],
      ["event", "contact_click", "whatsapp", "contact"],
      ["event", "contact_click", "phone", "footer"],
      ["event", "contact_click", "email", "footer"],
    ],
  );
  for (const event of events)
    assert.deepEqual(Object.keys(event[2]).sort(), [
      "contact_method",
      "placement",
      "transport_type",
    ]);
  await page.locator('footer a[href$="blog/index.html"]').click();
  assert.equal((await page.evaluate(() => window.contactEvents)).length, 4);
  await page.evaluate(() => {
    window.gtag = undefined;
  });
  await page.locator(".hero-buttons a").first().click();
  assert.equal((await page.evaluate(() => window.contactEvents)).length, 4);
});

test("tools page navigation and responsive layout work", async () => {

  for (const width of [360, 390, 768, 1440]) {

    await page.setViewportSize({
      width,
      height: 900
    });

    await page.goto(origin + "/ferramentas/index.html");

    assert.equal(
      await page.locator("h1").count(),
      1
    );

    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      ),
      `No horizontal overflow at ${width}px`
    );
  }

  await page.goto(origin + "/");

  await page
    .locator("header")
    .getByRole("link", {
      name: "Ferramentas",
      exact: true
    })
    .click();

  assert.equal(
    page.url(),
    origin + "/ferramentas/index.html"
  );

  const ferramentas = [
    "Gerador de Ordens de Serviço",
    "Gerador de Laudos Técnicos",
    "Gerador de Orçamentos",
    "Precificação de Serviços"
  ];

  for (const ferramenta of ferramentas) {

    await page.getByRole("heading", {
      name: ferramenta,
      exact: true
    }).waitFor();

  }

});

test("service order generator validates data and downloads PDF", async () => {

  await page.setViewportSize({
    width: 1440,
    height: 900,
  });

  await page.goto(
    origin + "/ferramentas/gerador-ordem-servico.html"
  );

  // Verifica o formulário vazio

  assert.equal(
    await page.locator("#form-ordem-servico")
      .evaluate((form) => form.checkValidity()),
    false
  );

  // Dados da assistência técnica

  await page.getByLabel(
    "Nome da assistência técnica",
    { exact: true }
  ).fill("Coguis Informática");

  // Dados do cliente

  await page.getByLabel(
    "Nome do cliente",
    { exact: true }
  ).fill("Cliente Teste");

  // Dados do equipamento

  await page.getByLabel(
    "Tipo de equipamento",
    { exact: true }
  ).selectOption("Notebook");

  // Dados do atendimento

  await page.getByLabel(
    "Número da ordem de serviço"
  ).fill("TESTE-001");

  await page.getByLabel(
    "Data de entrada"
  ).fill("2026-12-28");

  await page.getByLabel(
    "Defeito relatado pelo cliente"
  ).fill("Lentidão e superaquecimento");

  // Adiciona um serviço

  await page.getByRole("button", {
    name: "Adicionar serviço",
    exact: true,
  }).click();

  // Adiciona uma peça

  await page.getByRole("button", {
    name: "Adicionar peça",
    exact: true,
  }).click();

  const secaoItens = page.getByRole("group", {
    name: "Serviços e peças",
    exact: true,
  });

  const descricoes = secaoItens.locator('input[type="text"]');
  const numeros = secaoItens.locator('input[type="number"]');

  // Primeiro item

  await descricoes.nth(0).fill("Limpeza preventiva");
  await numeros.nth(0).fill("1");
  await numeros.nth(1).fill("150.00");

  // Segundo item

  await descricoes.nth(1).fill("SSD 480 GB");
  await numeros.nth(2).fill("1");
  await numeros.nth(3).fill("250.00");

  // Testa uma data de entrega inválida

  await page.getByLabel(
    /Previsão de entrega/
  ).fill("2026-12-20");

  await page.getByRole("button", {
    name: "Pré-visualizar ordem de serviço",
    exact: true,
  }).click();

  await page.getByRole("alert").filter({
    hasText: "A previsão de entrega não pode ser anterior",
  }).waitFor();

  // Corrige a data

  await page.getByLabel(
    /Previsão de entrega/
  ).fill("2026-12-30");

  // Gera a pré-visualização

  await page.getByRole("button", {
    name: "Pré-visualizar ordem de serviço",
    exact: true,
  }).click();

  const previa = page.locator(".os-documento");

  await previa.waitFor();

  const conteudo = await previa.innerText();

  assert.ok(conteudo.includes("Cliente Teste"));
  assert.ok(conteudo.includes("Limpeza preventiva"));
  assert.ok(conteudo.includes("SSD 480 GB"));

  assert.match(conteudo, /R\$\s*400,00/);

  // Gera e baixa o PDF

  const [download] = await Promise.all([
    page.waitForEvent("download"),

    page.getByRole("button", {
      name: "Baixar PDF",
      exact: true,
    }).click(),
  ]);

  assert.equal(
    download.suggestedFilename(),
    "ordem-de-servico-TESTE-001.pdf"
  );

  assert.equal(await download.failure(), null);

  // Verifica a assinatura do arquivo PDF

  const { readFileSync } = await import("node:fs");

  const caminho = await download.path();

  const arquivo = readFileSync(caminho);

  assert.equal(
    arquivo.subarray(0, 5).toString(),
    "%PDF-"
  );

  assert.ok(arquivo.length > 100);

});

test("service order generator works on mobile and desktop", async () => {

  await page.goto(
    origin + "/ferramentas/gerador-ordem-servico.html"
  );

  const larguras = [360, 390, 768, 1440];

  // Função de verificação da largura da página

  async function verificarResponsividade(largura, etapa) {

    await page.setViewportSize({
      width: largura,
      height: 900,
    });

    const medidas = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      conteudo: document.documentElement.scrollWidth,
    }));

    assert.ok(
      medidas.conteudo <= medidas.viewport + 1,
      `${etapa}: overflow horizontal em ${largura}px. ` +
      `Conteúdo: ${medidas.conteudo}px. ` +
      `Viewport: ${medidas.viewport}px.`
    );
  }

  // Testa o formulário vazio

  for (const largura of larguras) {

    await verificarResponsividade(
      largura,
      "Formulário vazio"
    );
  }

  // Simula a utilização pelo celular

  await page.setViewportSize({
    width: 390,
    height: 844,
  });

  await page.locator("#assistencia-nome")
    .fill("Coguis Informática");

  await page.locator("#cliente-nome")
    .fill("Cliente Teste");

  await page.locator("#equipamento-tipo")
    .selectOption("Notebook");

  await page.locator("#atendimento-numeroOS")
    .fill("OS-RESPONSIVO-001");

  await page.locator("#atendimento-dataEntrada")
    .fill("2026-12-28");

  await page.locator("#atendimento-defeitoRelatado")
    .fill("Equipamento apresentando lentidão e superaquecimento.");

  // Adiciona serviço pelo celular

  await page.getByRole("button", {
    name: "Adicionar serviço",
    exact: true,
  }).click();

  const secaoItens = page.getByRole("group", {
    name: "Serviços e peças",
    exact: true,
  });

  await secaoItens.getByLabel("Descrição", {
    exact: true,
  }).fill("Limpeza preventiva e manutenção do equipamento");

  await secaoItens.getByLabel("Quantidade", {
    exact: true,
  }).fill("1");

  await secaoItens.getByLabel("Valor unitário (R$)", {
    exact: true,
  }).fill("150.00");

  // Testa o formulário preenchido

  for (const largura of larguras) {

    await verificarResponsividade(
      largura,
      "Formulário preenchido"
    );
  }

  // Pré-visualização pelo celular

  await page.setViewportSize({
    width: 390,
    height: 844,
  });

  await page.getByRole("button", {
    name: "Pré-visualizar ordem de serviço",
    exact: true,
  }).click();

  await page.locator(".os-documento").waitFor();

  // Testa a pré-visualização em todas as telas

  for (const largura of larguras) {

    await verificarResponsividade(
      largura,
      "Pré-visualização"
    );
  }

  assert.match(
    await page.locator(".os-documento").innerText(),
    /R\$\s*150,00/
  );

});

test("service order protects data when JavaScript is unavailable", async () => {

  const caminho = "/ferramentas/gerador-ordem-servico.html";

  // Verifica que o HTML não carrega o Google Analytics

  const resposta = await fetch(origin + caminho);
  const html = await resposta.text();

  assert.equal(resposta.status, 200);

  assert.doesNotMatch(
    html,
    /googletagmanager\.com\/gtag\/js/
  );

  // Simula navegador com JavaScript desabilitado

  const contexto = await browser.newContext({
    javaScriptEnabled: false,
  });

  try {

    const pagina = await contexto.newPage();

    await pagina.goto(origin + caminho);

    await pagina.getByRole("heading", {
      name: "Gerador de Ordem de Serviço",
      exact: true,
    }).waitFor();

    assert.equal(
      await pagina.locator("#form-ordem-servico").count(),
      0
    );

    await pagina.getByText(
      "Para utilizar o gerador, habilite o JavaScript no navegador.",
      { exact: true }
    ).waitFor();

  } finally {

    await contexto.close();
  }

});

// Auxiliar para preencher os dados obrigatórios do laudo

async function preencherLaudoTeste(pagina) {

  await pagina.locator("#form-laudo-tecnico").waitFor();

  await pagina.locator("#assistencia-nome")
    .fill("Coguis Informática");

  await pagina.locator("#cliente-nome")
    .fill("Cliente Teste");

  await pagina.locator("#equipamento-tipo")
    .selectOption("Notebook");

  await pagina.locator("#laudo-numeroLaudo")
    .fill("TESTE-001");

  await pagina.locator("#laudo-dataLaudo")
    .fill("2026-12-29");

  await pagina.locator("#laudo-responsavelTecnico")
    .fill("Técnico Teste");

  await pagina.locator("#avaliacao-problemaRelatado")
    .fill("Equipamento não inicializa.");

  await pagina.locator("#avaliacao-testesRealizados")
    .fill("Testes de armazenamento e memória.");

  await pagina.locator("#avaliacao-diagnostico")
    .fill("Falha identificada no armazenamento.");

  await pagina.locator("#avaliacao-conclusao")
    .fill("Recomendada a substituição do SSD.");

}


// Teste 1: validação e geração do PDF

test("technical report generator validates data and downloads PDF", async () => {

  await page.setViewportSize({
    width: 1440,
    height: 900
  });

  await page.goto(
    origin + "/ferramentas/index.html"
  );

  await page.getByRole("link", {
    name: /Gerar laudo técnico/
  }).click();

  assert.equal(
    page.url(),
    origin + "/ferramentas/gerador-laudo-tecnico.html"
  );

  const formulario = page.locator("#form-laudo-tecnico");

  await formulario.waitFor();

  // Verifica o formulário vazio

  assert.equal(
    await formulario.evaluate((form) => form.checkValidity()),
    false
  );

  await preencherLaudoTeste(page);

  // Testa um campo obrigatório preenchido apenas com espaços

  await page.locator("#cliente-nome").fill("   ");

  const botaoPrevia = page.getByRole("button", {
    name: "Pré-visualizar laudo técnico",
    exact: true
  });

  await botaoPrevia.click();

  await page.getByRole("alert").filter({
    hasText: "Preencha o campo: Nome do cliente."
  }).waitFor();

  await page.locator("#cliente-nome").fill("Cliente Teste");

  // Testa um ano inválido

  await page.locator("#laudo-dataLaudo")
    .fill("0026-12-29");

  await botaoPrevia.click();

  await page.getByRole("alert").filter({
    hasText: "Informe um ano de emissão válido."
  }).waitFor();

  // Corrige a data

  await page.locator("#laudo-dataLaudo")
    .fill("2026-12-29");

  // Cria uma imagem de teste localmente

  const imagemBase64 = await page.evaluate(() => {

    const canvas = document.createElement("canvas");

    canvas.width = 40;
    canvas.height = 40;

    const contexto = canvas.getContext("2d");

    contexto.fillStyle = "#9464e8";
    contexto.fillRect(0, 0, 40, 40);

    return canvas.toDataURL("image/png").split(",")[1];

  });

  await page.locator("#logo-assistencia").setInputFiles({

    name: "logo-teste.png",
    mimeType: "image/png",
    buffer: Buffer.from(imagemBase64, "base64")

  });

  await page.getByAltText(
    "Pré-visualização da logomarca",
    { exact: true }
  ).waitFor();

  // Gera a pré-visualização

  await botaoPrevia.click();

  const previa = page.locator(".laudo-documento");

  await previa.waitFor();

  const conteudo = await previa.innerText();

  assert.ok(conteudo.includes("Cliente Teste"));
  assert.ok(conteudo.includes("Notebook"));
  assert.ok(conteudo.includes("29/12/2026"));
  assert.ok(conteudo.includes("Técnico Teste"));
  assert.ok(conteudo.includes("Falha identificada no armazenamento."));

  assert.equal(
    await previa.locator("img").count(),
    1
  );

  // Baixa o PDF

  const [download] = await Promise.all([

    page.waitForEvent("download"),

    page.getByRole("button", {
      name: "Baixar PDF",
      exact: true
    }).click()

  ]);

  assert.equal(
    download.suggestedFilename(),
    "laudo-tecnico-TESTE-001.pdf"
  );

  assert.equal(await download.failure(), null);

  const { readFileSync } = await import("node:fs");

  const arquivo = readFileSync(await download.path());

  assert.equal(
    arquivo.subarray(0, 5).toString(),
    "%PDF-"
  );

  assert.ok(arquivo.length > 100);

});


// Teste 2: responsividade e textos extensos

test("technical report generator works on mobile and handles long texts", async () => {

  await page.setViewportSize({
    width: 390,
    height: 844
  });

  await page.goto(
    origin + "/ferramentas/gerador-laudo-tecnico.html"
  );

  await preencherLaudoTeste(page);

  const textoExtenso = (
    "Foram realizados testes técnicos no equipamento. "
  ).repeat(100).slice(0, 2000);

  const camposExtensos = [
    "problemaRelatado",
    "condicaoEquipamento",
    "testesRealizados",
    "diagnostico",
    "conclusao",
    "recomendacoes",
    "observacoes"
  ];

  // Preenche os campos com textos extensos

  for (const campo of camposExtensos) {

    await page.locator(`#avaliacao-${campo}`)
      .fill(textoExtenso);

  }

  // Verifica o contador de caracteres

  assert.match(

    await page.locator(
      "#avaliacao-diagnostico-contagem"
    ).innerText(),

    /2000\s*\/\s*2000 caracteres/

  );

  // Abre a pré-visualização

  await page.getByRole("button", {
    name: "Pré-visualizar laudo técnico",
    exact: true
  }).click();

  await page.locator(".laudo-documento").waitFor();

  // Testa diferentes tamanhos de tela

  for (const largura of [360, 390, 768, 1440]) {

    await page.setViewportSize({
      width: largura,
      height: 900
    });

    const medidas = await page.evaluate(() => ({

      viewport: document.documentElement.clientWidth,
      conteudo: document.documentElement.scrollWidth

    }));

    assert.ok(
      medidas.conteudo <= medidas.viewport + 1,
      `Overflow horizontal em ${largura}px`
    );

  }

  // Gera um PDF extenso pelo celular

  await page.setViewportSize({
    width: 390,
    height: 844
  });

  const [download] = await Promise.all([

    page.waitForEvent("download"),

    page.getByRole("button", {
      name: "Baixar PDF",
      exact: true
    }).click()

  ]);

  assert.equal(await download.failure(), null);

  const { readFileSync } = await import("node:fs");

  const arquivo = readFileSync(await download.path());

  assert.equal(
    arquivo.subarray(0, 5).toString(),
    "%PDF-"
  );

  // Verifica se o PDF contém várias páginas

  const paginas = [
    ...arquivo.toString("latin1")
      .matchAll(/\/Type\s*\/Page\b/g)
  ].length;

  assert.ok(
    paginas > 1,
    "O laudo extenso deve possuir várias páginas."
  );

});


// Teste 3: privacidade sem JavaScript

test("technical report protects data when JavaScript is unavailable", async () => {

  const caminho =
    "/ferramentas/gerador-laudo-tecnico.html";

  const resposta = await fetch(origin + caminho);

  const html = await resposta.text();

  assert.equal(resposta.status, 200);

  // Verifica ausência do Google Analytics

  assert.doesNotMatch(
    html,
    /googletagmanager\.com\/gtag\/js/
  );

  const contexto = await browser.newContext({
    javaScriptEnabled: false
  });

  try {

    const pagina = await contexto.newPage();

    await pagina.goto(origin + caminho);

    await pagina.getByRole("heading", {
      name: "Gerador de Laudos Técnicos",
      exact: true
    }).waitFor();

    // O formulário não deve aparecer sem JavaScript

    assert.equal(

      await pagina.locator(
        "#form-laudo-tecnico"
      ).count(),

      0

    );

    await pagina.getByText(
      "Para utilizar o gerador, habilite o JavaScript no navegador.",
      { exact: true }
    ).waitFor();

  } finally {

    await contexto.close();

  }

});

// Auxiliar para preencher os dados obrigatórios

async function preencherOrcamentoTeste(pagina) {

  await pagina.locator("#form-orcamento").waitFor();

  await pagina.locator("#empresa-nome")
    .fill("Empresa Teste");

  await pagina.locator("#cliente-nome")
    .fill("Cliente Teste");

  await pagina.locator("#orcamento-numeroOrcamento")
    .fill("TESTE-001");

  await pagina.locator("#orcamento-dataEmissao")
    .fill("2026-12-29");

  await pagina.locator("#orcamento-titulo")
    .fill("Instalação de rede");

}


// Teste 1: validação, cálculos e geração do PDF

test("budget generator validates data and downloads PDF", async () => {

  await page.setViewportSize({
    width: 1440,
    height: 900
  });

  await page.goto(
    origin + "/ferramentas/index.html"
  );

  await page.getByRole("link", {
    name: /Gerar orçamento/
  }).click();

  assert.equal(
    page.url(),
    origin + "/ferramentas/gerador-orcamento.html"
  );

  const formulario = page.locator("#form-orcamento");

  await formulario.waitFor();

  // Verifica o formulário vazio

  assert.equal(
    await formulario.evaluate(
      (form) => form.checkValidity()
    ),
    false
  );

  await preencherOrcamentoTeste(page);

  const botaoPrevia = page.getByRole("button", {
    name: "Pré-visualizar orçamento",
    exact: true
  });

  // Testa um orçamento sem itens

  await botaoPrevia.click();

  await page.getByRole("alert").filter({
    hasText: "Adicione pelo menos um produto ou serviço"
  }).waitFor();

  // Adiciona um serviço

  await page.getByRole("button", {
    name: "Adicionar serviço",
    exact: true
  }).click();

  const nomeServico = page.getByLabel(
    /Nome do serviço/
  );

  await nomeServico.fill("Consultoria técnica");

  const servico = nomeServico.locator(
    "xpath=ancestor::fieldset[1]"
  );

  await servico.getByLabel(/Quantidade/)
    .fill("2,5");

  await servico.getByLabel(/Valor unitário/)
    .fill("120,00");

  // Adiciona um produto

  await page.getByRole("button", {
    name: "Adicionar produto",
    exact: true
  }).click();

  const nomeProduto = page.getByLabel(
    /Nome do produto ou material/
  );

  await nomeProduto.fill("Cabo de rede");

  const produto = nomeProduto.locator(
    "xpath=ancestor::fieldset[1]"
  );

  await produto.getByLabel(/Quantidade/)
    .fill("25,5");

  await produto.getByLabel(/Valor unitário/)
    .fill("3,80");

  // Despesas adicionais

  await page.locator("#orcamento-despesas-adicionais")
    .fill("30,00");

  // Testa desconto inválido

  await page.locator("#orcamento-desconto")
    .fill("400,00");

  await botaoPrevia.click();

  await page.getByRole("alert").filter({
    hasText: "O desconto não pode ultrapassar o subtotal"
  }).waitFor();

  // Corrige o desconto

  await page.locator("#orcamento-desconto")
    .fill("20,00");

  // Testa a validade da proposta

  await page.locator("#orcamento-dataValidade")
    .fill("2026-12-28");

  await botaoPrevia.click();

  await page.getByRole("alert").filter({
    hasText: "A validade da proposta não pode ser anterior"
  }).waitFor();

  // Corrige a validade

  await page.locator("#orcamento-dataValidade")
    .fill("2027-01-10");

  // Gera a pré-visualização

  await botaoPrevia.click();

  const previa = page.locator(".orcamento-documento");

  await previa.waitFor();

  const conteudo = await previa.innerText();

  assert.ok(conteudo.includes("Empresa Teste"));
  assert.ok(conteudo.includes("Cliente Teste"));
  assert.ok(conteudo.includes("Consultoria técnica"));
  assert.ok(conteudo.includes("Cabo de rede"));

  // Confere o valor final

  assert.match(
    await previa.locator(".orcamento-total").innerText(),
    /R\$\s*406,90/
  );

  // Baixa o PDF

  const [download] = await Promise.all([

    page.waitForEvent("download"),

    page.getByRole("button", {
      name: "Baixar PDF",
      exact: true
    }).click()

  ]);

  assert.equal(
    download.suggestedFilename(),
    "orcamento-TESTE-001.pdf"
  );

  assert.equal(await download.failure(), null);

  // Verifica se o arquivo é realmente um PDF

  const { readFileSync } = await import("node:fs");

  const arquivo = readFileSync(
    await download.path()
  );

  assert.equal(
    arquivo.subarray(0, 5).toString(),
    "%PDF-"
  );

  assert.ok(arquivo.length > 100);

});

test("budget generator works on mobile and handles long texts", async () => {

  await page.setViewportSize({
    width: 390,
    height: 844
  });

  await page.goto(
    origin + "/ferramentas/gerador-orcamento.html"
  );

  await preencherOrcamentoTeste(page);

  // Cria um texto com exatamente 2000 caracteres

  const textoExtenso = (
    "Descrição detalhada das especificações e condições do orçamento. "
  ).repeat(100).slice(0, 2000);

  await page.locator("#orcamento-descricao")
    .fill(textoExtenso);

  await page.locator("#condicoes-observacoes")
    .fill(textoExtenso);

  // Adiciona um serviço

  await page.getByRole("button", {
    name: "Adicionar serviço",
    exact: true
  }).click();

  const nomeServico = page.getByLabel(
    /Nome do serviço/
  );

  await nomeServico.fill("Serviço extenso");

  const servico = nomeServico.locator(
    "xpath=ancestor::fieldset[1]"
  );

  await servico.getByLabel(
    /Descrição detalhada do serviço/
  ).fill(textoExtenso);

  await servico.getByLabel(/Quantidade/)
    .fill("2,5");

  await servico.getByLabel(/Valor unitário/)
    .fill("120,00");

  // Adiciona um produto

  await page.getByRole("button", {
    name: "Adicionar produto",
    exact: true
  }).click();

  const nomeProduto = page.getByLabel(
    /Nome do produto ou material/
  );

  await nomeProduto.fill("Material de instalação");

  const produto = nomeProduto.locator(
    "xpath=ancestor::fieldset[1]"
  );

  await produto.getByLabel(
    /Especificações do produto/
  ).fill(textoExtenso);

  await produto.getByLabel(/Quantidade/)
    .fill("25,5");

  await produto.getByLabel(/Valor unitário/)
    .fill("3,80");

  // Testa unidade personalizada

  await produto.getByLabel(/Unidade de medida/)
    .selectOption({ label: "Personalizada" });

  await produto.getByLabel(
    /Informe a unidade personalizada/
  ).fill("metro linear");

  // Verifica o contador de caracteres

  await produto.getByText(
    /2000\s*\/\s*2000 caracteres/
  ).waitFor();

  // Verifica a responsividade

  async function verificarResponsividade() {

    for (const largura of [320, 375, 390, 768, 1440]) {

      await page.setViewportSize({
        width: largura,
        height: 900
      });

      const medidas = await page.evaluate(() => ({

        viewport: document.documentElement.clientWidth,
        conteudo: document.documentElement.scrollWidth

      }));

      assert.ok(

        medidas.conteudo <= medidas.viewport + 1,

        `Overflow horizontal em ${largura}px`

      );
    }
  }

  // Testa o formulário preenchido

  await verificarResponsividade();

  // Gera a pré-visualização pelo celular

  await page.setViewportSize({
    width: 390,
    height: 844
  });

  await page.getByRole("button", {
    name: "Pré-visualizar orçamento",
    exact: true
  }).click();

  const previa = page.locator(".orcamento-documento");

  await previa.waitFor();

  // Confere a preservação das descrições

  const descricoes = await previa
    .locator(".orcamento-item-descricao")
    .allTextContents();

  assert.equal(descricoes.length, 2);

  for (const descricao of descricoes) {

    assert.ok(
      descricao.includes(textoExtenso)
    );

  }

  assert.ok(
    (await previa.innerText()).includes("metro linear")
  );

  // Testa a responsividade da pré-visualização

  await verificarResponsividade();

  // Gera um PDF extenso pelo celular

  await page.setViewportSize({
    width: 390,
    height: 844
  });

  const [download] = await Promise.all([

    page.waitForEvent("download"),

    page.getByRole("button", {
      name: "Baixar PDF",
      exact: true
    }).click()

  ]);

  assert.equal(await download.failure(), null);

  const { readFileSync } = await import("node:fs");

  const arquivo = readFileSync(
    await download.path()
  );

  assert.equal(
    arquivo.subarray(0, 5).toString(),
    "%PDF-"
  );

  // Verifica se o PDF possui múltiplas páginas

  const paginas = [

    ...arquivo.toString("latin1")
      .matchAll(/\/Type\s*\/Page\b/g)

  ].length;

  assert.ok(
    paginas > 1,
    "O orçamento extenso deve possuir várias páginas."
  );

});

test("budget generator protects data when JavaScript is unavailable", async () => {

  const caminho =
    "/ferramentas/gerador-orcamento.html";

  const resposta = await fetch(origin + caminho);

  const html = await resposta.text();

  assert.equal(resposta.status, 200);

  // Verifica a ausência do Google Analytics no HTML

  assert.doesNotMatch(
    html,
    /googletagmanager\.com\/gtag\/js/
  );

  // Simula um navegador com JavaScript desabilitado

  const contexto = await browser.newContext({
    javaScriptEnabled: false
  });

  try {

    const pagina = await contexto.newPage();

    await pagina.goto(origin + caminho);

    await pagina.getByRole("heading", {
      name: "Gerador de Orçamentos",
      exact: true
    }).waitFor();

    // O formulário não deve aparecer sem JavaScript

    assert.equal(

      await pagina.locator("#form-orcamento").count(),

      0
    );

    // Verifica a mensagem de orientação

    await pagina.getByText(
      "Para utilizar o gerador, habilite o JavaScript no navegador.",
      { exact: true }
    ).waitFor();

  } finally {

    await contexto.close();

  }

});