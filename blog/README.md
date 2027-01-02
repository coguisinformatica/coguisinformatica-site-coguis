
# 🍄 Blog da Coguis Informática

> Tecnologia explicada de forma simples.

## Sobre

O Blog da Coguis Informática utiliza React, Vite e pré-renderização estática (SSG), com conteúdo centralizado em JSON e geração automatizada de páginas e metadados SEO.

## Funcionalidades

- Geração automática de páginas de artigos.
- Pesquisa normalizada.
- Filtros por categoria.
- Paginação com seis artigos por página.
- Artigos recentes.
- Artigos relacionados.
- Tempo estimado de leitura.
- Metadados SEO automatizados.
- Sitemap automatizado.
- Controle de indexação.
- Layout responsivo.
- Testes automatizados.

## Fonte oficial dos artigos

Todos os artigos são cadastrados em:

```text
src/content/articles.json
```

As categorias oficiais estão definidas em:

```text
src/content/categories.json
```

## Como publicar um novo artigo

### 1. Planejar o conteúdo

Definir o assunto, a categoria, o público-alvo e a intenção de busca.

### 2. Preparar as imagens

Organizar as imagens em:

```text
images/blog/artigos/slug-do-artigo/
```

Preferencialmente:

```text
hero.webp
imagem-01.webp
imagem-02.webp
```

### 3. Cadastrar o artigo

Adicionar um novo registro em `src/content/articles.json`.

Exemplo ilustrativo:

```json
{
  "slug": "exemplo-de-artigo",
  "title": "Título do artigo",
  "summary": "Resumo objetivo do conteúdo.",
  "category": "seguranca",
  "image": "images/blog/artigos/exemplo-de-artigo/hero.webp",
  "body": "<section><h2>Introdução</h2><p>Conteúdo do artigo.</p></section>",
  "datePublished": "2027-01-01",
  "dateModified": "2027-01-01"
}
```

Não publicar o registro ilustrativo acima.

### 4. Gerar a aplicação

Na raiz do projeto:

```bash
npm run build
```

O processo gera automaticamente:

- Entrada HTML do artigo.
- Metadados SEO.
- URL canônica.
- Open Graph.
- Twitter Card.
- Dados estruturados.
- Sitemap.
- Conteúdo pré-renderizado.

Não é necessário criar manualmente um arquivo HTML para cada artigo.

### 5. Validar

```bash
npm test
```

Para visualizar o build:

```bash
npm run preview
```

Conferir o conteúdo, as imagens, os links, a responsividade e os metadados.

### 6. Publicar

Seguir o fluxo de branches, commits e Pull Requests do repositório.

Após a publicação, validar a URL pública e realizar a inspeção no Google Search Console.

## Categorias oficiais

| Slug | Categoria |
|---|---|
| manutencao | Manutenção |
| presenca-digital | Presença digital |
| dicas | Dicas |
| seguranca | Segurança |
| tecnologia-explicada | Tecnologia explicada |
| bastidores-do-coguis | Bastidores da Coguis |
| meu-site-de-estudos | Meu site de estudos |

## Regras importantes

- Utilizar slugs únicos e válidos.
- Preservar URLs de artigos publicados.
- Utilizar somente categorias oficiais.
- Não inserir H1 no campo `body`.
- Utilizar somente HTML editorial confiável.
- Não inserir scripts ou eventos HTML.
- Não editar manualmente os metadados gerados.
- Não adicionar URLs manualmente ao sitemap.
- Utilizar datas reais de publicação e atualização.
- Manter rascunhos fora de `articles.json`.

## Templates HTML

Os arquivos existentes em `blog/templates/` são referências de entradas HTML.

O layout visual dos artigos é compartilhado pelos componentes React.

Não é necessário copiar esses templates para publicar novos conteúdos.

## Segurança

O conteúdo HTML editorial não possui sanitização automática.

Todo conteúdo deve ser revisado antes de ser cadastrado.

Nunca inserir credenciais, tokens, scripts executáveis ou informações privadas.

## Documentação complementar

- [README principal](../README.md)
- [Padrão oficial de artigos](../docs/BLOG-ARTICLE-STANDARD.md)
- [Arquitetura React](../docs/REACT-ARCHITECTURE.md)
- [Design System](../docs/DESIGN-SYSTEM.md)
- [SEO e Google](../docs/SEO-GOOGLE.md)
- [Analytics e Performance](../docs/ANALYTICS-PERFORMANCE.md)
- [Estratégia de testes](../docs/TESTING-STRATEGY.md)

## Versão

- Blog: 2.0
- Ano: 2027

---

**Coguis Informática 🍄**

**Tecnologia que vai até você.**
