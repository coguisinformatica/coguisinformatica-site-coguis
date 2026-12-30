import React from "react";

// Conteúdo editorial
import articles from "./content/articles.json";

// Componentes de layout
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import Contact from "./components/layout/Contact.jsx";

// Páginas institucionais e blog
import Home from "./pages/Home.jsx";
import Blog from "./pages/blog/Blog.jsx";
import Article from "./pages/blog/Article.jsx";

// Ferramentas
import Ferramentas from "./pages/ferramentas/Ferramentas.jsx";
import GeradorOrdemServico from "./pages/ferramentas/GeradorOrdemServico.jsx";
import GeradorLaudoTecnico from "./pages/ferramentas/GeradorLaudoTecnico.jsx";
import GeradorOrcamento from "./pages/ferramentas/GeradorOrcamento.jsx";

// Utilitários
import { base } from "./utils/paths.js";

export default function App({
  pathname = typeof window !== "undefined" ? window.location.pathname : base,
}) {
  const decoded = decodeURI(pathname);

  const path = decoded.startsWith(base)
    ? decoded.slice(base.length)
    : decoded.replace(/^\//, "");

  const slug = path.split("/").pop()?.replace(".html", "");

  const isFerramentas =
    path === "ferramentas/" ||
    path === "ferramentas/index.html" ||
    path === "ferramentas";

  const isGeradorOS =
    path === "ferramentas/gerador-ordem-servico.html";

  const isGeradorLaudo =
    path === "ferramentas/gerador-laudo-tecnico.html";

  const isGeradorOrcamento =
    path === "ferramentas/gerador-orcamento.html";

  const isAreaFerramentas =
    isFerramentas ||
    isGeradorOS ||
    isGeradorLaudo ||
    isGeradorOrcamento;

  const article = path.includes("blog/artigos/")
    ? articles.find((a) => a.slug === slug)
    : null;

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo-principal">
        {isGeradorOS ? (
          <GeradorOrdemServico />
        ) : isGeradorLaudo ? (
          <GeradorLaudoTecnico />
        ) : isGeradorOrcamento ? (
          <GeradorOrcamento />
        ) : isFerramentas ? (
          <Ferramentas />
        ) : article ? (
          <Article article={article} />
        ) : path.includes("blog/") ? (
          <Blog category={path.includes("categorias/") ? slug : undefined} />
        ) : (
          <Home />
        )}

        {!isAreaFerramentas && <Contact />}
      </main>

      <Footer />
    </>
  );
}
