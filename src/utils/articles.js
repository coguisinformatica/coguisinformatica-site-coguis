
/**
 * Normaliza textos para pesquisas sem distinção
 * de acentos, maiúsculas e minúsculas.
 */
export function normalizeText(text = "") {
    return String(text)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, " ");
}

/**
 * Ordena os artigos do mais recente ao mais antigo,
 * sem modificar o array original.
 */
export function sortArticles(articles) {
    return [...articles].sort((a, b) =>
        b.datePublished.localeCompare(a.datePublished) ||
        a.slug.localeCompare(b.slug),
    );
}

/**
 * Filtra artigos por categoria e termos de pesquisa.
 */
export function filterArticles(
    articles,
    { category, query = "" } = {},
) {
    const terms = normalizeText(query)
        .split(" ")
        .filter(Boolean);

    const filtered = articles.filter((article) => {
        const matchesCategory =
            !category || article.category === category;

        const searchableText = normalizeText(
            `${article.title} ${article.summary}`,
        );

        const matchesQuery = terms.every((term) =>
            searchableText.includes(term),
        );

        return matchesCategory && matchesQuery;
    });

    return sortArticles(filtered);
}

/**
 * Retorna os artigos publicados mais recentemente.
 */
export function getRecentArticles(articles, limit = 3) {
    return sortArticles(articles).slice(0, limit);
}

/**
 * Retorna artigos relacionados da mesma categoria,
 * excluindo o artigo atualmente visualizado.
 */
export function getRelatedArticles(
    articles,
    currentArticle,
    limit = 3,
) {
    const related = articles.filter(
        (article) =>
            article.slug !== currentArticle.slug &&
            article.category === currentArticle.category,
    );

    return sortArticles(related).slice(0, limit);
}

/**
 * Divide uma coleção de artigos em páginas.
 */
export function paginateArticles(
    articles,
    page = 1,
    pageSize = 6,
) {
    if (!Number.isInteger(page) || page < 1) {
        throw new RangeError("Página inválida.");
    }

    if (!Number.isInteger(pageSize) || pageSize < 1) {
        throw new RangeError("Quantidade por página inválida.");
    }

    const totalItems = articles.length;
    const totalPages = Math.ceil(totalItems / pageSize);

    const currentPage = Math.min(
        page,
        Math.max(1, totalPages),
    );

    const start = (currentPage - 1) * pageSize;

    return {
        items: articles.slice(start, start + pageSize),
        currentPage,
        pageSize,
        totalItems,
        totalPages,
        hasPreviousPage: currentPage > 1,
        hasNextPage: currentPage < totalPages,
    };
}


/**
 * Calcula o tempo estimado de leitura de um artigo,
 * desconsiderando as tags HTML.
 *
 * Utiliza 200 palavras por minuto como referência.
 * Retorna no mínimo um minuto de leitura.
 */
export function getReadingTime(body = "", wordsPerMinute = 200) {
    if (
        !Number.isFinite(wordsPerMinute) ||
        wordsPerMinute <= 0
    ) {
        throw new RangeError("Velocidade de leitura inválida.");
    }

    const text = String(body ?? "")
        .replace(/<!--[\s\S]*?-->/g, " ")
        .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ")
        .replace(/<[^>]*>/g, " ")
        .replace(/&(?:nbsp|#160|#xA0);/gi, " ")
        .replace(/&(?:#\d+|#x[\da-f]+|[a-z][a-z\d]*);/gi, " ")
        .trim();

    const words = text.match(
        /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu,
    ) ?? [];

    return Math.max(
        1,
        Math.ceil(words.length / wordsPerMinute),
    );
}
