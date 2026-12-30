
import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand.jsx";
import site from "../../content/site.json";
import { base } from "../../utils/paths.js";

const whatsapp = site.whatsapp;

export default function Header() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const close = (e) => {
            if (e.key === "Escape") setOpen(false);
        };

        document.addEventListener("keydown", close);

        return () => document.removeEventListener("keydown", close);
    }, []);

    return (
        <header className="site-header">
            <div className="shell header-inner">
                <Brand />

                <button
                    className="menu-toggle"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={open}
                    aria-controls="navigation"
                >
                    {open ? <X /> : <Menu />}
                </button>

                <nav
                    id="navigation"
                    className={open ? "nav nav-open" : "nav"}
                    aria-label="Navegação principal"
                >
                    <a onClick={() => setOpen(false)} href={`${base}#servicos`}>
                        O que fazemos
                    </a>

                    <a onClick={() => setOpen(false)} href={`${base}#sobre`}>
                        A Coguis
                    </a>

                    <a onClick={() => setOpen(false)} href={`${base}blog/index.html`}>
                        Nosso blog <span className="nav-dot" />
                    </a>

                    <a onClick={() => setOpen(false)} href={`${base}ferramentas/index.html`}>
                        Ferramentas
                    </a>

                    <a className="nav-contact" href={whatsapp}>
                        Vamos conversar <ArrowUpRight size={16} />
                    </a>
                </nav>
            </div>
        </header>
    );
}
