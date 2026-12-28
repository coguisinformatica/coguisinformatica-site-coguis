import { useEffect, useRef } from "react";
import {
    calcularSubtotal,
    calcularTotais,
    formatarMoeda,
} from "../../utils/ordemServico.js";
import "./PreviaOrdemServico.css";

function formatarData(data) {
    if (!data) return "Não informada";

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}

function SecaoDocumento({ titulo, children }) {
    return (
        <section className="flex flex-col gap-3">
            <h3 className="rounded bg-slate-100 px-3 py-2 text-sm font-bold text-slate-900">
                {titulo}
            </h3>

            <div className="grid grid-cols-1 gap-3 px-2 sm:grid-cols-2">
                {children}
            </div>
        </section>
    );
}

function CampoDocumento({ label, valor, completo = false }) {
    return (
        <div className={completo ? "sm:col-span-2" : ""}>
            <p className="text-xs font-semibold text-slate-500">
                {label}
            </p>

            <p className="whitespace-pre-wrap break-words text-sm text-slate-900">
                {valor || "Não informado"}
            </p>
        </div>
    );
}

export default function PreviaOrdemServico({
    assistencia,
    cliente,
    equipamento,
    atendimento,
    itens,
    logo,
    onFechar,
    gerandoPdf,
}) {
    const totais = calcularTotais(itens);
    const referencia = useRef(null);

    useEffect(() => {
        referencia.current?.focus();
    }, []);

    return (
        <section
            ref={referencia}
            tabIndex={-1}
            className="mt-10 flex flex-col gap-6"
        >
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-bold">
                    Pré-visualização da ordem de serviço
                </h2>

                <button
                    type="button"
                    onClick={onFechar}
                    className="rounded-lg border border-white/20 px-4 py-2 text-sm"
                >
                    Fechar pré-visualização
                </button>

                <button
                    type="submit"
                    form="form-ordem-servico"
                    name="acao"
                    value="pdf"
                    disabled={gerandoPdf}
                    className="rounded-lg bg-violet-400 px-6 py-3 font-semibold text-black transition hover:bg-violet-300 disabled:opacity-50"
                >
                    {gerandoPdf ? "Gerando PDF..." : "Baixar PDF"}
                </button>
            </div>

            <article className="os-documento mx-auto flex w-full max-w-4xl flex-col gap-6 rounded-lg bg-white p-5 text-slate-900 sm:p-10">

                {/* Cabeçalho */}

                <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-300 pb-5">
                    <div className="min-w-0 flex-1 break-words">
                        <p className="text-xl font-bold">
                            {assistencia.nome}
                        </p>

                        <p className="text-sm">
                            {assistencia.documento}
                        </p>

                        <p className="text-sm">
                            {assistencia.telefone}
                        </p>

                        <p className="text-sm">
                            {assistencia.email}
                        </p>
                    </div>

                    {logo && (
                        <img
                            src={logo.dataUrl}
                            alt="Logomarca da assistência técnica"
                            className="h-20 max-w-36 object-contain"
                        />
                    )}
                </header>

                {/* Identificação da OS */}

                <div className="flex flex-col gap-2 text-center">
                    <h2 className="text-xl font-bold text-slate-900">
                        ORDEM DE SERVIÇO Nº {atendimento.numeroOS}
                    </h2>

                    <p className="text-sm">
                        Entrada: {formatarData(atendimento.dataEntrada)}
                    </p>

                    <p className="text-sm">
                        Previsão de entrega:{" "}
                        {formatarData(atendimento.previsaoEntrega)}
                    </p>
                </div>

                {/* Cliente */}

                <SecaoDocumento titulo="Dados do cliente">
                    <CampoDocumento
                        label="Nome"
                        valor={cliente.nome}
                    />

                    <CampoDocumento
                        label="CPF ou CNPJ"
                        valor={cliente.documento}
                    />

                    <CampoDocumento
                        label="Telefone"
                        valor={cliente.telefone}
                    />

                    <CampoDocumento
                        label="E-mail"
                        valor={cliente.email}
                    />
                </SecaoDocumento>

                {/* Equipamento */}

                <SecaoDocumento titulo="Identificação do equipamento">
                    <CampoDocumento
                        label="Tipo"
                        valor={equipamento.tipo}
                    />

                    <CampoDocumento
                        label="Marca"
                        valor={equipamento.marca}
                    />

                    <CampoDocumento
                        label="Modelo"
                        valor={equipamento.modelo}
                    />

                    <CampoDocumento
                        label="Número de série"
                        valor={equipamento.numeroSerie}
                    />
                </SecaoDocumento>

                {/* Atendimento */}

                <SecaoDocumento titulo="Dados do atendimento">
                    <CampoDocumento
                        label="Defeito relatado pelo cliente"
                        valor={atendimento.defeitoRelatado}
                        completo
                    />

                    <CampoDocumento
                        label="Condição física"
                        valor={atendimento.condicaoFisica}
                        completo
                    />

                    <CampoDocumento
                        label="Acessórios recebidos"
                        valor={atendimento.acessorios}
                        completo
                    />

                    <CampoDocumento
                        label="Observações"
                        valor={atendimento.observacoes}
                        completo
                    />
                </SecaoDocumento>

                {/* Serviços e peças */}

                <section className="flex flex-col gap-4">
                    <h3 className="rounded bg-slate-100 px-3 py-2 text-sm font-bold text-slate-900">
                        Serviços e peças
                    </h3>

                    {itens.length === 0 ? (
                        <p className="text-sm text-slate-500">
                            Nenhum serviço ou peça informado.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-slate-300">
                                    <tr>
                                        <th className="p-2">Descrição</th>
                                        <th className="p-2">Qtd.</th>
                                        <th className="p-2 text-right">
                                            Valor unit.
                                        </th>
                                        <th className="p-2 text-right">
                                            Subtotal
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {itens.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="border-b border-slate-200"
                                        >
                                            <td className="break-words p-2">
                                                {item.descricao}
                                            </td>

                                            <td className="p-2">
                                                {item.quantidade}
                                            </td>

                                            <td className="whitespace-nowrap p-2 text-right">
                                                {formatarMoeda(
                                                    Math.round(
                                                        Number(item.valorUnitario) * 100
                                                    )
                                                )}
                                            </td>

                                            <td className="whitespace-nowrap p-2 text-right">
                                                {formatarMoeda(calcularSubtotal(item))}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <div className="flex flex-col gap-3 rounded bg-slate-100 p-4">
                        <div className="flex justify-between text-sm">
                            <span>Total de serviços</span>
                            <span>{formatarMoeda(totais.servicos)}</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span>Total de peças</span>
                            <span>{formatarMoeda(totais.pecas)}</span>
                        </div>

                        <div className="flex justify-between border-t border-slate-300 pt-3 font-bold">
                            <span>Total geral</span>
                            <span>{formatarMoeda(totais.total)}</span>
                        </div>
                    </div>
                </section>

                {/* Assinaturas */}

                <div className="mt-12 grid grid-cols-1 gap-12 text-center sm:grid-cols-2">
                    <div className="border-t border-slate-500 pt-2">
                        <p className="text-sm">Assinatura do cliente</p>
                    </div>

                    <div className="border-t border-slate-500 pt-2">
                        <p className="text-sm">Responsável técnico</p>
                    </div>
                </div>
            </article>
            <div className="flex flex-col items-center gap-3">

                <button
                    type="submit"
                    form="form-ordem-servico"
                    name="acao"
                    value="pdf"
                    disabled={gerandoPdf}
                    className="w-full rounded-lg bg-violet-400 px-6 py-4 font-semibold text-black transition hover:bg-violet-300 disabled:opacity-50 sm:w-auto"
                >
                    {gerandoPdf
                        ? "Gerando PDF..."
                        : "Baixar ordem de serviço em PDF"
                    }
                </button>

                <p className="text-center text-sm text-white/60">
                    Salve o documento antes de fechar ou recarregar a página.
                </p>

            </div>
        </section>
    );
}