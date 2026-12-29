import { Calculator } from "lucide-react";

import {
    calcularTotaisOrcamento,
    formatarMoedaOrcamento
} from "../../utils/orcamento.js";

export default function ResumoFinanceiroOrcamento({
    itens,
    despesasAdicionais,
    setDespesasAdicionais,
    desconto,
    setDesconto
}) {
    let totaisBase = null;
    let totaisFinais = null;
    let erro = "";

    try {
        totaisBase = calcularTotaisOrcamento(itens);

        totaisFinais = calcularTotaisOrcamento(itens, {
            despesasAdicionais,
            desconto
        });
    } catch (error) {
        const possuiItensIncompletos = itens.some(
            (item) =>
                !String(item.quantidade).trim() ||
                !String(item.valorUnitario).trim()
        );

        erro = possuiItensIncompletos
            ? "Preencha as quantidades e os valores unitários para calcular o orçamento."
            : error.message;
    }

    function exibirValor(valor) {
        return typeof valor === "number"
            ? formatarMoedaOrcamento(valor)
            : "—";
    }

    const classeInput =
        "w-full rounded-lg border border-white/10 " +
        "bg-[#0c0c0f] px-3 py-3 text-sm text-white " +
        "focus:border-violet-400 focus:outline-none";

    return (
        <fieldset className="min-w-0 rounded-xl border border-white/10 bg-[#151419] p-5">

            <legend className="px-2 text-sm font-semibold text-violet-400">
                <span className="flex items-center gap-2">
                    <Calculator size={20} />
                    Resumo financeiro
                </span>
            </legend>

            {/* Despesas e descontos */}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <label className="flex flex-col gap-2 text-sm">
                    Despesas adicionais ou frete (R$)

                    <input
                        id="orcamento-despesas-adicionais"
                        type="text"
                        inputMode="decimal"
                        pattern="[0-9]+([.,][0-9]{1,2})?"
                        placeholder="0,00"
                        value={despesasAdicionais}
                        onChange={(event) =>
                            setDespesasAdicionais(event.target.value)
                        }
                        className={classeInput}
                    />

                    <span className="text-xs text-[#a29daf]">
                        Informe custos adicionais, quando houver.
                    </span>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                    Desconto (R$)

                    <input
                        id="orcamento-desconto"
                        type="text"
                        inputMode="decimal"
                        pattern="[0-9]+([.,][0-9]{1,2})?"
                        placeholder="0,00"
                        value={desconto}
                        onChange={(event) =>
                            setDesconto(event.target.value)
                        }
                        className={classeInput}
                    />

                    <span className="text-xs text-[#a29daf]">
                        O desconto não pode ultrapassar o subtotal.
                    </span>
                </label>

            </div>

            {/* Totais do orçamento */}

            <div
                className="mt-6 space-y-4 rounded-lg border border-white/10 bg-[#0c0c0f] p-5"
                aria-live="polite"
            >

                <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span>Total de serviços</span>
                    <strong>
                        {exibirValor(totaisBase?.servicos)}
                    </strong>
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span>Total de produtos e materiais</span>
                    <strong>
                        {exibirValor(totaisBase?.produtos)}
                    </strong>
                </div>

                <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 pt-4 text-sm">
                    <span>Subtotal</span>
                    <strong>
                        {exibirValor(totaisBase?.subtotal)}
                    </strong>
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span>Despesas adicionais</span>
                    <strong>
                        {exibirValor(totaisFinais?.despesasAdicionais)}
                    </strong>
                </div>

                <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span>Desconto</span>
                    <strong className="text-emerald-400">
                        {totaisFinais?.desconto > 0 ? "- " : ""}
                        {exibirValor(totaisFinais?.desconto)}
                    </strong>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-violet-400/20 pt-5">
                    <span className="font-semibold text-white">
                        Total do orçamento
                    </span>

                    <strong className="break-all text-2xl text-violet-400">
                        {exibirValor(totaisFinais?.total)}
                    </strong>
                </div>

            </div>

            {erro && (
                <p
                    role="status"
                    className="mt-4 rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-sm text-red-400"
                >
                    {erro}
                </p>
            )}

        </fieldset>
    );
}