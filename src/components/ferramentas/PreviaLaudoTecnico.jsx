import "./PreviaLaudoTecnico.css";

function Campo({ titulo, valor }) {
    if (!valor?.trim()) return null;

    return (
        <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">
                {titulo}
            </p>

            <p className="whitespace-pre-wrap break-words text-sm text-slate-800">
                {valor}
            </p>
        </div>
    );
}

function Secao({ titulo, children }) {
    return (
        <section className="space-y-4">
            <h3 className="rounded-md bg-slate-100 px-4 py-3 text-sm font-bold text-slate-900">
                {titulo}
            </h3>

            <div className="space-y-4 px-2">
                {children}
            </div>
        </section>
    );
}

function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}

export default function PreviaLaudoTecnico({
    assistencia,
    cliente,
    equipamento,
    laudo,
    avaliacao,
    logo
}) {
    return (
        <article className="laudo-documento space-y-8 rounded-lg bg-white p-5 text-slate-900 sm:p-10">

            {/* Cabeçalho */}

            <header className="flex items-start justify-between gap-4 border-b border-slate-300 pb-6">

                <div className="min-w-0 break-words">
                    <h2 className="text-xl font-bold text-slate-900">
                        {assistencia.nome}
                    </h2>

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
                        className="h-20 w-24 shrink-0 object-contain sm:h-24 sm:w-32"
                    />
                )}

            </header>

            {/* Identificação do laudo */}

            <div className="space-y-2 break-words text-center">

                <h2 className="text-xl font-bold text-slate-900">
                    LAUDO TÉCNICO Nº {laudo.numeroLaudo}
                </h2>

                <p className="text-sm">
                    Data de emissão: {formatarData(laudo.dataLaudo)}
                </p>

                {laudo.numeroOS && (
                    <p className="text-sm">
                        Ordem de serviço vinculada: {laudo.numeroOS}
                    </p>
                )}

            </div>

            {/* Dados do cliente */}

            <Secao titulo="Dados do cliente">

                <div className="grid gap-4 sm:grid-cols-2">

                    <Campo titulo="Nome" valor={cliente.nome} />

                    <Campo titulo="CPF ou CNPJ" valor={cliente.documento} />

                    <Campo titulo="Telefone" valor={cliente.telefone} />

                    <Campo titulo="E-mail" valor={cliente.email} />

                </div>

            </Secao>

            {/* Equipamento */}

            <Secao titulo="Identificação do equipamento">

                <div className="grid gap-4 sm:grid-cols-2">

                    <Campo titulo="Tipo" valor={equipamento.tipo} />

                    <Campo titulo="Marca" valor={equipamento.marca} />

                    <Campo titulo="Modelo" valor={equipamento.modelo} />

                    <Campo titulo="Número de série" valor={equipamento.numeroSerie} />

                </div>

            </Secao>

            {/* Avaliação técnica */}

            <Secao titulo="Avaliação técnica">

                <Campo
                    titulo="Problema relatado pelo cliente"
                    valor={avaliacao.problemaRelatado}
                />

                <Campo
                    titulo="Condição física do equipamento"
                    valor={avaliacao.condicaoEquipamento}
                />

                <Campo
                    titulo="Testes realizados"
                    valor={avaliacao.testesRealizados}
                />

                <Campo
                    titulo="Diagnóstico e defeitos constatados"
                    valor={avaliacao.diagnostico}
                />

            </Secao>

            {/* Conclusão técnica */}

            <Secao titulo="Conclusão técnica">

                <p className="whitespace-pre-wrap break-words text-sm">
                    {avaliacao.conclusao}
                </p>

            </Secao>

            {avaliacao.recomendacoes?.trim() && (
                <Secao titulo="Recomendações">

                    <p className="whitespace-pre-wrap break-words text-sm">
                        {avaliacao.recomendacoes}
                    </p>

                </Secao>
            )}

            {avaliacao.observacoes?.trim() && (
                <Secao titulo="Observações adicionais">

                    <p className="whitespace-pre-wrap break-words text-sm">
                        {avaliacao.observacoes}
                    </p>

                </Secao>
            )}

            {/* Assinatura */}

            <div className="mx-auto max-w-xs break-words pt-12 text-center">

                <div className="border-t border-slate-500 pt-3">

                    <p className="text-sm font-semibold">
                        {laudo.responsavelTecnico}
                    </p>

                    <p className="text-sm text-slate-600">
                        Responsável técnico
                    </p>

                </div>

            </div>

        </article>
    );
}