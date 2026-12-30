
import React from "react";
import { ArrowUpRight } from "lucide-react";
import categories from "../../content/categories.json";
import { imageAttributes } from "../../images.js";
import { asset } from "../../utils/paths.js";

export default function ArticleCard({ article }) {
    return (
        <a
            className="article-card group"
            href={asset(`blog/artigos/${article.slug}.html`)}
        >
            <div className="article-image">
                <img {...imageAttributes(article.image)} alt="" loading="lazy" />
                <span>
                    <ArrowUpRight size={22} />
                </span>
            </div>
            <p className="card-meta">
                {categories.find((c) => c[0] === article.category)?.[1]} <span>•</span>{" "}
                Blog da Coguis
            </p>
            <h3>{article.title}</h3>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                {article.summary}
            </p>
        </a>
    );
}
