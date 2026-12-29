import { useEffect, useRef } from "react";
import { Download } from "lucide-react";

import {
    calcularSubtotalOrcamento,
    converterValorEmCentavos,
    formatarMoedaOrcamento,
    formatarQuantidadeOrcamento,
    formatarDataOrcamento
} from "../../utils/orcamento.js";

import "./PreviaOrcamento.css";

function possuiTexto(valor) {
    return Boolean(String(valor ?? "").trim());
}

function CampoDocumento({ label, valor }) {
    if (!possuiTexto(valor)) return null;

    return (
        <div className="orcamento-campo">
            <span>{label}</span>
            <p>{valor}</p>
        </div>
    );
}

function SecaoDocumento({ titulo, children }) {
    return (
        <section className="orcamento-secao">
            <h3>{titulo}</h3>
            {children}
        </section>
    );
}

function ListaItens({ titulo, itens }) {
    if (!itens.length) return null;

    return (
        <SecaoDocumento titulo={titulo}>

            <div className="orcamento-lista">

                {itens.map((item) => (

                    <div
                        key={item.id}
                        className="orcamento-item"
                    >

                        <div className="orcamento-item-descricao">

                            <strong>{item.nome}</strong>

                            <CampoDocumento
                                label="Categoria"
                                valor={item.categoria}
                            />

                            {item.tipo === "produto" && (
                                <CampoDocumento
                                    label="Código / referência"
                                    valor={item.referencia}
                                />
                            )}

                            {possuiTexto(item.descricao) && (
                                <p>{item.descricao}</p>
                            )}

                        </div>

                        <CampoDocumento
                            label="Quantidade / unidade"
                            valor={
                                `${formatarQuantidadeOrcamento(item.quantidade)} ` +
                                (
                                    item.unidade === "Personalizada"
                                        ? item.unidadePersonalizada
                                        : item.unidade
                                )
                            }
                        />

                        <CampoDocumento
                            label="Valor unitário"
                            valor={formatarMoedaOrcamento(
                                converterValorEmCentavos(
                                    item.valorUnitario
                                )
                            )}
                        />

                        <div className="orcamento-item-subtotal">
                            <span>Subtotal</span>

                            <strong>
                                {formatarMoedaOrcamento(
                                    calcularSubtotalOrcamento(item)
                                )}
                            </strong>
                        </div>

                    </div>

                ))}

            </div>

        </SecaoDocumento>
    );
}

function LinhaFinanceira({ label, valor, negativo = false }) {
    return (
        <div className="orcamento-linha-financeira">
            <span>{label}</span>

            <strong>
                {negativo && valor > 0 ? "− " : ""}
                {formatarMoedaOrcamento(valor)}
            </strong>
        </div>
    );
}

export default function PreviaOrcamento({
    dados,
    onFechar,
    onBaixarPdf,
    gerandoPdf,
    erroPdf
}) {
    const referenciaPrevia = useRef(null);

    useEffect(() => {
        referenciaPrevia.current?.focus();
    }, []);

    const {
        empresa,
        cliente,
        orcamento,
        condicoes,
        logo,
        itens,
        totais
    } = dados;

    const servicos = itens.filter(
        (item) => item.tipo === "servico"
    );

    const produtos = itens.filter(
        (item) => item.tipo === "produto"
    );

    const camposCondicoes = [
        ["Forma de pagamento", condicoes.formaPagamento],
        ["Prazo de execução ou entrega", condicoes.prazoExecucao],
        ["Parcelamento", condicoes.parcelamento],
        ["Garantia oferecida", condicoes.garantia],
        ["Condições adicionais", condicoes.condicoesAdicionais],
        ["Observações gerais", condicoes.observacoes]
    ];

    const possuiCondicoes = camposCondicoes.some(
        ([, valor]) => possuiTexto(valor)
    );

    return (
        <section
            ref={referenciaPrevia}
            tabIndex={-1}
            className="mt-12 outline-none"
            aria-labelledby="titulo-previa-orcamento"
        >

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <h2 id="titulo-previa-orcamento">
                    Pré-visualização do orçamento
                </h2>

                <div className="flex flex-col gap-3 sm:flex-row">

                    <div className="flex flex-col gap-3 sm:flex-row">

                        <button
                            type="button"
                            onClick={onFechar}
                            className="rounded-lg border border-white/20 px-4 py-3 text-sm transition hover:border-violet-400"
                        >
                            Fechar pré-visualização
                        </button>

                        <button
                            type="button"
                            onClick={onBaixarPdf}
                            disabled={gerandoPdf}
                            className="flex items-center justify-center gap-2 rounded-lg bg-violet-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-violet-300 disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            <Download size={18} />

                            {gerandoPdf ? "Gerando PDF..." : "Baixar PDF"}

                        </button>

                    </div>

                </div>

            </div>

            {erroPdf && (

                <p
                    role="alert"
                    className="mb-4 rounded-lg border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-400"
                >
                    {erroPdf}
                </p>

            )}

            <article className="orcamento-documento">

                {/* Cabeçalho da empresa */}

                <header className="orcamento-cabecalho">

                    <div className="orcamento-empresa">

                        <h2>{empresa.nome}</h2>

                        <CampoDocumento
                            label="CPF / CNPJ"
                            valor={empresa.documento}
                        />

                        <CampoDocumento
                            label="Telefone"
                            valor={empresa.telefone}
                        />

                        <CampoDocumento
                            label="E-mail"
                            valor={empresa.email}
                        />

                        <CampoDocumento
                            label="Endereço"
                            valor={empresa.endereco}
                        />

                    </div>

                    {logo?.dataUrl && (
                        <img
                            src={logo.dataUrl}
                            alt="Logomarca da empresa"
                            className="orcamento-logo"
                        />
                    )}

                </header>

                {/* Identificação do orçamento */}

                <div className="orcamento-identificacao">

                    <h2>
                        ORÇAMENTO Nº {orcamento.numeroOrcamento}
                    </h2>

                    <p>
                        Data de emissão:{" "}
                        {formatarDataOrcamento(
                            orcamento.dataEmissao
                        )}
                    </p>

                    {orcamento.dataValidade && (
                        <p>
                            Validade da proposta:{" "}
                            {formatarDataOrcamento(
                                orcamento.dataValidade
                            )}
                        </p>
                    )}

                </div>

                {/* Dados do cliente */}

                <SecaoDocumento titulo="Dados do cliente">

                    <div className="orcamento-grade">

                        <CampoDocumento
                            label="Nome ou razão social"
                            valor={cliente.nome}
                        />

                        <CampoDocumento
                            label="CPF / CNPJ"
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

                        <CampoDocumento
                            label="Endereço"
                            valor={cliente.endereco}
                        />

                    </div>

                </SecaoDocumento>

                {/* Objeto do orçamento */}

                <SecaoDocumento titulo="Objeto do orçamento">

                    <div className="orcamento-objeto">

                        <strong>{orcamento.titulo}</strong>

                        {possuiTexto(orcamento.descricao) && (
                            <p>{orcamento.descricao}</p>
                        )}

                    </div>

                </SecaoDocumento>

                {/* Produtos e serviços */}

                <ListaItens
                    titulo="Serviços"
                    itens={servicos}
                />

                <ListaItens
                    titulo="Produtos e materiais"
                    itens={produtos}
                />

                {/* Resumo financeiro */}

                <SecaoDocumento titulo="Resumo financeiro">

                    <div className="orcamento-financeiro">

                        <LinhaFinanceira
                            label="Total de serviços"
                            valor={totais.servicos}
                        />

                        <LinhaFinanceira
                            label="Total de produtos e materiais"
                            valor={totais.produtos}
                        />

                        <LinhaFinanceira
                            label="Subtotal"
                            valor={totais.subtotal}
                        />

                        <LinhaFinanceira
                            label="Despesas adicionais"
                            valor={totais.despesasAdicionais}
                        />

                        <LinhaFinanceira
                            label="Desconto"
                            valor={totais.desconto}
                            negativo
                        />

                        <div className="orcamento-total">

                            <span>Valor total do orçamento</span>

                            <strong>
                                {formatarMoedaOrcamento(totais.total)}
                            </strong>

                        </div>

                    </div>

                </SecaoDocumento>

                {/* Condições comerciais */}

                {possuiCondicoes && (

                    <SecaoDocumento titulo="Condições comerciais">

                        <div className="orcamento-grade">

                            {camposCondicoes.map(([label, valor]) => (

                                <CampoDocumento
                                    key={label}
                                    label={label}
                                    valor={valor}
                                />

                            ))}

                        </div>

                    </SecaoDocumento>

                )}

                {/* Aceite do cliente */}

                <div className="orcamento-assinatura">

                    <div className="orcamento-linha-assinatura" />

                    <strong>{cliente.nome}</strong>

                    <span>Assinatura de aceite do cliente</span>

                    <span>Data: ____ / ____ / ________</span>

                </div>

            </article>

        </section>
    );
}