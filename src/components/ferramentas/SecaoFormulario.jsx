export default function SecaoFormulario({
    titulo,
    icone: Icone,
    prefixo,
    campos,
    valores,
    onChange,
    mostrarContagem = false
}) {

    const estiloCampo = `
        w-full rounded-lg
        border border-white/10
        bg-[#09090c] p-3
        text-white
        focus:border-violet-400
    `;

    return (

        <fieldset className="rounded-xl border border-white/10 bg-[#141219] p-6">

            <legend className="flex items-center gap-3 px-2 font-semibold text-violet-400">

                <Icone size={22} aria-hidden="true" />

                {titulo}

            </legend>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                {campos.map((campo) => {

                    const id = `${prefixo}-${campo.name}`;

                    return (

                        <div
                            key={campo.name}
                            className={`flex flex-col gap-2 ${campo.type === "textarea" ? "md:col-span-2" : ""
                                }`}
                        >

                            <label htmlFor={id}>
                                {campo.label}
                            </label>

                            {campo.type === "select" ? (

                                <select
                                    id={id}
                                    name={campo.name}
                                    required={campo.required}
                                    value={valores[campo.name]}
                                    onChange={onChange}
                                    className={estiloCampo}
                                >

                                    <option value="">
                                        Selecione uma opção
                                    </option>

                                    {campo.opcoes.map((opcao) => (

                                        <option
                                            key={opcao}
                                            value={opcao}
                                        >
                                            {opcao}
                                        </option>

                                    ))}

                                </select>

                            ) : campo.type === "textarea" ? (

                                    <>
                                        <textarea
                                            id={id}
                                            name={campo.name}
                                            required={campo.required}
                                            value={valores[campo.name]}
                                            onChange={onChange}
                                            rows={campo.rows || 4}
                                            maxLength={2000}
                                            aria-describedby={
                                                mostrarContagem ? `${id}-contagem` : undefined
                                            }
                                            className={`${estiloCampo} resize-y`}
                                        />

                                        {mostrarContagem && (
                                            <p
                                                id={`${id}-contagem`}
                                                className={`text-right text-xs ${valores[campo.name]?.length >= 2000
                                                        ? "text-amber-400"
                                                        : "text-white/50"
                                                    }`}
                                            >
                                                {valores[campo.name]?.length ?? 0} / 2000 caracteres
                                            </p>
                                        )}
                                    </>

                            ) : (

                                <input
                                    id={id}
                                    name={campo.name}
                                    type={campo.type}
                                    required={campo.required}
                                    value={valores[campo.name]}
                                    onChange={onChange}
                                    className={estiloCampo}
                                />

                            )}

                        </div>

                    );

                })}

            </div>

        </fieldset>

    );

}