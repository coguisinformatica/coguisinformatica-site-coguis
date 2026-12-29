import { useState, useEffect } from "react";

import {
    ArrowLeft,
    Building2,
    UserRound,
    Monitor,
    ClipboardList,
    FileText
} from "lucide-react";

import SecaoFormulario from "../../components/ferramentas/SecaoFormulario.jsx";
import LogoAssistencia from "../../components/ferramentas/LogoAssistencia.jsx";
import PreviaLaudoTecnico from "../../components/ferramentas/PreviaLaudoTecnico.jsx";
import { gerarPdfLaudoTecnico } from "../../utils/gerarPdfLaudoTecnico.js";

const camposAssistencia = [
    {
        name: "nome",
        label: "Nome da assistência técnica",
        type: "text",
        required: true
    },
    {
        name: "documento",
        label: "CPF ou CNPJ (opcional)",
        type: "text"
    },
    {
        name: "telefone",
        label: "Telefone / WhatsApp",
        type: "tel"
    },
    {
        name: "email",
        label: "E-mail",
        type: "email"
    }
];

const camposCliente = [
    {
        name: "nome",
        label: "Nome do cliente",
        type: "text",
        required: true
    },
    {
        name: "documento",
        label: "CPF ou CNPJ (opcional)",
        type: "text"
    },
    {
        name: "telefone",
        label: "Telefone / WhatsApp",
        type: "tel"
    },
    {
        name: "email",
        label: "E-mail",
        type: "email"
    }
];

const camposEquipamento = [
    {
        name: "tipo",
        label: "Tipo de equipamento",
        type: "select",
        required: true,
        opcoes: [
            "Computador Desktop",
            "Notebook",
            "All-in-One",
            "Impressora",
            "Monitor",
            "Periférico",
            "Outro"
        ]
    },
    {
        name: "marca",
        label: "Marca",
        type: "text"
    },
    {
        name: "modelo",
        label: "Modelo",
        type: "text"
    },
    {
        name: "numeroSerie",
        label: "Número de série",
        type: "text"
    }
];

const camposLaudo = [
    {
        name: "numeroLaudo",
        label: "Número do laudo técnico",
        type: "text",
        required: true
    },
    {
        name: "dataLaudo",
        label: "Data de emissão",
        type: "date",
        required: true
    },
    {
        name: "numeroOS",
        label: "Número da OS vinculada (opcional)",
        type: "text"
    },
    {
        name: "responsavelTecnico",
        label: "Nome do responsável técnico",
        type: "text",
        required: true
    }
];

const camposAvaliacao = [
    {
        name: "problemaRelatado",
        label: "Problema relatado pelo cliente",
        type: "textarea",
        required: true
    },
    {
        name: "condicaoEquipamento",
        label: "Condição física do equipamento",
        type: "textarea"
    },
    {
        name: "testesRealizados",
        label: "Testes realizados",
        type: "textarea",
        required: true
    },
    {
        name: "diagnostico",
        label: "Diagnóstico e defeitos constatados",
        type: "textarea",
        required: true
    },
    {
        name: "conclusao",
        label: "Conclusão técnica",
        type: "textarea",
        required: true
    },
    {
        name: "recomendacoes",
        label: "Recomendações",
        type: "textarea"
    },
    {
        name: "observacoes",
        label: "Observações adicionais",
        type: "textarea"
    }
];

function criarEstadoInicial(campos) {

    return Object.fromEntries(
        campos.map((campo) => [campo.name, ""])
    );

}

export default function GeradorLaudoTecnico() {

    const base = import.meta.env.BASE_URL;

    const [assistencia, setAssistencia] = useState(
        () => criarEstadoInicial(camposAssistencia)
    );

    const [cliente, setCliente] = useState(
        () => criarEstadoInicial(camposCliente)
    );

    const [equipamento, setEquipamento] = useState(
        () => criarEstadoInicial(camposEquipamento)
    );

    const [laudo, setLaudo] = useState(
        () => criarEstadoInicial(camposLaudo)
    );

    const [avaliacao, setAvaliacao] = useState(
        () => criarEstadoInicial(camposAvaliacao)
    );

    const [logo, setLogo] = useState(null);

    const [pronto, setPronto] = useState(false);

    const [mostrarPrevia, setMostrarPrevia] = useState(false);
    const [erro, setErro] = useState("");

    const [gerandoPdf, setGerandoPdf] = useState(false);

    useEffect(() => {
        setPronto(true);
    }, []);

    function atualizarCampo(setEstado, event) {

        const { name, value } = event.target;

        setEstado((anterior) => ({
            ...anterior,
            [name]: value
        }));

        setMostrarPrevia(false);
        setErro("");

    }

    async function visualizarLaudo(event) {

        event.preventDefault();

        if (gerandoPdf) return;

        const grupos = [
            [camposAssistencia, assistencia],
            [camposCliente, cliente],
            [camposEquipamento, equipamento],
            [camposLaudo, laudo],
            [camposAvaliacao, avaliacao]
        ];

        for (const [campos, valores] of grupos) {

            for (const campo of campos) {

                if (
                    campo.required &&
                    !valores[campo.name]?.trim()
                ) {
                    setErro(`Preencha o campo: ${campo.label}.`);
                    setMostrarPrevia(false);
                    return;
                }

            }

        }

        const anoEmissao = Number(
            laudo.dataLaudo.split("-")[0]
        );

        if (
            !Number.isInteger(anoEmissao) ||
            anoEmissao < 1900 ||
            anoEmissao > 9999
        ) {
            setErro("Informe um ano de emissão válido.");
            setMostrarPrevia(false);

            document.getElementById("laudo-dataLaudo")?.focus();

            return;
        }

        setErro("");

        const acao = event.nativeEvent.submitter?.value;

        if (acao === "pdf") {

            setGerandoPdf(true);

            try {

                await gerarPdfLaudoTecnico({
                    assistencia,
                    cliente,
                    equipamento,
                    laudo,
                    avaliacao,
                    logo
                });

            } catch {

                setErro(
                    "Não foi possível gerar o PDF. Verifique os dados e tente novamente."
                );

            } finally {

                setGerandoPdf(false);

            }

            return;
        }

        setMostrarPrevia(true);

    }

    useEffect(() => {
        if (mostrarPrevia) {
            document
                .getElementById("previa-laudo-tecnico")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
        }
    }, [mostrarPrevia]);

    return (

        <section className="shell py-16 md:py-24">

            <div className="flex flex-col gap-5">

                <a
                    href={`${base}ferramentas/index.html`}
                    className="text-link"
                >
                    <ArrowLeft size={18} />
                    Voltar para ferramentas
                </a>

                <h1>Gerador de Laudos Técnicos</h1>

                <p className="text-[#a29daf]">
                    Crie laudos técnicos profissionais,
                    gratuitamente e sem cadastro.
                </p>

                <div className="rounded-lg border border-violet-400/20 bg-violet-400/5 p-4 text-sm text-[#a29daf]">

                    <strong className="text-violet-400">
                        Sua privacidade é importante.
                    </strong>

                    <p className="mt-2">
                        Os dados preenchidos são processados
                        diretamente no seu navegador.
                        Não armazenamos seus laudos técnicos
                        em nossos servidores.
                    </p>

                </div>

            </div>

            {pronto && (

                <form
                    id="form-laudo-tecnico"
                    className="mt-10 flex flex-col gap-8"
                    onSubmit={visualizarLaudo}
                >

                    <SecaoFormulario
                        titulo="Dados da assistência técnica"
                        icone={Building2}
                        prefixo="assistencia"
                        campos={camposAssistencia}
                        valores={assistencia}
                        onChange={(event) =>
                            atualizarCampo(setAssistencia, event)
                        }
                    />

                    <LogoAssistencia
                        logo={logo}
                        setLogo={setLogo}
                    />

                    <SecaoFormulario
                        titulo="Dados do cliente"
                        icone={UserRound}
                        prefixo="cliente"
                        campos={camposCliente}
                        valores={cliente}
                        onChange={(event) =>
                            atualizarCampo(setCliente, event)
                        }
                    />

                    <SecaoFormulario
                        titulo="Identificação do equipamento"
                        icone={Monitor}
                        prefixo="equipamento"
                        campos={camposEquipamento}
                        valores={equipamento}
                        onChange={(event) =>
                            atualizarCampo(setEquipamento, event)
                        }
                    />

                    <SecaoFormulario
                        titulo="Identificação do laudo"
                        icone={ClipboardList}
                        prefixo="laudo"
                        campos={camposLaudo}
                        valores={laudo}
                        onChange={(event) =>
                            atualizarCampo(setLaudo, event)
                        }
                    />

                    <SecaoFormulario
                        titulo="Avaliação técnica"
                        icone={FileText}
                        prefixo="avaliacao"
                        campos={camposAvaliacao}
                        valores={avaliacao}
                        onChange={(event) =>
                            atualizarCampo(setAvaliacao, event)
                        }
                        mostrarContagem={true}
                    />

                    {erro && (
                        <p role="alert" className="text-sm text-red-400">
                            {erro}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-violet-400 px-6 py-4 font-semibold text-black transition-colors hover:bg-violet-300"
                    >
                        Pré-visualizar laudo técnico
                    </button>

                </form>

            )}

            {!pronto && (

                <p
                    role="status"
                    className="mt-8 rounded-lg border border-white/10 p-5 text-[#a29daf]"
                >
                    Para utilizar o gerador, habilite
                    o JavaScript no navegador.
                </p>

            )}

            {pronto && mostrarPrevia && (
                <section
                    id="previa-laudo-tecnico"
                    className="mt-12 space-y-6"
                >

                    <div className="flex flex-wrap items-center justify-between gap-4">

                        <h2 className="text-2xl font-bold">
                            Pré-visualização do laudo técnico
                        </h2>

                        <div className="flex flex-wrap gap-3">

                            <button
                                type="button"
                                onClick={() => setMostrarPrevia(false)}
                                className="rounded-lg border border-white/20 px-4 py-3 text-sm transition-colors hover:bg-white/5"
                            >
                                Fechar pré-visualização
                            </button>

                            <button
                                type="submit"
                                form="form-laudo-tecnico"
                                value="pdf"
                                disabled={gerandoPdf}
                                className="rounded-lg bg-violet-400 px-6 py-3 font-semibold text-black transition-colors hover:bg-violet-300 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {gerandoPdf ? "Gerando PDF..." : "Baixar PDF"}
                            </button>

                        </div>

                    </div>

                    <PreviaLaudoTecnico
                        assistencia={assistencia}
                        cliente={cliente}
                        equipamento={equipamento}
                        laudo={laudo}
                        avaliacao={avaliacao}
                        logo={logo}
                    />

                </section>
            )}

        </section>

    );

}