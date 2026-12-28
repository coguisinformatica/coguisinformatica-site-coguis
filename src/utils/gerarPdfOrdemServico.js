import {
    calcularSubtotal,
    calcularTotais,
    formatarMoeda,
} from "./ordemServico.js";

function formatarData(data) {
    if (!data) return "Não informada";

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}

function campo(label, valor) {
    return `${label}: ${valor || "Não informado"}`;
}

function moeda(centavos) {
    return formatarMoeda(centavos).replace(/\u00a0/g, " ");
}

export async function gerarPdfOrdemServico({
    assistencia,
    cliente,
    equipamento,
    atendimento,
    itens,
    logo,
}) {

    const [{ jsPDF }, { autoTable }] = await Promise.all([
        import("jspdf"),
        import("jspdf-autotable"),
    ]);

    // Montagem do documento conforme o perfil selecionado

    function montarDocumento(perfil) {

        const doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
            compress: true,
        });

        const larguraPagina = doc.internal.pageSize.getWidth();
        const alturaPagina = doc.internal.pageSize.getHeight();

        const margem = perfil.margem;
        const larguraUtil = larguraPagina - margem * 2;

        const totais = calcularTotais(itens);

        let y = margem;

        // Configuração reutilizável das tabelas

        function tabela(opcoes) {

            autoTable(doc, {
                startY: y,

                margin: {
                    top: margem,
                    left: margem,
                    right: margem,
                    bottom: 17,
                },

                theme: "plain",
                rowPageBreak: "avoid",

                ...opcoes,

                styles: {
                    font: "helvetica",
                    fontSize: perfil.fonte,
                    cellPadding: perfil.padding,
                    textColor: [15, 23, 42],
                    overflow: "linebreak",
                    valign: "top",
                    ...opcoes.styles,
                },

                headStyles: {
                    fillColor: [238, 242, 247],
                    textColor: [15, 23, 42],
                    fontStyle: "bold",
                    ...opcoes.headStyles,
                },
            });

            y = doc.lastAutoTable.finalY + perfil.espacamento;
        }

        // Configuração reutilizável das seções

        function secao(titulo, linhas, colunas = 2) {

            tabela({
                head: [
                    [{ content: titulo, colSpan: colunas }],
                ],

                body: linhas,

                columnStyles:
                    colunas === 2
                        ? {
                            0: { cellWidth: larguraUtil / 2 },
                            1: { cellWidth: larguraUtil / 2 },
                        }
                        : {
                            0: { cellWidth: larguraUtil },
                        },
            });
        }

        // Cabeçalho da assistência técnica

        const dadosAssistencia = [
            assistencia.nome,
            assistencia.documento,
            assistencia.telefone,
            assistencia.email,
        ]
            .filter(Boolean)
            .join("\n");

        let logoDesenhada = false;

        tabela({
            body: logo
                ? [[dadosAssistencia, ""]]
                : [[dadosAssistencia]],

            columnStyles: logo
                ? {
                    0: { cellWidth: larguraUtil - 40 },
                    1: { cellWidth: 40 },
                }
                : {
                    0: { cellWidth: larguraUtil },
                },

            styles: {
                fontSize: perfil.fonte + 1,
                minCellHeight: perfil.alturaCabecalho,
            },

            didDrawCell(dados) {

                if (
                    !logo ||
                    logoDesenhada ||
                    dados.section !== "body" ||
                    dados.column.index !== 1
                ) {
                    return;
                }

                const escala = Math.min(
                    32 / logo.largura,
                    perfil.alturaLogo / logo.altura
                );

                const largura = logo.largura * escala;
                const altura = logo.altura * escala;

                doc.addImage(
                    logo.dataUrl,
                    logo.formato,
                    dados.cell.x + (dados.cell.width - largura) / 2,
                    dados.cell.y + 2,
                    largura,
                    altura
                );

                logoDesenhada = true;
            },
        });

        // Identificação da ordem de serviço

        tabela({
            pageBreak: "avoid",

            body: [
                [
                    {
                        content: `ORDEM DE SERVIÇO Nº ${atendimento.numeroOS}`,

                        styles: {
                            fontSize: perfil.titulo,
                            fontStyle: "bold",
                        },
                    },
                ],
                [
                    `Entrada: ${formatarData(atendimento.dataEntrada)} | Previsão de entrega: ${formatarData(atendimento.previsaoEntrega)}`,
                ],
            ],

            styles: {
                halign: "center",
            },
        });

        // Dados do cliente

        secao("Dados do cliente", [
            [
                campo("Nome", cliente.nome),
                campo("CPF ou CNPJ", cliente.documento),
            ],
            [
                campo("Telefone", cliente.telefone),
                campo("E-mail", cliente.email),
            ],
        ]);

        // Dados do equipamento

        secao("Identificação do equipamento", [
            [
                campo("Tipo", equipamento.tipo),
                campo("Marca", equipamento.marca),
            ],
            [
                campo("Modelo", equipamento.modelo),
                campo("Número de série", equipamento.numeroSerie),
            ],
        ]);

        // Dados do atendimento

        secao(
            "Dados do atendimento",
            [
                [
                    campo(
                        "Defeito relatado pelo cliente",
                        atendimento.defeitoRelatado
                    ),
                ],
                [
                    campo(
                        "Condição física",
                        atendimento.condicaoFisica
                    ),
                ],
                [
                    campo(
                        "Acessórios recebidos",
                        atendimento.acessorios
                    ),
                ],
                [
                    campo(
                        "Observações",
                        atendimento.observacoes
                    ),
                ],
            ],
            1
        );

        // Serviços e peças

        tabela({
            head: [
                [{ content: "Serviços e peças", colSpan: 4 }],
                ["Descrição", "Qtd.", "Valor unit.", "Subtotal"],
            ],

            body: itens.length
                ? itens.map((item) => [
                    item.descricao,
                    item.quantidade,
                    moeda(
                        Math.round(Number(item.valorUnitario) * 100)
                    ),
                    moeda(calcularSubtotal(item)),
                ])
                : [
                    [
                        {
                            content: "Nenhum serviço ou peça informado.",
                            colSpan: 4,
                        },
                    ],
                ],

            columnStyles: {
                0: { cellWidth: larguraUtil - 90 },
                1: { cellWidth: 18, halign: "center" },
                2: { cellWidth: 36, halign: "right" },
                3: { cellWidth: 36, halign: "right" },
            },
        });

        // Totais

        tabela({
            pageBreak: "avoid",

            body: [
                [
                    "Total de serviços",
                    moeda(totais.servicos),
                ],
                [
                    "Total de peças",
                    moeda(totais.pecas),
                ],
                [
                    {
                        content: "Total geral",
                        styles: { fontStyle: "bold" },
                    },
                    {
                        content: moeda(totais.total),
                        styles: { fontStyle: "bold" },
                    },
                ],
            ],

            styles: {
                fillColor: [238, 242, 247],
            },

            columnStyles: {
                1: { halign: "right" },
            },
        });

        // Espaço reservado para as assinaturas

        if (y + perfil.assinatura + 7 > alturaPagina - 17) {

            doc.addPage();

            y = margem;
        }

        y += perfil.assinatura;

        doc.setDrawColor(100);
        doc.setTextColor(15, 23, 42);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);

        const larguraAssinatura = larguraUtil / 2 - 8;

        doc.line(
            margem,
            y,
            margem + larguraAssinatura,
            y
        );

        doc.line(
            larguraPagina - margem - larguraAssinatura,
            y,
            larguraPagina - margem,
            y
        );

        doc.text(
            "Assinatura do cliente",
            margem + larguraAssinatura / 2,
            y + 5,
            { align: "center" }
        );

        doc.text(
            "Responsável técnico",
            larguraPagina - margem - larguraAssinatura / 2,
            y + 5,
            { align: "center" }
        );

        // Numeração das páginas

        const totalPaginas = doc.getNumberOfPages();

        for (let pagina = 1; pagina <= totalPaginas; pagina++) {

            doc.setPage(pagina);
            doc.setFontSize(8);
            doc.setTextColor(100);

            doc.text(
                `Página ${pagina} de ${totalPaginas}`,
                larguraPagina / 2,
                alturaPagina - 8,
                { align: "center" }
            );
        }

        return doc;

    } // Final da função montarDocumento

    // Perfil compacto padrão

    const documentoPadrao = montarDocumento({
        margem: 12,
        fonte: 9,
        padding: 1.2,
        espacamento: 2.5,
        alturaCabecalho: 22,
        alturaLogo: 18,
        titulo: 14,
        assinatura: 11,
    });

    let doc = documentoPadrao;

    // Compactação adicional, caso ultrapasse uma página

    if (documentoPadrao.getNumberOfPages() > 1) {

        const documentoCompacto = montarDocumento({
            margem: 10,
            fonte: 8.5,
            padding: 0.8,
            espacamento: 1.5,
            alturaCabecalho: 20,
            alturaLogo: 16,
            titulo: 13,
            assinatura: 8,
        });

        if (
            documentoCompacto.getNumberOfPages() <
            documentoPadrao.getNumberOfPages()
        ) {
            doc = documentoCompacto;
        }
    }

    // Nome seguro do arquivo

    const numeroOS = String(atendimento.numeroOS)
        .replace(/[^a-zA-Z0-9_-]/g, "-")
        .slice(0, 64);

    // Download

    doc.save(`ordem-de-servico-${numeroOS || "documento"}.pdf`);
}