import { useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

const TAMANHO_MAXIMO = 2 * 1024 * 1024;

const FORMATOS_PERMITIDOS = [
    "image/png",
    "image/jpeg",
];

export default function LogoAssistencia({ logo, setLogo }) {
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function selecionarLogo(event) {
        const arquivo = event.target.files?.[0];

        event.target.value = "";

        if (!arquivo) return;

        setErro("");

        if (!FORMATOS_PERMITIDOS.includes(arquivo.type)) {
            setErro("Selecione uma imagem PNG ou JPG.");
            return;
        }

        if (arquivo.size > TAMANHO_MAXIMO) {
            setErro("A imagem deve possuir no máximo 2 MB.");
            return;
        }

        setCarregando(true);

        try {
            const dataUrl = await new Promise((resolve, reject) => {
                const leitor = new FileReader();

                leitor.onload = () => resolve(leitor.result);
                leitor.onerror = reject;
                leitor.onabort = reject;

                leitor.readAsDataURL(arquivo);
            });

            const imagem = new Image();

            imagem.src = dataUrl;

            await imagem.decode();

            setLogo({
                nome: arquivo.name,
                dataUrl,
                formato: arquivo.type === "image/png" ? "PNG" : "JPEG",
                largura: imagem.naturalWidth,
                altura: imagem.naturalHeight,
            });
        } catch {
            setErro("Não foi possível carregar a imagem.");
        } finally {
            setCarregando(false);
        }
    }

    function removerLogo() {
        setLogo(null);
        setErro("");
    }

    return (
        <fieldset className="rounded-xl border border-white/10 bg-[#141219] p-6">
            <legend className="flex items-center gap-3 px-2 font-semibold text-violet-400">
                <ImagePlus size={22} aria-hidden="true" />
                Logomarca da assistência técnica (opcional)
            </legend>

            <div className="flex flex-col gap-4">
                <label
                    htmlFor="logo-assistencia"
                    className="text-sm text-white"
                >
                    Selecione sua logomarca
                </label>

                <input
                    id="logo-assistencia"
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={selecionarLogo}
                    disabled={carregando}
                    className="w-full rounded-lg border border-white/10 bg-[#09090c] p-3 text-sm text-white file:mr-4 file:rounded-md file:border-0 file:bg-violet-400 file:px-4 file:py-2 file:font-semibold file:text-black"
                />

                <p className="text-sm text-white/60">
                    Formatos aceitos: PNG e JPG. Tamanho máximo: 2 MB.
                </p>

                {carregando && (
                    <p role="status">Carregando imagem...</p>
                )}

                {erro && (
                    <p role="alert" className="text-sm text-red-400">
                        {erro}
                    </p>
                )}

                {logo && (
                    <div className="flex flex-col items-start gap-4">
                        <div className="flex h-40 w-full max-w-xs items-center justify-center rounded-lg bg-white p-4">
                            <img
                                src={logo.dataUrl}
                                alt="Pré-visualização da logomarca"
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>

                        <p className="break-all text-sm text-white/60">
                            {logo.nome}
                        </p>

                        <button
                            type="button"
                            onClick={removerLogo}
                            disabled={carregando}
                            className="flex items-center gap-2 rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-400 hover:bg-red-400/10"
                        >
                            <Trash2 size={16} />
                            Remover logomarca
                        </button>
                    </div>
                )}

                <p className="text-sm text-white/60">
                    Sua imagem é processada localmente e não é enviada
                    para nossos servidores.
                </p>
            </div>
        </fieldset>
    );
}