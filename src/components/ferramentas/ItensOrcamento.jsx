import { Plus, Trash2, Receipt } from "lucide-react";

import {
    calcularSubtotalOrcamento,
    formatarMoedaOrcamento
} from "../../utils/orcamento.js";


// Unidades de medida disponíveis

const unidades = [
    "Unidade",
    "Serviço",
    "Hora",
    "Diária",
    "Metro",
    "m²",
    "m³",
    "Kg",
    "Litro",
    "Pacote",
    "Caixa",
    "Ponto",
    "Mês",
    "Personalizada"
];


// Estilo compartilhado dos campos

const estiloCampo = `
    w-full rounded-lg
    border border-white/10
    bg-[#09090c] p-3
    text-white
    focus:border-violet-400
`;


// Criação de um novo item

function criarItem(tipo) {

    return {

        id: crypto.randomUUID(),

        tipo,

        nome: "",
        categoria: "",
        referencia: "",
        descricao: "",

        quantidade: "1",

        unidade: tipo === "servico"
            ? "Serviço"
            : "Unidade",

        unidadePersonalizada: "",

        valorUnitario: ""

    };

}


// Exibição segura do subtotal

function exibirSubtotal(item) {

    try {

        return formatarMoedaOrcamento(
            calcularSubtotalOrcamento(item)
        );

    } catch {

        return "—";

    }

}


export default function ItensOrcamento({
    itens,
    setItens
}) {

    // Adiciona produto ou serviço

    function adicionarItem(tipo) {

        const novoItem = criarItem(tipo);

        setItens((anteriores) => [
            ...anteriores,
            novoItem
        ]);

    }


    // Atualiza um campo do item

    function atualizarItem(id, campo, valor) {

        setItens((anteriores) =>

            anteriores.map((item) =>

                item.id === id

                    ? {
                        ...item,
                        [campo]: valor
                    }

                    : item

            )

        );

    }


    // Remove um item

    function removerItem(id) {

        setItens((anteriores) =>

            anteriores.filter(
                (item) => item.id !== id
            )

        );

    }


    return (

        <fieldset className="min-w-0 rounded-xl border border-white/10 bg-[#141219] p-6">

            <legend className="flex items-center gap-3 px-2 font-semibold text-violet-400">

                <Receipt size={22} aria-hidden="true" />

                Produtos e serviços

            </legend>


            {/* Botões de inclusão */}

            <div className="mb-6 flex flex-wrap gap-3">

                <button
                    type="button"
                    onClick={() => adicionarItem("servico")}
                    className="flex items-center justify-center gap-2 rounded-lg bg-violet-400 px-5 py-3 font-semibold text-black transition hover:bg-violet-300"
                >

                    <Plus size={18} />

                    Adicionar serviço

                </button>

                <button
                    type="button"
                    onClick={() => adicionarItem("produto")}
                    className="flex items-center justify-center gap-2 rounded-lg border border-violet-400/40 px-5 py-3 font-semibold text-violet-300 transition hover:bg-violet-400/10"
                >

                    <Plus size={18} />

                    Adicionar produto

                </button>

            </div>


            {/* Mensagem quando não houver itens */}

            {itens.length === 0 && (

                <p className="text-sm text-white/60">

                    Nenhum produto ou serviço adicionado.

                </p>

            )}


            {/* Lista de produtos e serviços */}

            <div className="flex flex-col gap-6">

                {itens.map((item, indice) => {

                    const isServico = item.tipo === "servico";

                    const tipoItem = isServico
                        ? "Serviço"
                        : "Produto";

                    return (

                        <fieldset
                            key={item.id}
                            className="min-w-0 rounded-lg border border-white/10 bg-[#09090c] p-4 sm:p-6"
                        >

                            <legend className="px-2 font-semibold text-violet-400">

                                {tipoItem} {indice + 1}

                            </legend>


                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                {/* Nome */}

                                <label className="flex min-w-0 flex-col gap-2">

                                    {isServico
                                        ? "Nome do serviço"
                                        : "Nome do produto ou material"
                                    }

                                    <input
                                        type="text"
                                        required
                                        maxLength={160}
                                        value={item.nome}
                                        onChange={(event) =>
                                            atualizarItem(
                                                item.id,
                                                "nome",
                                                event.target.value
                                            )
                                        }
                                        className={estiloCampo}
                                    />

                                </label>


                                {/* Categoria */}

                                <label className="flex min-w-0 flex-col gap-2">

                                    Categoria (opcional)

                                    <input
                                        type="text"
                                        maxLength={100}
                                        value={item.categoria}
                                        onChange={(event) =>
                                            atualizarItem(
                                                item.id,
                                                "categoria",
                                                event.target.value
                                            )
                                        }
                                        className={estiloCampo}
                                    />

                                </label>


                                {/* Referência do produto */}

                                {!isServico && (

                                    <label className="flex min-w-0 flex-col gap-2 md:col-span-2">

                                        Código ou referência (opcional)

                                        <input
                                            type="text"
                                            maxLength={100}
                                            value={item.referencia}
                                            onChange={(event) =>
                                                atualizarItem(
                                                    item.id,
                                                    "referencia",
                                                    event.target.value
                                                )
                                            }
                                            className={estiloCampo}
                                        />

                                    </label>

                                )}


                                {/* Descrição detalhada */}

                                <div className="min-w-0 md:col-span-2">

                                    <label className="flex flex-col gap-2">

                                        {isServico
                                            ? "Descrição detalhada do serviço (opcional)"
                                            : "Especificações do produto (opcional)"
                                        }

                                        <textarea
                                            rows={3}
                                            maxLength={2000}
                                            value={item.descricao}
                                            onChange={(event) =>
                                                atualizarItem(
                                                    item.id,
                                                    "descricao",
                                                    event.target.value
                                                )
                                            }
                                            className={`${estiloCampo} resize-y`}
                                        />

                                    </label>

                                    <p className={`mt-2 text-right text-xs ${item.descricao.length >= 2000
                                            ? "text-amber-400"
                                            : "text-white/50"
                                        }`}>

                                        {item.descricao.length} / 2000 caracteres

                                    </p>

                                </div>


                                {/* Quantidade */}

                                <label className="flex min-w-0 flex-col gap-2">

                                    Quantidade

                                    <input
                                        type="text"
                                        inputMode="decimal"
                                        pattern="[0-9]+([.,][0-9]{1,3})?"
                                        required
                                        value={item.quantidade}
                                        onChange={(event) =>
                                            atualizarItem(
                                                item.id,
                                                "quantidade",
                                                event.target.value
                                            )
                                        }
                                        className={estiloCampo}
                                    />

                                    <span className="text-xs text-white/50">

                                        Até três casas decimais. Ex.: 2,5

                                    </span>

                                </label>


                                {/* Unidade de medida */}

                                <label className="flex min-w-0 flex-col gap-2">

                                    Unidade de medida

                                    <select
                                        value={item.unidade}
                                        onChange={(event) =>
                                            atualizarItem(
                                                item.id,
                                                "unidade",
                                                event.target.value
                                            )
                                        }
                                        className={estiloCampo}
                                    >

                                        {unidades.map((unidade) => (

                                            <option
                                                key={unidade}
                                                value={unidade}
                                            >

                                                {unidade}

                                            </option>

                                        ))}

                                    </select>

                                </label>


                                {/* Unidade personalizada */}

                                {item.unidade === "Personalizada" && (

                                    <label className="flex min-w-0 flex-col gap-2 md:col-span-2">

                                        Informe a unidade personalizada

                                        <input
                                            type="text"
                                            required
                                            maxLength={30}
                                            value={item.unidadePersonalizada}
                                            onChange={(event) =>
                                                atualizarItem(
                                                    item.id,
                                                    "unidadePersonalizada",
                                                    event.target.value
                                                )
                                            }
                                            className={estiloCampo}
                                        />

                                    </label>

                                )}


                                {/* Valor unitário */}

                                <label className="flex min-w-0 flex-col gap-2">

                                    Valor unitário (R$)

                                    <input
                                        type="text"
                                        inputMode="decimal"
                                        pattern="[0-9]+([.,][0-9]{1,2})?"
                                        required
                                        placeholder="0,00"
                                        value={item.valorUnitario}
                                        onChange={(event) =>
                                            atualizarItem(
                                                item.id,
                                                "valorUnitario",
                                                event.target.value
                                            )
                                        }
                                        className={estiloCampo}
                                    />

                                </label>


                                {/* Subtotal */}

                                <div className="flex min-w-0 flex-col gap-2">

                                    <span className="text-white/70">

                                        Subtotal

                                    </span>

                                    <div
                                        aria-live="polite"
                                        className="break-words rounded-lg border border-violet-400/20 bg-violet-400/5 p-3 text-lg font-semibold text-violet-400"
                                    >

                                        {exibirSubtotal(item)}

                                    </div>

                                </div>

                            </div>


                            {/* Remover item */}

                            <div className="mt-6 flex justify-end">

                                <button
                                    type="button"
                                    onClick={() => removerItem(item.id)}
                                    aria-label={`Remover ${tipoItem.toLowerCase()} ${indice + 1}`}
                                    className="flex items-center gap-2 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-400/10"
                                >

                                    <Trash2 size={16} />

                                    Remover item

                                </button>

                            </div>

                        </fieldset>

                    );

                })}

            </div>

        </fieldset>

    );

}