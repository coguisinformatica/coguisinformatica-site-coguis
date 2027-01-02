
import React from "react";

import articles from "../../content/articles.json";

import ArticleCard from "./ArticleCard.jsx";
import Eyebrow from "../ui/Eyebrow.jsx";

import { getRelatedArticles } from "../../utils/articles.js";

export default function RelatedArticles({ article }) {
    const related = getRelatedArticles(articles, article, 3);

    if (!related.length) return null;

    return (
        <section
            className="shell section related-articles"
            aria-labelledby="related-articles-title"
        >
            <div className="section-top">
                <div>
                    <Eyebrow>CONTINUE APRENDENDO</Eyebrow>

                    <h2 id="related-articles-title">
                        Você também
                        <br />
                        <span>pode gostar.</span>
                    </h2>
                </div>

                <p>
                    Explore outros conteúdos relacionados
                    ao assunto deste artigo.
                </p>
            </div>

            <div className="article-grid">
                {related.map((item) => (
                    <ArticleCard
                        key={item.slug}
                        article={item}
                    />
                ))}
            </div>
        </section>
    );
}
