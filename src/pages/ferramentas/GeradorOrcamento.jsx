import { useState, useEffect } from "react";

import {
    ArrowLeft,
    Building2,
    UserRound,
    ClipboardList,
    FileText
} from "lucide-react";

import SecaoFormulario from "../../components/ferramentas/SecaoFormulario.jsx";
import LogoAssistencia from "../../components/ferramentas/LogoAssistencia.jsx";
import ItensOrcamento from "../../components/ferramentas/ItensOrcamento.jsx";
import ResumoFinanceiroOrcamento from "../../components/ferramentas/ResumoFinanceiroOrcamento.jsx";
import PreviaOrcamento from "../../components/ferramentas/PreviaOrcamento.jsx";
import { gerarPdfOrcamento } from "../../utils/gerarPdfOrcamento.js";
import { validarOrcamento } from "../../utils/orcamento.js";

// Dados da empresa ou profissional

const camposEmpresa = [
    {
        name: "nome",
        label: "Nome ou razão social",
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
    },
    {
        name: "endereco",
        label: "Endereço (opcional)",
        type: "text"
    }
];


// Dados do cliente

const camposCliente = [
    {
        name: "nome",
        label: "Nome ou razão social do cliente",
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
    },
    {
        name: "endereco",
        label: "Endereço (opcional)",
        type: "text"
    }
];


// Identificação do orçamento

const camposOrcamento = [
    {
        name: "numeroOrcamento",
        label: "Número do orçamento",
        type: "text",
        required: true
    },
    {
        name: "dataEmissao",
        label: "Data de emissão",
        type: "date",
        required: true
    },
    {
        name: "dataValidade",
        label: "Validade da proposta (opcional)",
        type: "date"
    },
    {
        name: "titulo",
        label: "Título ou objeto do orçamento",
        type: "text",
        required: true
    },
    {
        name: "descricao",
        label: "Descrição geral do orçamento (opcional)",
        type: "textarea",
        rows: 4
    }
];


// Condições comerciais

const camposCondicoes = [
    {
        name: "formaPagamento",
        label: "Forma de pagamento (opcional)",
        type: "text"
    },
    {
        name: "prazoExecucao",
        label: "Prazo de execução ou entrega (opcional)",
        type: "text"
    },
    {
        name: "parcelamento",
        label: "Condições de parcelamento (opcional)",
        type: "textarea",
        rows: 3
    },
    {
        name: "garantia",
        label: "Garantia oferecida (opcional)",
        type: "textarea",
        rows: 3
    },
    {
        name: "condicoesAdicionais",
        label: "Condições adicionais (opcional)",
        type: "textarea",
        rows: 4
    },
    {
        name: "observacoes",
        label: "Observações gerais (opcional)",
        type: "textarea",
        rows: 4
    }
];


// Criação do estado inicial dos formulários

function criarEstadoInicial(campos) {

    return Object.fromEntries(
        campos.map((campo) => [
            campo.name,
            ""
        ])
    );

}


export default function GeradorOrcamento() {

    const base = import.meta.env.BASE_URL;

    // Estados dos formulários

    const [empresa, setEmpresa] = useState(
        () => criarEstadoInicial(camposEmpresa)
    );

    const [cliente, setCliente] = useState(
        () => criarEstadoInicial(camposCliente)
    );

    const [orcamento, setOrcamento] = useState(
        () => criarEstadoInicial(camposOrcamento)
    );

    const [condicoes, setCondicoes] = useState(
        () => criarEstadoInicial(camposCondicoes)
    );

    const [logo, setLogo] = useState(null);

    const [itens, setItens] = useState([]);

    const [despesasAdicionais, setDespesasAdicionais] = useState("");

    const [desconto, setDesconto] = useState("");

    const [erroValidacao, setErroValidacao] = useState("");

    const [dadosValidados, setDadosValidados] = useState(null);

    const [gerandoPdf, setGerandoPdf] = useState(false);

    const [erroPdf, setErroPdf] = useState("");

    const [pronto, setPronto] = useState(false);


    // Habilita o formulário somente após o carregamento
    // do JavaScript

    useEffect(() => {

        setPronto(true);

    }, []);

    useEffect(() => {
        setDadosValidados(null);
        setErroValidacao("");
        setErroPdf("");
    }, [
        empresa,
        cliente,
        orcamento,
        condicoes,
        logo,
        itens,
        despesasAdicionais,
        desconto
    ]);

    // Atualização reutilizável dos campos

    function atualizarCampo(setEstado, event) {

        const { name, value } = event.target;

        setEstado((anterior) => ({
            ...anterior,
            [name]: value
        }));

    }

    function handleSubmit(event) {
        event.preventDefault();

        setErroValidacao("");
        setDadosValidados(null);

        try {
            const totais = validarOrcamento({
                empresa,
                cliente,
                orcamento,
                itens,
                despesasAdicionais,
                desconto
            });

            setDadosValidados({
                empresa,
                cliente,
                orcamento,
                condicoes,
                logo,
                itens,
                totais
            });

        } catch (error) {
            setErroValidacao(error.message);
        }
    }

    async function handleBaixarPdf() {

        if (!dadosValidados || gerandoPdf) return;

        setErroPdf("");
        setGerandoPdf(true);

        try {

            await gerarPdfOrcamento(dadosValidados);

        } catch {

            setErroPdf(
                "Não foi possível gerar o PDF. Tente novamente."
            );

        } finally {

            setGerandoPdf(false);

        }
    }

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

                <h1>
                    Gerador de Orçamentos
                </h1>

                <p className="text-[#a29daf]">
                    Crie orçamentos profissionais de produtos
                    e serviços, gratuitamente e sem cadastro.
                </p>

                <div className="rounded-lg border border-violet-400/20 bg-violet-400/5 p-4 text-sm text-[#a29daf]">

                    <strong className="text-violet-400">
                        Sua privacidade é importante.
                    </strong>

                    <p className="mt-2">
                        Os dados preenchidos são processados
                        diretamente no seu navegador.
                        Não armazenamos seus orçamentos
                        em nossos servidores.
                    </p>

                </div>

            </div>


            {pronto && (

                <form
                    id="form-orcamento"
                    className="mt-10 flex flex-col gap-8"
                    onSubmit={handleSubmit}
                >

                    {/* Dados da empresa */}

                    <SecaoFormulario
                        titulo="Dados da empresa ou profissional"
                        icone={Building2}
                        prefixo="empresa"
                        campos={camposEmpresa}
                        valores={empresa}
                        onChange={(event) =>
                            atualizarCampo(setEmpresa, event)
                        }
                    />


                    {/* Logomarca */}

                    <LogoAssistencia
                        logo={logo}
                        setLogo={setLogo}
                        titulo="Logomarca da empresa ou profissional (opcional)"
                    />


                    {/* Dados do cliente */}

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


                    {/* Identificação do orçamento */}

                    <SecaoFormulario
                        titulo="Identificação do orçamento"
                        icone={ClipboardList}
                        prefixo="orcamento"
                        campos={camposOrcamento}
                        valores={orcamento}
                        onChange={(event) =>
                            atualizarCampo(setOrcamento, event)
                        }
                        mostrarContagem={true}
                    />

                    {/* Produtos e serviços */}

                    <ItensOrcamento
                        itens={itens}
                        setItens={setItens}
                    />

                    {/* Resumo financeiro */}

                    <ResumoFinanceiroOrcamento
                        itens={itens}
                        despesasAdicionais={despesasAdicionais}
                        setDespesasAdicionais={setDespesasAdicionais}
                        desconto={desconto}
                        setDesconto={setDesconto}
                    />

                    {/* Condições comerciais */}

                    <SecaoFormulario
                        titulo="Condições comerciais"
                        icone={FileText}
                        prefixo="condicoes"
                        campos={camposCondicoes}
                        valores={condicoes}
                        onChange={(event) =>
                            atualizarCampo(setCondicoes, event)
                        }
                        mostrarContagem={true}
                    />

                    {/* Mensagem de erro */}

                    {erroValidacao && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-400"
                        >
                            {erroValidacao}
                        </div>
                    )}

                    {/* Botão de validação */}

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">

                        <button
                            id="botao-previsualizar-orcamento"
                            type="submit"
                            className="rounded-lg bg-violet-400 px-6 py-3 font-semibold text-black transition hover:bg-violet-300"
                        >
                            Pré-visualizar orçamento
                        </button>

                    </div>

                </form>

            )}

            {/* Pré-visualização do orçamento */}

            {dadosValidados && (

                <PreviaOrcamento

                    dados={dadosValidados}

                    gerandoPdf={gerandoPdf}

                    erroPdf={erroPdf}

                    onBaixarPdf={handleBaixarPdf}

                    onFechar={() => {

                        setDadosValidados(null);
                        setErroPdf("");

                        document
                            .getElementById("botao-previsualizar-orcamento")
                            ?.focus();

                    }}

                />

            )}

            {!pronto && (

                <p
                    role="status"
                    className="mt-8 rounded-lg border border-white/10 p-5 text-[#a29daf]"
                >
                    Para utilizar o gerador, habilite o JavaScript
                    no navegador.
                </p>

            )}

        </section>

    );

}