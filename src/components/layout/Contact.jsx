
import React from "react";
import { MessageCircle } from "lucide-react";
import Button from "../ui/Button.jsx";
import Eyebrow from "../ui/Eyebrow.jsx";
import site from "../../content/site.json";

const whatsapp = site.whatsapp;

export default function Contact() {
    return (
        <section className="shell contact-section" id="contato">
            <div className="contact-glow" />

            <Eyebrow>VAMOS RESOLVER ISSO JUNTOS?</Eyebrow>

            <h2>
                O próximo passo
                <br />
                começa com um <span>oi.</span>
            </h2>

            <p>Um computador melhor. Uma ideia online. Uma rotina mais leve.</p>

            <Button
                href={`${whatsapp}?text=${encodeURIComponent("Olá, Coguis! Gostaria de agendar um atendimento.")}`}
            >
                Agendar atendimento pelo WhatsApp
            </Button>

            <span className="contact-footnote">
                <MessageCircle size={14} /> Atendimento com agendamento. De pessoa para
                pessoa.
            </span>

            <div className="business-details">
                <div>
                    <h3>Reparação e manutenção de computadores em São Paulo</h3>

                    <p>
                        {site.name} · {site.address.neighborhood}
                    </p>

                    <address>
                        {site.address.streetAddress}
                        <br />
                        {site.address.neighborhood}, {site.address.addressLocality} –{" "}
                        {site.address.addressRegion}
                        <br />
                        CEP {site.address.postalCode}
                    </address>

                    <a href={site.googleMaps}>
                        Ver localização no Google Maps ↗
                    </a>

                    <p>Área de atendimento: {site.areaServed.name}, SP.</p>
                </div>

                <div>
                    <h3>Horário de atendimento</h3>

                    <dl>
                        {site.openingHours.map((hours) => (
                            <div key={hours.label}>
                                <dt>{hours.label}</dt>
                                <dd>
                                    {hours.opens.replace(":", "h")} às{" "}
                                    {hours.closes.replace(":", "h")}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <p>{site.closedDayLabel}</p>

                    <p>
                        Agende antes pelo WhatsApp{" "}
                        <a href={site.whatsapp}>{site.telephoneDisplay}</a>.
                    </p>

                    <p>Atendimento em português e inglês.</p>
                </div>
            </div>
        </section>
    );
}
