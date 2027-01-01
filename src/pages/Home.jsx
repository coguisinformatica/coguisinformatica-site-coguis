
import React from "react";

import {
    ArrowRight,
    ArrowUpRight,
    ShieldCheck,
    Zap,
    HeartHandshake,
    Truck,
    Code2,
    Check,
    ChevronDown,
} from "lucide-react";

import Button from "../components/ui/Button.jsx";
import Eyebrow from "../components/ui/Eyebrow.jsx";
import ArticleCard from "../components/blog/ArticleCard.jsx";

import articles from "../content/articles.json";
import site from "../content/site.json";
import { services } from "../content/services.js";

import { imageAttributes } from "../images.js";
import { asset } from "../utils/paths.js";
import { getRecentArticles } from "../utils/articles.js";

const whatsapp = site.whatsapp;

export default function Home() {
    const recentArticles = getRecentArticles(articles, 3);

    return (
        <>
            <section className="hero shell" id="inicio">
                <div className="hero-copy">
                    <div className="availability">
                        <span /> Seu próximo upgrade começa aqui
                    </div>
                    <h1>
                        Tecnologia
                        <br />
                        sem complicação.
                        <br />
                        <span>De verdade.</span>
                    </h1>
                    <p>
                        Seu computador precisa de um cuidado.
                        <br className="hidden md:block" /> Sua empresa, de um próximo passo.
                        <br className="hidden md:block" /> A Coguis está aqui para os dois.
                    </p>
                    <div className="hero-buttons">
                        <Button>Fale com a Coguis</Button>
                        <a className="text-link" href="#servicos">
                            Conheça as soluções <ArrowRight size={17} />
                        </a>
                    </div>
                    <div className="hero-note">
                        <ShieldCheck size={16} />
                        <span>Atendimento humano. Cuidado com seus dados.</span>
                    </div>
                </div>
                <div className="hero-art">
                    <div className="orbit orbit-one" />
                    <div className="orbit orbit-two" />
                    <img
                        className="mascot"
                        {...imageAttributes("images/coguisDeMochila2.png")}
                        alt="Coguis, nosso mascote cogumelo, de mochila e pronto para ajudar"
                        fetchPriority="high"
                    />
                    <div className="art-label">
                        <span className="status-light" /> SEU PARCEIRO EM TECNOLOGIA
                    </div>
                    <div className="floating-tag">
                        <Zap size={16} />
                        <span>Um upgrade na sua rotina.</span>
                    </div>
                    <span className="art-coordinate">COGUIS® — TECH WITH CARE</span>
                </div>
            </section>

            <div className="trust-strip">
                <div className="shell flex flex-wrap justify-between gap-5">
                    <span>
                        <HeartHandshake />
                        Gente cuidando de gente
                    </span>
                    <span>
                        <ShieldCheck />
                        Privacidade em primeiro lugar
                    </span>
                    <span>
                        <Truck />
                        Busca e entrega em São Paulo
                    </span>
                    <span>
                        <Code2 />
                        Do hardware ao digital
                    </span>
                </div>
            </div>

            <section className="section shell" id="servicos">
                <div className="section-top">
                    <div>
                        <Eyebrow>O QUE FAZEMOS</Eyebrow>
                        <h2>
                            Um problema a menos.
                            <br />
                            <span>Um mundo de possibilidades.</span>
                        </h2>
                    </div>
                    <p>
                        Da manutenção ao seu próximo site.
                        <br />
                        Soluções reais, explicadas de um jeito simples.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map(({ icon: Icon, ...s }, i) => (
                        <a
                            href={`${whatsapp}?text=${encodeURIComponent(`Olá, Coguis! Gostaria de saber mais sobre ${s.tag.toLowerCase()}.`)}`}
                            className={`service-card service-${i}`}
                            key={s.tag}
                        >
                            <div className="service-top">
                                <span className="icon-box">
                                    <Icon size={23} />
                                </span>
                                <ArrowUpRight className="service-arrow" size={22} />
                            </div>
                            <p className="service-tag">{s.tag}</p>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                            {s.image && (
                                <img
                                    {...imageAttributes(`images/${s.image}`)}
                                    alt=""
                                    loading="lazy"
                                />
                            )}
                        </a>
                    ))}
                </div>
            </section>

            <section className="section shell about" id="sobre">
                <div className="about-image">
                    <img
                        {...imageAttributes("images/coguisPrivacidadeConfianca2.png")}
                        alt="Mascote Coguis com um escudo, representando o cuidado com seus dados"
                        loading="lazy"
                    />
                    <span className="image-caption">
                        <ShieldCheck size={18} /> Confiança se constrói no cuidado.
                    </span>
                </div>

                <div>
                    <Eyebrow>PODE CHAMAR DE PARCEIRA</Eyebrow>
                    <h2>
                        Por trás da tecnologia,
                        <br />
                        <span>tem gente de verdade.</span>
                    </h2>
                    <p className="section-description">
                        Nada de termos complicados ou soluções que você não precisa. Aqui, a
                        gente escuta, explica e encontra o melhor caminho junto com você.
                    </p>
                    <ul className="check-list">
                        {[
                            "Diagnóstico claro e orçamento antes do serviço",
                            "Seus arquivos e sua privacidade respeitados",
                            "Busca e entrega para facilitar a sua rotina",
                        ].map((t) => (
                            <li key={t}>
                                <span>
                                    <Check size={15} />
                                </span>
                                {t}
                            </li>
                        ))}
                    </ul>
                    <a className="text-link text-violet-300" href={whatsapp}>
                        Conheça a Coguis de perto <ArrowUpRight size={17} />
                    </a>
                </div>
            </section>

            <section className="section shell process">
                <Eyebrow>SIMPLES DO PRIMEIRO OI À ENTREGA</Eyebrow>
                <h2>
                    A gente resolve.
                    <br />
                    <span>Você segue em frente.</span>
                </h2>

                <div className="process-grid">
                    {[
                        [
                            "01",
                            "Conta pra gente",
                            "Chame no WhatsApp e conte o que você precisa. Sem compromisso, sem complicação.",
                        ],
                        [
                            "02",
                            "Entenda a solução",
                            "Avaliamos o cenário e explicamos o diagnóstico, as opções e o orçamento.",
                        ],
                        [
                            "03",
                            "Pode deixar com a Coguis",
                            "Com sua aprovação, cuidamos de tudo. E combinamos a melhor forma de entrega.",
                        ],
                    ].map(([n, title, text]) => (
                        <div key={n}>
                            <span className="step-number">
                                {n}
                                <ArrowRight size={20} />
                            </span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section shell" id="blog">
                <div className="section-top">
                    <div>
                        <Eyebrow>UM POUCO DE CONHECIMENTO</Eyebrow>
                        <h2>
                            Tecnologia também
                            <br />
                            <span>é para entender.</span>
                        </h2>
                    </div>
                    <a className="text-link" href={asset("blog/index.html")}>
                        Explore o blog <ArrowUpRight size={18} />
                    </a>
                </div>

                <div className="article-grid">
                    {recentArticles.map((a) => (
                        <ArticleCard key={a.slug} article={a} />
                    ))}
                </div>

            </section>

            <section className="section shell faq">
                <Eyebrow>ANTES DE CHAMAR</Eyebrow>
                <h2>
                    Sem dúvidas.<span> Sem complicação.</span>
                </h2>

                {[
                    [
                        "Vocês fazem busca e entrega?",
                        "Sim! Oferecemos busca e entrega de equipamentos em São Paulo. Consulte a disponibilidade para sua região e as condições pelo WhatsApp.",
                    ],
                    [
                        "Preciso aprovar o orçamento antes?",
                        "Sim. Explicamos o diagnóstico e o orçamento antes de realizar o serviço. Você decide com clareza.",
                    ],
                    [
                        "A Coguis também desenvolve sites?",
                        "Sim! Criamos sites institucionais e soluções de presença digital. Vamos conversar para entender o que faz sentido para sua empresa.",
                    ],
                ].map(([q, a]) => (
                    <details key={q}>
                        <summary>
                            {q}
                            <ChevronDown size={18} />
                        </summary>
                        <p>{a}</p>
                    </details>
                ))}
            </section>
        </>
    );
}
