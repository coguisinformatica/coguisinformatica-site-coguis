import {
    calcularSubtotalOrcamento,
    converterValorEmCentavos,
    formatarMoedaOrcamento,
    formatarQuantidadeOrcamento,
    formatarDataOrcamento
} from "./orcamento.js";

export async function gerarPdfOrcamento(dados) {

    const [{ jsPDF }, { autoTable }] = await Promise.all([
        import("jspdf"),
        import("jspdf-autotable")
    ]);

    const {
        empresa,
        cliente,
        orcamento,
        condicoes,
        logo,
        itens,
        totais
    } = dados;

    function possuiTexto(valor) {
        return Boolean(String(valor ?? "").trim());
    }

    function montarDocumento(compacto = false) {

        const doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
            compress: true
        });

        const larguraPagina = doc.internal.pageSize.getWidth();
        const alturaPagina = doc.internal.pageSize.getHeight();

        const margem = compacto ? 12 : 14;
        const margemInferior = 15;
        const larguraUtil = larguraPagina - margem * 2;

        const tamanhoFonte = compacto ? 8.5 : 9;
        const espacoSecoes = compacto ? 2.5 : 4;
        const preenchimento = compacto ? 1.2 : 2;

        const corTexto = [15, 23, 42];
        const corCinza = [100, 116, 139];
        const corSecao = [238, 242, 247];

        let y = margem;

        doc.setProperties({
            title: "Orçamento profissional"
        });

        function garantirEspaco(altura) {

            if (y + altura > alturaPagina - margemInferior) {

                doc.addPage();
                y = margem;

            }
        }

        function tabela(opcoes) {

            garantirEspaco(12);

            const {
                styles = {},
                headStyles = {},
                ...restante
            } = opcoes;

            autoTable(doc, {

                startY: y,

                margin: {
                    top: margem,
                    bottom: margemInferior,
                    left: margem,
                    right: margem
                },

                theme: "plain",

                showHead: "everyPage",

                rowPageBreak: "avoid",

                styles: {
                    font: "helvetica",
                    fontSize: tamanhoFonte,
                    textColor: corTexto,
                    cellPadding: preenchimento,
                    overflow: "linebreak",
                    valign: "top",
                    ...styles
                },

                headStyles: {
                    fillColor: corSecao,
                    textColor: corTexto,
                    fontStyle: "bold",
                    ...headStyles
                },

                ...restante

            });

            y = doc.lastAutoTable.finalY + espacoSecoes;
        }

        function camposPreenchidos(campos) {

            return campos.filter(
                ([, valor]) => possuiTexto(valor)
            );

        }

        function secaoDados(titulo, campos) {

            const preenchidos = camposPreenchidos(campos);

            if (!preenchidos.length) return;

            tabela({

                head: [[
                    {
                        content: titulo,
                        colSpan: 2
                    }
                ]],

                body: preenchidos,

                columnStyles: {
                    0: {
                        cellWidth: 43,
                        fontStyle: "bold"
                    },
                    1: {
                        cellWidth: larguraUtil - 43
                    }
                }

            });
        }

        // =====================================
        // Cabeçalho da empresa
        // =====================================

        let reservaLogo = 0;
        let alturaLogo = 0;

        if (logo?.dataUrl) {

            const larguraOriginal = Number(logo.largura);
            const alturaOriginal = Number(logo.altura);

            if (
                !Number.isFinite(larguraOriginal) ||
                !Number.isFinite(alturaOriginal) ||
                larguraOriginal <= 0 ||
                alturaOriginal <= 0
            ) {
                throw new Error("Logomarca inválida.");
            }

            const escala = Math.min(
                32 / larguraOriginal,
                (compacto ? 20 : 25) / alturaOriginal
            );

            const larguraLogo = larguraOriginal * escala;

            alturaLogo = alturaOriginal * escala;

            doc.addImage(
                logo.dataUrl,
                logo.formato,
                larguraPagina - margem - larguraLogo,
                margem,
                larguraLogo,
                alturaLogo
            );

            reservaLogo = 38;
        }

        const contatosEmpresa = camposPreenchidos([
            ["CPF / CNPJ", empresa.documento],
            ["Telefone", empresa.telefone],
            ["E-mail", empresa.email],
            ["Endereço", empresa.endereco]
        ]);

        tabela({

            body: [

                [{
                    content: empresa.nome,
                    styles: {
                        fontSize: compacto ? 12 : 14,
                        fontStyle: "bold"
                    }
                }],

                ...contatosEmpresa.map(
                    ([label, valor]) => [`${label}: ${valor}`]
                )

            ],

            tableWidth: larguraUtil - reservaLogo,

            styles: {
                cellPadding: 1
            }

        });

        if (doc.getNumberOfPages() === 1) {

            y = Math.max(
                y,
                margem + alturaLogo + espacoSecoes
            );

        }

        garantirEspaco(14);

        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.2);

        doc.line(
            margem,
            y,
            larguraPagina - margem,
            y
        );

        y += espacoSecoes;

        // =====================================
        // Identificação do orçamento
        // =====================================

        const identificacao = [

            [{
                content: `ORÇAMENTO Nº ${orcamento.numeroOrcamento}`,
                styles: {
                    fontSize: compacto ? 13 : 15,
                    fontStyle: "bold"
                }
            }],

            [
                `Data de emissão: ${formatarDataOrcamento(
                    orcamento.dataEmissao
                )}`
            ]

        ];

        if (orcamento.dataValidade) {

            identificacao.push([
                `Validade da proposta: ${formatarDataOrcamento(
                    orcamento.dataValidade
                )}`
            ]);

        }

        tabela({

            body: identificacao,

            styles: {
                halign: "center",
                cellPadding: 1
            },

            pageBreak: "avoid"

        });

        // =====================================
        // Dados do cliente
        // =====================================

        secaoDados("Dados do cliente", [
            ["Nome ou razão social", cliente.nome],
            ["CPF / CNPJ", cliente.documento],
            ["Telefone", cliente.telefone],
            ["E-mail", cliente.email],
            ["Endereço", cliente.endereco]
        ]);

        // =====================================
        // Objeto do orçamento
        // =====================================

        const objeto = [

            [{
                content: orcamento.titulo,
                styles: {
                    fontStyle: "bold"
                }
            }]

        ];

        if (possuiTexto(orcamento.descricao)) {

            objeto.push([orcamento.descricao]);

        }

        tabela({

            head: [["Objeto do orçamento"]],

            body: objeto

        });

        // =====================================
        // Serviços e produtos
        // =====================================

        function tabelaItens(titulo, lista) {

            if (!lista.length) return;

            const linhas = lista.map((item) => {

                const descricao = [item.nome];

                if (possuiTexto(item.categoria)) {

                    descricao.push(
                        `Categoria: ${item.categoria}`
                    );

                }

                if (
                    item.tipo === "produto" &&
                    possuiTexto(item.referencia)
                ) {

                    descricao.push(
                        `Código / referência: ${item.referencia}`
                    );

                }

                if (possuiTexto(item.descricao)) {

                    descricao.push(item.descricao);

                }

                const unidade =
                    item.unidade === "Personalizada"
                        ? item.unidadePersonalizada
                        : item.unidade;

                return [

                    descricao.join("\n"),

                    `${formatarQuantidadeOrcamento(
                        item.quantidade
                    )} ${unidade}`,

                    formatarMoedaOrcamento(
                        converterValorEmCentavos(
                            item.valorUnitario
                        )
                    ),

                    formatarMoedaOrcamento(
                        calcularSubtotalOrcamento(item)
                    )

                ];

            });

            // Calcular o espaço necessário para iniciar a tabela.

            const largurasColunas = [
                larguraUtil - 96,
                32,
                32,
                32
            ];

            const alturaLinha =
                tamanhoFonte *
                doc.getLineHeightFactor() /
                doc.internal.scaleFactor;

            const alturaCabecalho =
                2 * (alturaLinha + preenchimento * 2);

            const quantidadeLinhas = Math.max(

                ...linhas[0].map((texto, indice) => {

                    doc.setFont(
                        "helvetica",
                        indice === 3 ? "bold" : "normal"
                    );

                    doc.setFontSize(tamanhoFonte);

                    return doc.splitTextToSize(
                        String(texto),
                        largurasColunas[indice] -
                        preenchimento * 2 - 1
                    ).length;

                })

            );

            const alturaPrimeiroItem =
                quantidadeLinhas * alturaLinha +
                preenchimento * 2;

            const espacoNecessario =
                alturaCabecalho +
                alturaPrimeiroItem +
                2;

            const alturaDisponivelPagina =
                alturaPagina - margem - margemInferior;

            if (y > margem + 0.1) {

                garantirEspaco(
                    Math.min(
                        espacoNecessario,
                        alturaDisponivelPagina
                    )
                );

            }

            tabela({

                theme: "grid",

                head: [

                    [{
                        content: titulo,
                        colSpan: 4
                    }],

                    [
                        "Descrição",
                        "Qtd. / unidade",
                        "Valor unitário",
                        "Subtotal"
                    ]

                ],

                body: linhas,

                styles: {
                    lineColor: [226, 232, 240],
                    lineWidth: 0.15
                },

                columnStyles: {

                    0: {
                        cellWidth: larguraUtil - 96
                    },

                    1: {
                        cellWidth: 32
                    },

                    2: {
                        cellWidth: 32,
                        halign: "right"
                    },

                    3: {
                        cellWidth: 32,
                        halign: "right",
                        fontStyle: "bold"
                    }

                }

            });
        }

        tabelaItens(
            "Serviços",
            itens.filter((item) => item.tipo === "servico")
        );

        tabelaItens(
            "Produtos e materiais",
            itens.filter((item) => item.tipo === "produto")
        );

        // =====================================
        // Resumo financeiro
        // =====================================

        tabela({

            head: [[
                {
                    content: "Resumo financeiro",
                    colSpan: 2
                }
            ]],

            body: [

                [
                    "Total de serviços",
                    formatarMoedaOrcamento(totais.servicos)
                ],

                [
                    "Total de produtos e materiais",
                    formatarMoedaOrcamento(totais.produtos)
                ],

                [
                    "Subtotal",
                    formatarMoedaOrcamento(totais.subtotal)
                ],

                [
                    "Despesas adicionais",
                    formatarMoedaOrcamento(
                        totais.despesasAdicionais
                    )
                ],

                [
                    "Desconto",
                    (totais.desconto > 0 ? "- " : "") +
                    formatarMoedaOrcamento(totais.desconto)
                ],

                [
                    {
                        content: "Valor total do orçamento",
                        styles: {
                            fontStyle: "bold",
                            fontSize: 11,
                            fillColor: corSecao
                        }
                    },
                    {
                        content: formatarMoedaOrcamento(
                            totais.total
                        ),
                        styles: {
                            fontStyle: "bold",
                            fontSize: 11,
                            fillColor: corSecao
                        }
                    }
                ]

            ],

            columnStyles: {

                0: {
                    cellWidth: larguraUtil - 65
                },

                1: {
                    cellWidth: 65,
                    halign: "right"
                }

            },

            pageBreak: "avoid"

        });

        // =====================================
        // Condições comerciais
        // =====================================

        secaoDados("Condições comerciais", [

            ["Forma de pagamento", condicoes.formaPagamento],

            [
                "Prazo de execução ou entrega",
                condicoes.prazoExecucao
            ],

            ["Parcelamento", condicoes.parcelamento],

            ["Garantia oferecida", condicoes.garantia],

            [
                "Condições adicionais",
                condicoes.condicoesAdicionais
            ],

            ["Observações gerais", condicoes.observacoes]

        ]);

        // =====================================
        // Assinatura de aceite
        // =====================================

        const paginaAntesAssinatura = doc.getNumberOfPages();

        y += compacto ? 4 : 8;

        tabela({

            body: [

                ["________________________________________"],

                [{
                    content: cliente.nome,
                    styles: {
                        fontStyle: "bold"
                    }
                }],

                ["Assinatura de aceite do cliente"],

                ["Data: ____ / ____ / ________"]

            ],

            styles: {
                halign: "center",
                cellPadding: 1
            },

            pageBreak: "avoid"

        });

        const assinaturaEmNovaPagina =
            doc.getNumberOfPages() > paginaAntesAssinatura;

        // =====================================
        // Numeração das páginas
        // =====================================

        const numeroPaginas = doc.getNumberOfPages();

        for (
            let pagina = 1;
            pagina <= numeroPaginas;
            pagina++
        ) {

            doc.setPage(pagina);

            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);

            doc.setTextColor(...corCinza);

            doc.text(
                `Página ${pagina} de ${numeroPaginas}`,
                larguraPagina - margem,
                alturaPagina - 7,
                {
                    align: "right"
                }
            );

        }

        return {
            doc,
            numeroPaginas,
            assinaturaEmNovaPagina
        };
    }

    // =====================================
    // Seleção do melhor layout
    // =====================================

    let resultado = montarDocumento();

    if (resultado.numeroPaginas > 1) {

        const compacto = montarDocumento(true);

        if (
            compacto.numeroPaginas < resultado.numeroPaginas ||
            (
                compacto.numeroPaginas === resultado.numeroPaginas &&
                resultado.assinaturaEmNovaPagina &&
                !compacto.assinaturaEmNovaPagina
            )
        ) {

            resultado = compacto;

        }

    }

    // =====================================
    // Download do arquivo
    // =====================================

    const numeroSeguro = String(
        orcamento.numeroOrcamento
    )
        .replace(/[^a-zA-Z0-9_-]/g, "-")
        .slice(0, 60) || "sem-numero";

    resultado.doc.save(
        `orcamento-${numeroSeguro}.pdf`
    );
}