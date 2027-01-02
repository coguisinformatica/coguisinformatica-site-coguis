
import React, { useState, useRef } from "react";
import { Sparkles, ArrowRight, X } from "lucide-react";

import articles from "../../content/articles.json";
import categories from "../../content/categories.json";

import Breadcrumbs from "../../components/blog/Breadcrumbs.jsx";
import ArticleCard from "../../components/blog/ArticleCard.jsx";
import Eyebrow from "../../components/ui/Eyebrow.jsx";
import Pagination from "../../components/blog/Pagination.jsx";

import { asset } from "../../utils/paths.js";
import { filterArticles, paginateArticles } from "../../utils/articles.js";

export default function Blog({ category }) {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);

    const searchRef = useRef(null);

    const visible = filterArticles(articles, {
        category,
        query,
    });

    const pagination = paginateArticles(visible, page, 6);

    const name = categories.find((c) => c[0] === category)?.[1];

    const hasQuery = Boolean(query.trim());

    function handleSearch(value) {
        setQuery(value);
        setPage(1);
    }

    function clearSearch() {
        handleSearch("");
        searchRef.current?.focus();
    }

    return (
        <section className="shell section blog-page">
            <Breadcrumbs current={name} />

            <Eyebrow>BLOG DA COGUIS</Eyebrow>

            <h1>
                {name || "Um upgrade no"}
                {!name && (
                    <>
                        <br />
                        <span>seu conhecimento.</span>
                    </>
                )}
            </h1>

            <p className="section-description">
                Tecnologia explicada com cuidado. Dicas, ideias e soluções para o seu
                dia a dia.
            </p>

            <label className="search-label" htmlFor="search">
                Encontre um conteúdo
            </label>

            <div className="blog-search">
                <input
                    ref={searchRef}
                    id="search"
                    type="search"
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Busque por notebook, presença digital…"
                />

                {query.length > 0 && (
                    <button
                        type="button"
                        className="blog-search-clear"
                        aria-label="Limpar pesquisa"
                        onClick={clearSearch}
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                )}
            </div>

            <nav
                className="category-tabs"
                aria-label="Categorias do blog"
            >
                <a
                    className={!category ? "active" : ""}
                    href={asset("blog/index.html")}
                    aria-current={!category ? "page" : undefined}
                >
                    Todos
                </a>

                {categories.map(([slug, label]) => (
                    <a
                        key={slug}
                        className={category === slug ? "active" : ""}
                        href={asset(`blog/categorias/${slug}.html`)}
                        aria-current={
                            category === slug ? "page" : undefined
                        }
                    >
                        {label}
                    </a>
                ))}
            </nav>

            <p
                className="blog-results-count"
                role="status"
                aria-live="polite"
                aria-atomic="true"
            >
                {visible.length === 1
                    ? "1 artigo encontrado"
                    : `${visible.length} artigos encontrados`}
            </p>

            <div className="article-grid">
                {pagination.items.map((a) => (
                    <ArticleCard key={a.slug} article={a} />
                ))}
            </div>

            <Pagination
                pagination={pagination}
                onPageChange={setPage}
            />

            {!visible.length && (
                <div className="empty-state">
                    <Sparkles aria-hidden="true" />

                    <h2>
                        {hasQuery
                            ? "Nenhum conteúdo encontrado."
                            : "Novas ideias estão chegando."}
                    </h2>

                    <p>
                        {hasQuery
                            ? "Tente buscar por outro assunto ou limpe sua busca."
                            : "Enquanto isso, explore os artigos já publicados no blog."}
                    </p>

                    {hasQuery ? (
                        <button
                            type="button"
                            className="text-link blog-reset-search"
                            onClick={clearSearch}
                        >
                            Limpar busca <X size={18} aria-hidden="true" />
                        </button>
                    ) : (
                        <a
                            className="text-link"
                            href={asset("blog/index.html")}
                        >
                            Ver todos os artigos <ArrowRight size={18} />
                        </a>
                    )}
                </div>
            )}
        </section>
    );
}
