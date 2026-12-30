
import React from "react";

import categories from "../../content/categories.json";

import Breadcrumbs from "../../components/blog/Breadcrumbs.jsx";
import Eyebrow from "../../components/ui/Eyebrow.jsx";

import { imageAttributes, optimizeArticleImages } from "../../images.js";
import { base, asset } from "../../utils/paths.js";

export default function Article({ article }) {
    const body = optimizeArticleImages(
        article.body
            .replaceAll("../../images/", asset("images/"))
            .replaceAll("../categorias/", asset("blog/categorias/"))
            .replaceAll("../artigos/", asset("blog/artigos/"))
            .replaceAll("../../index.html", base),
    );

    return (
        <article className="shell section article-page">
            <Breadcrumbs current={article.title} />

            <Eyebrow>
                {categories.find((c) => c[0] === article.category)?.[1]}
            </Eyebrow>

            <h1>{article.title}</h1>

            <p className="section-description">{article.summary}</p>

            <p className="card-meta article-byline">
                Por Coguis Informática <span>•</span>{" "}
                <time dateTime={article.datePublished}>
                    {new Intl.DateTimeFormat("pt-BR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                    }).format(new Date(article.datePublished + "T12:00:00Z"))}
                </time>
            </p>

            <img
                className="article-cover"
                {...imageAttributes(article.image)}
                alt={article.title}
            />

            <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />
        </article>
    );
}
