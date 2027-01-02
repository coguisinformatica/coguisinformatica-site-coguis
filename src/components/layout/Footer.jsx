
import React from "react";
import Brand from "./Brand.jsx";
import site from "../../content/site.json";
import { base, asset } from "../../utils/paths.js";

export default function Footer() {
    return (
        <footer className="shell">
            <div className="footer-top">
                <div>
                    <Brand />
                    <p>Tecnologia que vai até você.</p>

                    <address className="footer-business">
                        <strong>{site.name}</strong>
                        <a href={`tel:${site.telephone}`}>
                            {site.telephoneDisplay}
                        </a>
                        <a href={`mailto:${site.email}`}>
                            {site.email}
                        </a>
                        <a href={site.googleMaps}>
                            Veja a Coguis no Google Maps ↗
                        </a>
                    </address>
                </div>

                <div className="footer-links">
                    <a href={`${base}#servicos`}>Soluções</a>
                    <a href={`${base}#sobre`}>A Coguis</a>
                    <a href={asset("blog/index.html")}>Blog</a>
                    <a href={asset("ferramentas/index.html")}>
                        Ferramentas
                    </a>

                    <a
                        href="https://www.instagram.com/coguisinformatica/"
                        aria-label="Instagram da Coguis"
                    >
                        Instagram ↗
                    </a>

                    <a
                        href="https://github.com/coguisinformatica"
                        aria-label="GitHub da Coguis"
                    >
                        GitHub ↗
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <span>
                    © {new Date().getFullYear()} Coguis Informática. Todos os direitos
                    reservados.
                </span>

                <span>
                    Feito com cuidado. E um pouco de roxo.{" "}
                    <span className="text-violet-400">✦</span>
                </span>
            </div>
        </footer>
    );
}
