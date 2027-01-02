
import React from "react";
import { ArrowLeft, Clock } from "lucide-react";

import categories from "../../content/categories.json";

import Breadcrumbs from "../../components/blog/Breadcrumbs.jsx";
import Eyebrow from "../../components/ui/Eyebrow.jsx";
import Button from "../../components/ui/Button.jsx";
import RelatedArticles from "../../components/blog/RelatedArticles.jsx";

import { imageAttributes, optimizeArticleImages } from "../../images.js";
import { base, asset } from "../../utils/paths.js";
import { getReadingTime } from "../../utils/articles.js";

export default function Article({ article }) {
    const readingTime = getReadingTime(article.body);

    const body = optimizeArticleImages(
        article.body
            .replaceAll("../../images/", asset("images/"))
            .replaceAll("../categorias/", asset("blog/categorias/"))
            .replaceAll("../artigos/", asset("blog/artigos/"))
            .replaceAll("../../index.html", base),
    );

    return (
        <>
            <article className="shell section article-page">
                <Breadcrumbs current={article.title} />

                <Eyebrow>
                    {categories.find((c) => c[0] === article.category)?.[1]}
                </Eyebrow>

                <h1>{article.title}</h1>

                <p className="section-description">{article.summary}</p>

                <p className="card-meta article-byline">
                    <span>Por Coguis Informática</span>

                    <span aria-hidden="true">•</span>

                    <time dateTime={article.datePublished}>
                        {new Intl.DateTimeFormat("pt-BR", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            timeZone: "UTC",
                        }).format(new Date(article.datePublished + "T12:00:00Z"))}
                    </time>

                    <span aria-hidden="true">•</span>

                    <span className="article-reading-time">
                        <Clock size={14} aria-hidden="true" />
                        <span>{readingTime} min de leitura</span>
                    </span>
                </p>

                <img
                    className="article-cover"
                    {...imageAttributes(article.image)}
                    alt={article.title}
                />

                <div
                    className="prose"
                    dangerouslySetInnerHTML={{ __html: body }}
                />

                <nav
                    className="article-footer-navigation"
                    aria-label="Navegação do artigo"
                >
                    <Button
                        href={asset("blog/index.html")}
                        secondary
                        icon={ArrowLeft}
                        iconPosition="left"
                    >
                        Voltar para o Blog
                    </Button>
                </nav>

            </article>

            <RelatedArticles article={article} />
        </>
    );
}
