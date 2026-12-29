import {
    ClipboardList,
    FileText,
    Receipt,
    Calculator
} from "lucide-react";

const ferramentas = [
    {
        id: 1,
        titulo: "Gerador de Ordens de Serviço",
        descricao: "Crie ordens de serviço profissionais para seus atendimentos.",
        icone: ClipboardList,
        href: "ferramentas/gerador-ordem-servico.html",
        textoLink: "Gerar ordem de serviço"
    },
    {
        id: 2,
        titulo: "Gerador de Laudos Técnicos",
        descricao: "Documente diagnósticos, testes, conclusões e recomendações em PDF.",
        icone: FileText,
        href: "ferramentas/gerador-laudo-tecnico.html",
        textoLink: "Gerar laudo técnico"
    },
    {
        id: 3,
        titulo: "Gerador de Orçamentos",
        descricao: "Crie orçamentos profissionais de produtos e serviços em PDF, com sua logomarca e condições comerciais.",
        icone: Receipt,
        href: "ferramentas/gerador-orcamento.html",
        textoLink: "Gerar orçamento"
    },
    {
        id: 4,
        titulo: "Precificação de Serviços",
        descricao: "Calcule custos, mão de obra e margem de lucro.",
        icone: Calculator
    }
];

export default function Ferramentas() {
    const base = import.meta.env.BASE_URL;
    return (
        <section className="shell py-16 md:py-24">

            <div className="mb-12 max-w-3xl">

                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-violet-400">
                    Ferramentas Coguis
                </p>

                <h1 className="mb-6 font-semibold">
                    Ferramentas gratuitas para
                    <span className="text-[#b995f3]">
                        {" "}profissionais e empresas.
                    </span>
                </h1>

                <p className="leading-relaxed text-[#a29daf]">
                    Crie ordens de serviço, laudos técnicos
                    e orçamentos profissionais em PDF,
                    gratuitamente e sem cadastro.
                </p>

            </div>

            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                {ferramentas.map((ferramenta) => {

                    const Icone = ferramenta.icone;

                    return (
                        <li
                            key={ferramenta.id}
                            className="rounded-xl border border-white/10
                            bg-[#141219] p-6 transition-colors
                            hover:border-violet-400/40"
                        >

                            <Icone
                                size={32}
                                className="mb-5 text-violet-400"
                                aria-hidden="true"
                            />

                            <h2 className="mb-3 text-xl font-semibold tracking-normal">
                                {ferramenta.titulo}
                            </h2>

                            <p className="leading-relaxed text-[#a29daf]">
                                {ferramenta.descricao}
                            </p>

                            {ferramenta.href ? (

                                <a
                                    href={`${base}${ferramenta.href}`}
                                    className="text-link mt-5 text-violet-300"
                                >
                                    {ferramenta.textoLink} →
                                </a>

                            ) : (

                                <p className="mt-5 text-sm text-violet-400">
                                    Em desenvolvimento
                                </p>

                            )}

                        </li>
                    );
                })}

            </ul>

        </section>
    );
}