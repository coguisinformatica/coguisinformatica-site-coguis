import { useState, useEffect } from "react";
import {
    ArrowLeft,
    Building2,
    UserRound,
    Monitor,
    ClipboardList
} from "lucide-react";
import SecaoFormulario from "../../components/ferramentas/SecaoFormulario.jsx";;
import ItensOrdemServico from "../../components/ferramentas/ItensOrdemServico.jsx";
import LogoAssistencia from "../../components/ferramentas/LogoAssistencia.jsx";
import PreviaOrdemServico from "../../components/ferramentas/PreviaOrdemServico.jsx";
import { gerarPdfOrdemServico } from "../../utils/gerarPdfOrdemServico.js";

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

const camposAtendimento = [
    {
        name: "numeroOS",
        label: "Número da ordem de serviço",
        type: "text",
        required: true
    },
    {
        name: "dataEntrada",
        label: "Data de entrada",
        type: "date",
        required: true
    },
    {
        name: "previsaoEntrega",
        label: "Previsão de entrega (opcional)",
        type: "date"
    },
    {
        name: "defeitoRelatado",
        label: "Defeito relatado pelo cliente",
        type: "textarea",
        required: true
    },
    {
        name: "condicaoFisica",
        label: "Condição física do equipamento",
        type: "textarea"
    },
    {
        name: "acessorios",
        label: "Acessórios recebidos",
        type: "textarea",
        rows: 3
    },
    {
        name: "observacoes",
        label: "Observações adicionais",
        type: "textarea"
    }
];


export default function GeradorOrdemServico() {

    const base = import.meta.env.BASE_URL;

    const [assistencia, setAssistencia] = useState({
        nome: "",
        documento: "",
        telefone: "",
        email: ""
    });

    const [cliente, setCliente] = useState({
        nome: "",
        documento: "",
        telefone: "",
        email: ""
    });

    const [equipamento, setEquipamento] = useState({
        tipo: "",
        marca: "",
        modelo: "",
        numeroSerie: ""
    });

    const [atendimento, setAtendimento] = useState({
        numeroOS: "",
        dataEntrada: "",
        previsaoEntrega: "",
        defeitoRelatado: "",
        condicaoFisica: "",
        acessorios: "",
        observacoes: ""
    });

    const [itens, setItens] = useState([]);

    const [logo, setLogo] = useState(null);

    const [mostrarPrevia, setMostrarPrevia] = useState(false);

    const [gerandoPdf, setGerandoPdf] = useState(false);
    const [erroFormulario, setErroFormulario] = useState("");

    const [pronto, setPronto] = useState(false);

    useEffect(() => {
        setPronto(true);
    }, []);

    function atualizarCampo(setEstado, event) {

        const { name, value } = event.target;

        setEstado((anterior) => ({
            ...anterior,
            [name]: value
        }));

    }

    async function visualizarOS(event) {
        event.preventDefault();

        if (gerandoPdf) return;

        setErroFormulario("");

        const camposObrigatorios = [
            assistencia.nome,
            cliente.nome,
            equipamento.tipo,
            atendimento.numeroOS,
            atendimento.dataEntrada,
            atendimento.defeitoRelatado,
        ];

        if (camposObrigatorios.some((valor) => !valor.trim())) {
            setErroFormulario("Preencha todos os campos obrigatórios.");
            return;
        }

        if (
            atendimento.previsaoEntrega &&
            atendimento.previsaoEntrega < atendimento.dataEntrada
        ) {
            setErroFormulario(
                "A previsão de entrega não pode ser anterior à data de entrada."
            );

            return;
        }

        if (itens.some((item) => !item.descricao.trim())) {
            setErroFormulario("Informe a descrição de todos os itens.");
            return;
        }

        const acao = event.nativeEvent.submitter?.value;

        if (acao === "pdf") {
            setGerandoPdf(true);

            try {
                await gerarPdfOrdemServico({
                    assistencia,
                    cliente,
                    equipamento,
                    atendimento,
                    itens,
                    logo,
                });
            } catch {
                setErroFormulario(
                    "Não foi possível gerar o PDF. Verifique os dados e tente novamente."
                );
            } finally {
                setGerandoPdf(false);
            }

            return;
        }

        setMostrarPrevia(true);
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

                <h1>Gerador de Ordem de Serviço</h1>

                <p className="text-[#a29daf]">
                    Crie uma ordem de serviço profissional,
                    gratuitamente e sem cadastro.
                </p>

                <div className="rounded-lg border border-violet-400/20 bg-violet-400/5 p-4 text-sm text-[#a29daf]">

                    <strong className="text-violet-400">
                        Sua privacidade é importante.
                    </strong>

                    <p className="mt-2">
                        Os dados preenchidos no formulário são processados
                        diretamente no seu navegador. Não armazenamos suas
                        ordens de serviço em nossos servidores.
                        Baixe o PDF antes de sair da página.
                    </p>

                </div>

            </div>

            {pronto && (

                <form
                    id="form-ordem-servico"
                    className="mt-10 flex flex-col gap-8"
                    onSubmit={visualizarOS}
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
                        titulo="Dados do atendimento"
                        icone={ClipboardList}
                        prefixo="atendimento"
                        campos={camposAtendimento}
                        valores={atendimento}
                        onChange={(event) =>
                            atualizarCampo(setAtendimento, event)
                        }
                    />

                    <ItensOrdemServico
                        itens={itens}
                        setItens={setItens}
                    />

                    <button
                        type="submit"
                        className="rounded-lg bg-violet-400 px-6 py-4 font-semibold text-black transition hover:bg-violet-300"
                    >
                        Pré-visualizar ordem de serviço
                    </button>

                </form>
            )}

            {!pronto && (
                <p
                    role="status"
                    className="mt-8 rounded-lg border border-white/10 p-5 text-[#a29daf]"
                >
                    Para utilizar o gerador, habilite o JavaScript no navegador.
                </p>
            )}

            {erroFormulario && (
                <p
                    role="alert"
                    className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 p-4 text-red-400"
                >
                    {erroFormulario}
                </p>
            )}

            {mostrarPrevia && (
                <PreviaOrdemServico
                    assistencia={assistencia}
                    cliente={cliente}
                    equipamento={equipamento}
                    atendimento={atendimento}
                    itens={itens}
                    logo={logo}
                    onFechar={() => setMostrarPrevia(false)}
                    gerandoPdf={gerandoPdf}
                />
            )}

        </section>

    );

}