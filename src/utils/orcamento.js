const LIMITE_SEGURO = BigInt(Number.MAX_SAFE_INTEGER);


// Converte valores decimais sem perder precisão

function converterDecimal(valor, casas, nomeCampo) {

    const texto = String(valor ?? "").trim();

    const padrao = new RegExp(
        `^(\\d+)(?:[.,](\\d{1,${casas}}))?$`
    );

    const resultado = texto.match(padrao);

    if (!resultado) {

        throw new Error(`${nomeCampo} inválido.`);

    }

    const [, inteiro, decimal = ""] = resultado;

    const escala = 10n ** BigInt(casas);

    const convertido =
        BigInt(inteiro) * escala +
        BigInt(decimal.padEnd(casas, "0"));

    if (convertido > LIMITE_SEGURO) {

        throw new Error(`${nomeCampo} excede o limite permitido.`);

    }

    return Number(convertido);
}


// Converte valores monetários em centavos

export function converterValorEmCentavos(valor) {

    return converterDecimal(
        valor,
        2,
        "Valor monetário"
    );

}


// Converte quantidades em milésimos

export function converterQuantidade(quantidade) {

    const resultado = converterDecimal(
        quantidade,
        3,
        "Quantidade"
    );

    if (resultado <= 0) {

        throw new Error(
            "A quantidade deve ser maior que zero."
        );

    }

    return resultado;
}


// Verifica o limite numérico seguro

function numeroSeguro(valor) {

    if (valor > LIMITE_SEGURO) {

        throw new Error(
            "O total excede o limite permitido."
        );

    }

    return Number(valor);
}


// Calcula o subtotal de um item

export function calcularSubtotalOrcamento(item) {

    const quantidade = BigInt(
        converterQuantidade(item.quantidade)
    );

    const valorUnitario = BigInt(
        converterValorEmCentavos(item.valorUnitario)
    );

    const subtotal =
        (quantidade * valorUnitario + 500n) / 1000n;

    return numeroSeguro(subtotal);
}


// Calcula os totais do orçamento

export function calcularTotaisOrcamento(
    itens,
    {
        despesasAdicionais = "",
        desconto = ""
    } = {}
) {

    let servicos = 0n;
    let produtos = 0n;

    for (const item of itens) {

        const subtotal = BigInt(
            calcularSubtotalOrcamento(item)
        );

        if (item.tipo === "servico") {

            servicos += subtotal;

        } else if (item.tipo === "produto") {

            produtos += subtotal;

        } else {

            throw new Error("Tipo de item inválido.");

        }

    }

    const subtotal = servicos + produtos;

    const despesas = BigInt(
        converterValorEmCentavos(
            String(despesasAdicionais).trim() || "0"
        )
    );

    const valorDesconto = BigInt(
        converterValorEmCentavos(
            String(desconto).trim() || "0"
        )
    );

    if (valorDesconto > subtotal) {

        throw new Error(
            "O desconto não pode ultrapassar o subtotal."
        );

    }

    const total =
        subtotal + despesas - valorDesconto;

    return {

        servicos: numeroSeguro(servicos),

        produtos: numeroSeguro(produtos),

        subtotal: numeroSeguro(subtotal),

        despesasAdicionais: numeroSeguro(despesas),

        desconto: numeroSeguro(valorDesconto),

        total: numeroSeguro(total)

    };
}

// Formatação monetária brasileira

export function formatarMoedaOrcamento(centavos) {

    if (
        !Number.isSafeInteger(centavos) ||
        centavos < 0
    ) {

        throw new Error("Valor em centavos inválido.");

    }

    const valor = BigInt(centavos);

    const reais = valor / 100n;

    const parteDecimal = String(
        valor % 100n
    ).padStart(2, "0");

    const reaisFormatados =
        new Intl.NumberFormat("pt-BR").format(reais);

    return `R$ ${reaisFormatados},${parteDecimal}`;
}

function exigirTextoOrcamento(valor, mensagem) {
    if (!String(valor ?? "").trim()) {
        throw new Error(mensagem);
    }
}

function validarDataOrcamento(valor, nomeCampo) {
    const texto = String(valor ?? "");

    if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
        throw new Error(`${nomeCampo} inválida.`);
    }

    const ano = Number(texto.slice(0, 4));
    const data = new Date(`${texto}T00:00:00Z`);

    if (
        ano < 1900 ||
        ano > 9999 ||
        Number.isNaN(data.getTime()) ||
        data.toISOString().slice(0, 10) !== texto
    ) {
        throw new Error(`${nomeCampo} inválida.`);
    }
}

export function validarOrcamento({
    empresa,
    cliente,
    orcamento,
    itens,
    despesasAdicionais,
    desconto
}) {
    exigirTextoOrcamento(
        empresa.nome,
        "Informe o nome da empresa ou profissional."
    );

    exigirTextoOrcamento(
        cliente.nome,
        "Informe o nome do cliente."
    );

    exigirTextoOrcamento(
        orcamento.numeroOrcamento,
        "Informe o número do orçamento."
    );

    validarDataOrcamento(
        orcamento.dataEmissao,
        "Data de emissão"
    );

    exigirTextoOrcamento(
        orcamento.titulo,
        "Informe o título ou objeto do orçamento."
    );

    if (orcamento.dataValidade) {
        validarDataOrcamento(
            orcamento.dataValidade,
            "Data de validade"
        );

        if (orcamento.dataValidade < orcamento.dataEmissao) {
            throw new Error(
                "A validade da proposta não pode ser anterior à data de emissão."
            );
        }
    }

    if (!itens.length) {
        throw new Error(
            "Adicione pelo menos um produto ou serviço ao orçamento."
        );
    }

    itens.forEach((item, indice) => {
        const identificacao = `Item ${indice + 1}`;

        exigirTextoOrcamento(
            item.nome,
            `${identificacao}: informe o nome do produto ou serviço.`
        );

        exigirTextoOrcamento(
            item.unidade,
            `${identificacao}: informe a unidade de medida.`
        );

        if (item.unidade === "Personalizada") {
            exigirTextoOrcamento(
                item.unidadePersonalizada,
                `${identificacao}: informe a unidade personalizada.`
            );
        }

        try {
            calcularSubtotalOrcamento(item);
        } catch (error) {
            throw new Error(
                `${identificacao}: ${error.message}`
            );
        }
    });

    return calcularTotaisOrcamento(itens, {
        despesasAdicionais,
        desconto
    });
}

export function formatarQuantidadeOrcamento(quantidade) {
    const valor = BigInt(converterQuantidade(quantidade));

    const inteira = valor / 1000n;

    const decimal = String(valor % 1000n)
        .padStart(3, "0")
        .replace(/0+$/, "");

    const formatado = new Intl.NumberFormat("pt-BR")
        .format(inteira);

    return decimal
        ? `${formatado},${decimal}`
        : formatado;
}

export function formatarDataOrcamento(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}