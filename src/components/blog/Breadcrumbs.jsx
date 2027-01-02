
import React from "react";
import { base, asset } from "../../utils/paths.js";

export default function Breadcrumbs({ current }) {
    return (
        <nav className="breadcrumbs" aria-label="Caminho de navegação">
            <ol>
                <li>
                    <a href={base}>Início</a>
                </li>
                <li>
                    {current ? (
                        <a href={asset("blog/index.html")}>Blog</a>
                    ) : (
                        <span aria-current="page">Blog</span>
                    )}
                </li>
                {current && (
                    <li>
                        <span aria-current="page">{current}</span>
                    </li>
                )}
            </ol>
        </nav>
    );
}
