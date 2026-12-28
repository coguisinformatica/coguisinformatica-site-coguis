import { Plus, Trash2, Receipt } from "lucide-react";

import {
    calcularSubtotal,
    calcularTotais,
    formatarMoeda
} from "../../utils/ordemServico.js";

export default function ItensOrdemServico({ itens, setItens }) {

    const totais = calcularTotais(itens);

    const estiloCampo = `
        w-full rounded-lg
        border border-white/10
        bg-[#09090c] p-3
        text-white
    `;

    function adicionarItem(tipo) {

        const novoItem = {
            id: crypto.randomUUID(),
            tipo,
            descricao: "",
            quantidade: "1",
            valorUnitario: ""
        };

        setItens((anteriores) => [
            ...anteriores,
            novoItem
        ]);

    }

    function atualizarItem(id, campo, valor) {

        setItens((anteriores) =>
            anteriores.map((item) =>
                item.id === id
                    ? { ...item, [campo]: valor }
                    : item
            )
        );

    }

    function removerItem(id) {

        setItens((anteriores) =>
            anteriores.filter((item) => item.id !== id)
        );

    }

    return (

        <fieldset className="rounded-xl border border-white/10 bg-[#141219] p-6">

            <legend className="flex items-center gap-3 px-2 font-semibold text-violet-400">

                <Receipt size={22} aria-hidden="true" />

                Serviços e peças

            </legend>

            <div className="mb-6 flex flex-wrap gap-3">

                <button
                    type="button"
                    onClick={() => adicionarItem("servico")}
                    className="button button-primary"
                >
                    <Plus size={18} />
                    Adicionar serviço
                </button>

                <button
                    type="button"
                    onClick={() => adicionarItem("peca")}
                    className="button button-secondary"
                >
                    <Plus size={18} />
                    Adicionar peça
                </button>

            </div>

            <div className="flex flex-col gap-4">

                {itens.map((item, index) => (

                    <div
                        key={item.id}
                        className="rounded-lg border border-white/10 p-4"
                    >

                        <div className="mb-4 flex items-center justify-between gap-3">

                            <span className="text-sm text-violet-400">
                                {item.tipo === "servico"
                                    ? "Serviço"
                                    : "Peça"} {index + 1}
                            </span>

                            <button
                                type="button"
                                onClick={() => removerItem(item.id)}
                                aria-label={`Remover item ${index + 1}`}
                                className="p-2 text-red-400"
                            >
                                <Trash2 size={18} />
                            </button>

                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

                            <div className="flex flex-col gap-2 md:col-span-2">

                                <label htmlFor={`${item.id}-descricao`}>
                                    Descrição
                                </label>

                                <input
                                    id={`${item.id}-descricao`}
                                    type="text"
                                    required
                                    maxLength={200}
                                    value={item.descricao}
                                    onChange={(event) =>
                                        atualizarItem(
                                            item.id,
                                            "descricao",
                                            event.target.value
                                        )
                                    }
                                    className={estiloCampo}
                                />

                            </div>

                            <div className="flex flex-col gap-2">

                                <label htmlFor={`${item.id}-quantidade`}>
                                    Quantidade
                                </label>

                                <input
                                    id={`${item.id}-quantidade`}
                                    type="number"
                                    min="1"
                                    max="9999"
                                    step="1"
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

                            </div>

                            <div className="flex flex-col gap-2">

                                <label htmlFor={`${item.id}-valor`}>
                                    Valor unitário (R$)
                                </label>

                                <input
                                    id={`${item.id}-valor`}
                                    type="number"
                                    min="0"
                                    max="999999.99"
                                    step="0.01"
                                    required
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

                            </div>

                        </div>

                        <div className="mt-4 text-right text-violet-300">

                            Subtotal: {formatarMoeda(
                                calcularSubtotal(item)
                            )}

                        </div>

                    </div>

                ))}

                {itens.length === 0 && (

                    <p className="text-sm text-[#a29daf]">
                        Nenhum serviço ou peça adicionado.
                    </p>

                )}

            </div>

            <div
                className="mt-6 flex flex-col gap-3 rounded-lg bg-[#09090c] p-5"
                aria-live="polite"
            >

                <div className="flex justify-between">
                    <span>Total de serviços</span>
                    <span>{formatarMoeda(totais.servicos)}</span>
                </div>

                <div className="flex justify-between">
                    <span>Total de peças</span>
                    <span>{formatarMoeda(totais.pecas)}</span>
                </div>

                <div className="border-t border-white/10 pt-4 flex justify-between text-xl font-semibold text-violet-400">
                    <span>Total geral</span>
                    <span>{formatarMoeda(totais.total)}</span>
                </div>

            </div>

        </fieldset>

    );

}