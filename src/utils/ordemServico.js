export function calcularSubtotal(item) {

    const quantidade = Number(item.quantidade);
    const valor = Number(item.valorUnitario);

    if (
        !Number.isSafeInteger(quantidade) ||
        quantidade < 1 ||
        !Number.isFinite(valor) ||
        valor < 0
    ) {
        return 0;
    }

    const valorEmCentavos = Math.round(valor * 100);

    return quantidade * valorEmCentavos;

}

export function calcularTotais(itens) {

    const totais = {
        servicos: 0,
        pecas: 0,
        total: 0
    };

    for (const item of itens) {

        const subtotal = calcularSubtotal(item);

        if (item.tipo === "servico") {
            totais.servicos += subtotal;
        } else if (item.tipo === "peca") {
            totais.pecas += subtotal;
        }

    }

    totais.total = totais.servicos + totais.pecas;

    return totais;

}

export function formatarMoeda(centavos) {

    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(centavos / 100);

}