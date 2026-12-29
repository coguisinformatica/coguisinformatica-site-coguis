function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}

function campo(titulo, valor) {
    return `${titulo}\n${valor.trim()}`;
}

export async function gerarPdfLaudoTecnico({
    assistencia,
    cliente,
    equipamento,
    laudo,
    avaliacao,
    logo
}) {

    const [{ jsPDF }, { autoTable }] = await Promise.all([
        import("jspdf"),
        import("jspdf-autotable")
    ]);

    // Montagem do documento conforme o perfil selecionado

    function montarDocumento(perfil) {

        const doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
            compress: true
        });

        const larguraPagina = doc.internal.pageSize.getWidth();
        const alturaPagina = doc.internal.pageSize.getHeight();

        const margem = perfil.margem;
        const margemInferior = 17;
        const larguraUtil = larguraPagina - margem * 2;

        let y = margem;

        // Configuração reutilizável das tabelas

        function tabela(opcoes) {

            if (y > alturaPagina - margemInferior - 15) {
                doc.addPage();
                y = margem;
            }

            autoTable(doc, {

                startY: y,

                margin: {
                    top: margem,
                    left: margem,
                    right: margem,
                    bottom: margemInferior
                },

                theme: "plain",
                rowPageBreak: "auto",

                ...opcoes,

                styles: {
                    font: "helvetica",
                    fontSize: perfil.fonte,
                    cellPadding: perfil.padding,
                    textColor: [15, 23, 42],
                    overflow: "linebreak",
                    valign: "top",
                    ...opcoes.styles
                },

                headStyles: {
                    fillColor: [238, 242, 247],
                    textColor: [15, 23, 42],
                    fontStyle: "bold",
                    ...opcoes.headStyles
                }

            });

            y = doc.lastAutoTable.finalY + perfil.espacamento;
        }

        // Configuração reutilizável das seções

        function secao(titulo, linhas, colunas = 1) {

            if (!linhas.length) return;

            tabela({

                head: [
                    [{ content: titulo, colSpan: colunas }]
                ],

                body: linhas,

                showHead: "everyPage",

                columnStyles: colunas === 2
                    ? {
                        0: { cellWidth: larguraUtil / 2 },
                        1: { cellWidth: larguraUtil / 2 }
                    }
                    : {
                        0: { cellWidth: larguraUtil }
                    }

            });
        }

        // Organiza os campos preenchidos

        function organizarCampos(campos, colunas = 1) {

            const preenchidos = campos
                .filter(([, valor]) => valor?.trim())
                .map(([titulo, valor]) => campo(titulo, valor));

            const linhas = [];

            for (let i = 0; i < preenchidos.length; i += colunas) {

                const linha = preenchidos.slice(i, i + colunas);

                while (linha.length < colunas) {
                    linha.push("");
                }

                linhas.push(linha);
            }

            return linhas;
        }

        // Cabeçalho da assistência técnica

        const dadosAssistencia = [
            assistencia.nome,
            assistencia.documento,
            assistencia.telefone,
            assistencia.email
        ]
            .filter((valor) => valor?.trim())
            .join("\n");

        let logoDesenhada = false;

        tabela({

            body: logo
                ? [[dadosAssistencia, ""]]
                : [[dadosAssistencia]],

            columnStyles: logo
                ? {
                    0: { cellWidth: larguraUtil - 40 },
                    1: { cellWidth: 40 }
                }
                : {
                    0: { cellWidth: larguraUtil }
                },

            styles: {
                fontSize: 11,
                minCellHeight: 21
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
                    18 / logo.altura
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
            }

        });

        // Linha divisória

        doc.setDrawColor(200);

        doc.line(
            margem,
            y,
            larguraPagina - margem,
            y
        );

        y += 4;

        // Identificação do laudo

        const identificacao = [

            [
                {
                    content: `LAUDO TÉCNICO Nº ${laudo.numeroLaudo}`,
                    styles: {
                        fontSize: 14,
                        fontStyle: "bold"
                    }
                }
            ],

            [
                `Data de emissão: ${formatarData(laudo.dataLaudo)}`
            ]

        ];

        if (laudo.numeroOS?.trim()) {

            identificacao.push([
                `Ordem de serviço vinculada: ${laudo.numeroOS}`
            ]);

        }

        tabela({

            pageBreak: "avoid",

            body: identificacao,

            styles: {
                halign: "center"
            }

        });

        // Dados do cliente

        secao(
            "Dados do cliente",
            organizarCampos([
                ["Nome", cliente.nome],
                ["CPF ou CNPJ", cliente.documento],
                ["Telefone", cliente.telefone],
                ["E-mail", cliente.email]
            ], 2),
            2
        );

        // Identificação do equipamento

        secao(
            "Identificação do equipamento",
            organizarCampos([
                ["Tipo", equipamento.tipo],
                ["Marca", equipamento.marca],
                ["Modelo", equipamento.modelo],
                ["Número de série", equipamento.numeroSerie]
            ], 2),
            2
        );

        // Avaliação técnica

        secao(
            "Avaliação técnica",
            organizarCampos([
                [
                    "Problema relatado pelo cliente",
                    avaliacao.problemaRelatado
                ],
                [
                    "Condição física do equipamento",
                    avaliacao.condicaoEquipamento
                ],
                [
                    "Testes realizados",
                    avaliacao.testesRealizados
                ],
                [
                    "Diagnóstico e defeitos constatados",
                    avaliacao.diagnostico
                ]
            ])
        );

        // Conclusão técnica

        secao("Conclusão técnica", [
            [avaliacao.conclusao]
        ]);

        // Recomendações

        if (avaliacao.recomendacoes?.trim()) {

            secao("Recomendações", [
                [avaliacao.recomendacoes]
            ]);

        }

        // Observações adicionais

        if (avaliacao.observacoes?.trim()) {

            secao("Observações adicionais", [
                [avaliacao.observacoes]
            ]);

        }

        // Assinatura do responsável técnico

        const paginaAntesAssinatura = doc.getNumberOfPages();

        let assinaturaDesenhada = false;

        tabela({

            pageBreak: "avoid",
            rowPageBreak: "avoid",

            body: [
                [
                    `${laudo.responsavelTecnico}\nResponsável técnico`
                ]
            ],

            styles: {

                fontSize: 10,
                halign: "center",

                cellPadding: {
                    top: 11,
                    right: 2,
                    bottom: 2,
                    left: 2
                }

            },

            didDrawCell(dados) {

                if (
                    dados.section !== "body" ||
                    assinaturaDesenhada
                ) {
                    return;
                }

                const centro = larguraPagina / 2;
                const larguraAssinatura = 80;
                const alturaLinha = dados.cell.y + 7;

                doc.setDrawColor(100);

                doc.line(
                    centro - larguraAssinatura / 2,
                    alturaLinha,
                    centro + larguraAssinatura / 2,
                    alturaLinha
                );

                assinaturaDesenhada = true;
            }

        });

        const assinaturaEmOutraPagina =
            doc.getNumberOfPages() > paginaAntesAssinatura;

        // Numeração das páginas

        const totalPaginas = doc.getNumberOfPages();

        for (let pagina = 1; pagina <= totalPaginas; pagina++) {

            doc.setPage(pagina);
            doc.setFont("helvetica", "normal");
            doc.setFontSize(8);
            doc.setTextColor(100);

            doc.text(
                `Página ${pagina} de ${totalPaginas}`,
                larguraPagina / 2,
                alturaPagina - 8,
                { align: "center" }
            );

        }

        return {
            doc,
            assinaturaEmOutraPagina
        };

    } // Final da função montarDocumento

    // Perfil padrão

    const documentoPadrao = montarDocumento({
        margem: 12,
        fonte: 10,
        padding: 1.2,
        espacamento: 2.5
    });

    let doc = documentoPadrao.doc;

    // Perfil compacto

    if (documentoPadrao.assinaturaEmOutraPagina) {

        const documentoCompacto = montarDocumento({
            margem: 10,
            fonte: 9.5,
            padding: 0.9,
            espacamento: 1.5
        });

        if (
            documentoCompacto.doc.getNumberOfPages() <
            documentoPadrao.doc.getNumberOfPages()
        ) {
            doc = documentoCompacto.doc;
        }

    }

    // Nome seguro do arquivo

    const numeroLaudo = String(laudo.numeroLaudo)
        .replace(/[^a-zA-Z0-9_-]/g, "-")
        .slice(0, 64);

    // Download

    doc.save(
        `laudo-tecnico-${numeroLaudo || "documento"}.pdf`
    );

}