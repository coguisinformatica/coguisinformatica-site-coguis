
import React, { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

import articles from "../../content/articles.json";
import categories from "../../content/categories.json";

import Breadcrumbs from "../../components/blog/Breadcrumbs.jsx";
import ArticleCard from "../../components/blog/ArticleCard.jsx";
import Eyebrow from "../../components/ui/Eyebrow.jsx";

import { asset } from "../../utils/paths.js";

export default function Blog({ category }) {
    const [query, setQuery] = useState("");

    const visible = articles.filter(
        (a) =>
            (!category || a.category === category) &&
            `${a.title} ${a.summary}`.toLowerCase().includes(query.toLowerCase()),
    );

    const name = categories.find((c) => c[0] === category)?.[1];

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

            <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busque por notebook, presença digital…"
            />

            <div className="category-tabs">
                <a
                    className={!category ? "active" : ""}
                    href={asset("blog/index.html")}
                >
                    Todos
                </a>

                {categories.map(([slug, label]) => (
                    <a
                        key={slug}
                        className={category === slug ? "active" : ""}
                        href={asset(`blog/categorias/${slug}.html`)}
                    >
                        {label}
                    </a>
                ))}
            </div>

            <div className="article-grid">
                {visible.map((a) => (
                    <ArticleCard key={a.slug} article={a} />
                ))}
            </div>

            {!visible.length && (
                <div className="empty-state">
                    <Sparkles />

                    <h2>
                        {query
                            ? "Nenhum conteúdo encontrado."
                            : "Novas ideias estão chegando."}
                    </h2>

                    <p>
                        {query
                            ? "Tente buscar por outro assunto ou limpe sua busca."
                            : "Enquanto isso, explore os artigos já publicados no blog."}
                    </p>

                    <a className="text-link" href={asset("blog/index.html")}>
                        Ver todos os artigos <ArrowRight size={18} />
                    </a>
                </div>
            )}
        </section>
    );
}
