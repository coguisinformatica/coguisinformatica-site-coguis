
import React from "react";

import { base } from "../../utils/paths.js";

export default function Brand() {
    return (
        <a href={base} className="brand" aria-label="Coguis Informática — início">
            <svg
                className="brand-mark"
                width="38"
                height="40"
                viewBox="0 0 38 40"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M4 23C4 3 34 3 34 23H4Z"
                    stroke="currentColor"
                    strokeWidth="2"
                />
                <path
                    d="M14 24v10c0 4 10 4 10 0V24M9 19c1-5 4-8 8-9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
                <path
                    d="M18 16h2m5 2h1"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </svg>
            <span>
                coguis<span className="brand-dot">.</span>
                <small>INFORMÁTICA</small>
            </span>
        </a>
    );
}
