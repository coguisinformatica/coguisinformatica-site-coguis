
# 🍄 Padrão Oficial de Artigos — Blog da Coguis Informática

> Documento técnico e editorial oficial para criação, manutenção e publicação dos artigos do Blog da Coguis Informática.

| Informação | Descrição |
|---|---|
| Versão | 2.0 |
| Ano | 2027 |
| Status | Oficial |
| Arquitetura | React, Vite, Tailwind CSS e SSG |
| Fonte de conteúdo | `src/content/articles.json` |

---

## 1. Objetivo

Estabelecer um padrão técnico e editorial para todos os artigos do Blog da Coguis Informática.

O padrão busca garantir:

- Consistência visual.
- Qualidade editorial.
- Organização técnica.
- Acessibilidade.
- Performance.
- Otimização para mecanismos de busca.
- Facilidade de manutenção.
- Escalabilidade.
- Preservação da identidade da Coguis Informática.

O Blog deve ser tratado como um ativo digital permanente da empresa.

---

## 2. Arquitetura editorial

A versão 2.0 utiliza uma arquitetura orientada a dados.

Os artigos são cadastrados em:

```text
src/content/articles.json
```

Os componentes React são responsáveis pela apresentação.

O Vite realiza a compilação da aplicação, enquanto os scripts de SEO e pré-renderização geram as páginas HTML estáticas.

### Fluxo de publicação

```text
Planejamento editorial
        ↓
Produção do conteúdo
        ↓
Criação das imagens
        ↓
Cadastro em articles.json
        ↓
Geração automática de SEO
        ↓
Build e pré-renderização
        ↓
Testes automatizados
        ↓
Revisão visual e editorial
        ↓
Commit e Pull Request
        ↓
Publicação
        ↓
Validação e indexação
```

Não é necessário criar manualmente um novo layout HTML para cada artigo.

---

## 3. Estrutura de diretórios

```text
src/
├── components/
│   └── blog/
│       ├── ArticleCard.jsx
│       ├── Breadcrumbs.jsx
│       ├── Pagination.jsx
│       └── RelatedArticles.jsx
├── content/
│   ├── articles.json
│   ├── categories.json
│   └── site.json
├── pages/
│   ├── Home.jsx
│   └── blog/
│       ├── Article.jsx
│       └── Blog.jsx
└── utils/
    ├── articles.js
    └── paths.js

blog/
├── index.html
├── artigos/
├── categorias/
├── templates/
└── README.md

images/
└── blog/
    └── artigos/

scripts/
├── images.mjs
├── seo.mjs
└── prerender.mjs

tests/
├── articles.test.mjs
└── blog-build.test.mjs
```

Os templates HTML antigos não são mais responsáveis pelo layout visual dos artigos.

---

## 4. Fonte única de conteúdo

O arquivo `src/content/articles.json` é a fonte oficial dos artigos publicados.

Cada registro deve possuir os seguintes campos:

| Campo | Tipo | Finalidade |
|---|---|---|
| `slug` | string | Identificador único e URL |
| `title` | string | Título principal |
| `summary` | string | Resumo editorial e descrição SEO |
| `category` | string | Categoria oficial |
| `image` | string | Caminho da imagem principal |
| `body` | string | Conteúdo HTML editorial |
| `datePublished` | string | Data original de publicação |
| `dateModified` | string | Data da última atualização relevante |

Todos esses campos são obrigatórios pelo padrão editorial.

A validação automatizada atualmente não cobre integralmente todos os requisitos editoriais.

### Exemplo de registro

```json
{
  "slug": "exemplo-de-artigo",
  "title": "Exemplo de título editorial",
  "summary": "Resumo objetivo apresentando o assunto e os benefícios do conteúdo para o leitor.",
  "category": "seguranca",
  "image": "images/blog/artigos/exemplo-de-artigo/hero.webp",
  "body": "<section><h2>Introdução</h2><p>Conteúdo editorial do artigo.</p></section>",
  "datePublished": "2027-01-01",
  "dateModified": "2027-01-01"
}
```

O exemplo é ilustrativo e não deve ser publicado como artigo real.

---

## 5. Convenções de slug

O slug determina a URL pública do artigo.

### Regras

- Utilizar letras minúsculas.
- Permitir números quando necessários.
- Não utilizar espaços.
- Não utilizar acentos.
- Separar palavras com hífen.
- Evitar identificadores excessivamente longos.
- Utilizar um identificador único.
- Preservar URLs de artigos já publicados.

### Exemplos válidos

```text
notebook-esquentando
ssd-ou-hd
seguranca-digital
como-criar-senhas-seguras
```

### Exemplos inválidos

```text
Notebook Esquentando
segurança-digital
seguranca_digital
-seguranca-digital
seguranca--digital
```

O script `scripts/seo.mjs` rejeita slugs inválidos e duplicados.

### URL resultante

```text
blog/artigos/seguranca-digital.html
```

Não alterar slugs publicados sem planejar a preservação dos endereços existentes.

---

## 6. Categorias oficiais

As categorias são definidas em:

```text
src/content/categories.json
```

| Identificador | Categoria |
|---|---|
| `manutencao` | Manutenção |
| `presenca-digital` | Presença digital |
| `dicas` | Dicas |
| `seguranca` | Segurança |
| `tecnologia-explicada` | Tecnologia explicada |
| `bastidores-do-coguis` | Bastidores da Coguis |
| `meu-site-de-estudos` | Meu site de estudos |

Cada artigo deve pertencer a uma categoria oficial.

Categorias vazias apresentam um estado vazio na interface e permanecem fora do sitemap, com orientação `noindex, follow`.

---

## 7. Título editorial

O campo `title` representa o título principal do artigo.

### Regras

- Representar fielmente o conteúdo.
- Responder a uma intenção de busca.
- Utilizar linguagem natural.
- Evitar títulos genéricos ou enganosos.
- Incluir o assunto principal.
- Não repetir títulos existentes.

O componente `Article.jsx` renderiza automaticamente o título como H1.

O script SEO acrescenta a identificação do Blog ao título da página.

Não inserir outro H1 dentro do campo `body`.

---

## 8. Resumo editorial

O campo `summary` é utilizado:

- Nos cards dos artigos.
- Na página de leitura.
- Na meta description.
- Nos metadados Open Graph.
- Nos metadados Twitter Card.
- Nos dados estruturados.

O resumo deve apresentar o assunto e informar o benefício da leitura.

Recomenda-se utilizar aproximadamente 140 a 160 caracteres quando isso for natural, sem comprometer a clareza.

Esse intervalo é uma orientação editorial, não uma restrição técnica ou garantia de exibição nos mecanismos de busca.

---

## 9. Datas de publicação e atualização

Utilizar o formato ISO:

```text
YYYY-MM-DD
```

### datePublished

Representa a data original de publicação.

### dateModified

Representa a data da última atualização técnica ou editorial relevante.

Não alterar datas apenas para aparentar conteúdo recente.

A interface apresenta a data de publicação formatada em português do Brasil.

Os dados estruturados incluem ambas as datas.

---

## 10. Identidade visual

Os artigos devem preservar a identidade oficial da Coguis Informática.

### Paleta institucional

- Preto.
- Roxo.
- Branco.

### Características

- Tecnologia moderna.
- Profissionalismo.
- Comunicação humanizada.
- Organização visual.
- Mascote oficial Coguis.

As imagens devem preservar as características, proporções e identidade do mascote oficial.

Evitar imagens genéricas, elementos deformados, textos ilegíveis e inconsistências visuais.

---

## 11. Organização das imagens

Para novos artigos, recomenda-se a seguinte estrutura:

```text
images/
└── blog/
    └── artigos/
        └── slug-do-artigo/
            ├── hero.webp
            ├── imagem-01.webp
            └── imagem-02.webp
```

O campo `image` deve utilizar um caminho relativo à raiz do projeto.

Exemplo:

```json
"image": "images/blog/artigos/seguranca-digital/hero.webp"
```

Os arquivos antigos podem manter seus caminhos originais para preservar compatibilidade.

### Recomendações

- Preferir WebP quando adequado.
- Preservar os arquivos originais.
- Utilizar imagens horizontais para capas.
- Manter boa qualidade visual.
- Evitar arquivos desnecessariamente grandes.
- Conferir a existência de todos os arquivos.

O script `scripts/images.mjs` realiza a geração das versões otimizadas utilizadas pela aplicação.

Não editar manualmente os arquivos derivados gerados pelo processamento.

---

## 12. Estrutura automática do artigo

O componente `Article.jsx` é responsável pela apresentação compartilhada dos artigos.

A estrutura inclui:

1. Breadcrumb.
2. Categoria.
3. Título principal.
4. Resumo.
5. Autor.
6. Data de publicação.
7. Tempo estimado de leitura.
8. Imagem principal.
9. Conteúdo editorial.
10. Artigos relacionados, quando disponíveis.

O cabeçalho e o rodapé pertencem à estrutura compartilhada da aplicação.

Não duplicar esses elementos no campo `body`.

---

## 13. Estrutura do conteúdo editorial

O campo `body` deve conter somente o conteúdo editorial.

Estrutura recomendada:

1. Introdução.
2. Contextualização do assunto.
3. Explicação técnica.
4. Principais causas ou características.
5. Soluções e orientações.
6. Dicas práticas.
7. Orientação profissional, quando aplicável.
8. Dica do Coguis.
9. Meu Site de Estudos, quando pertinente.
10. Conclusão.
11. Chamada para ação.
12. Perguntas frequentes.

A estrutura pode ser adaptada conforme a natureza do artigo.

Não inserir seções artificiais apenas para aumentar o tamanho do conteúdo.

---

## 14. HTML semântico

Utilizar elementos HTML adequados ao significado do conteúdo.

### Elementos recomendados

```html
<section>
<h2>
<h3>
<p>
<ul>
<ol>
<li>
<strong>
<em>
<figure>
<figcaption>
<aside>
<a>
<details>
<summary>
```

### Exemplo

```html
<section aria-labelledby="introducao-artigo">
    <h2 id="introducao-artigo">Introdução</h2>

    <p>
        Apresente o assunto de maneira clara e objetiva.
    </p>
</section>
```

Os exemplos devem ser convertidos em strings JSON válidas antes de serem inseridos em `articles.json`.

---

## 15. Hierarquia de títulos

O H1 é gerado automaticamente pela aplicação.

Dentro do conteúdo editorial:

- H2 identifica as seções principais.
- H3 identifica subdivisões de uma seção.
- H4 pode ser utilizado quando necessário.

Não utilizar títulos apenas para aumentar o tamanho visual do texto.

Não pular níveis sem justificativa semântica.

---

## 16. Linguagem editorial

A comunicação da Coguis deve ser:

- Clara.
- Profissional.
- Humanizada.
- Acolhedora.
- Objetiva.
- Tecnicamente responsável.
- Acessível para pessoas sem formação técnica.

Evitar:

- Alarmismo.
- Promessas exageradas.
- Afirmações sem fundamento.
- Excesso de termos técnicos sem explicação.
- Repetição artificial de palavras-chave.
- Pressão comercial.
- Instruções potencialmente perigosas.

Priorizar a utilidade do conteúdo para o leitor.

---

## 17. Introdução

A introdução deve:

- Apresentar o assunto.
- Explicar sua relevância.
- Contextualizar o problema.
- Informar o que será aprendido.

Preferencialmente utilizar parágrafos curtos.

Evitar introduções excessivamente longas ou genéricas.

---

## 18. Desenvolvimento técnico

O desenvolvimento deve apresentar informações verificáveis e coerentes com o assunto.

Quando aplicável, abordar:

- Sintomas.
- Causas.
- Consequências.
- Erros comuns.
- Soluções.
- Prevenção.
- Limites das ações realizadas pelo próprio usuário.

Diferenciar claramente hipóteses, recomendações e diagnósticos confirmados.

---

## 19. Orientação profissional

Artigos relacionados a manutenção, hardware, software e segurança devem explicar quando procurar ajuda profissional, caso o assunto justifique essa orientação.

Evitar alarmismo e diagnósticos definitivos sem avaliação técnica.

---

## 20. Dica do Coguis

A Dica do Coguis é um elemento da identidade editorial do Blog.

Deve apresentar uma orientação prática, relevante e fácil de lembrar.

```html
<aside class="coguis-tip"
       aria-labelledby="dica-coguis-titulo">

    <h2 id="dica-coguis-titulo">
        🍄 Dica do Coguis
    </h2>

    <p>
        Insira uma recomendação prática relacionada ao artigo.
    </p>

</aside>
```

Evitar repetir integralmente informações já apresentadas.

---

## 21. Meu Site de Estudos

A integração deve ser utilizada quando existir relação real com assuntos como:

- Programação.
- Desenvolvimento web.
- Banco de dados.
- Linux.
- Git e GitHub.
- JavaScript.
- Aprendizado tecnológico.

```html
<aside class="study-reference"
       aria-labelledby="estudos-titulo">

    <h2 id="estudos-titulo">
        Quer aprender mais sobre tecnologia?
    </h2>

    <p>
        Conheça também o projeto Meu Site de Estudos.
    </p>

    <a class="button button-secondary"
       href="https://luanlhp777.github.io/meu-site-estudos/"
       target="_blank"
       rel="noopener noreferrer">
        Conhecer o Meu Site de Estudos
    </a>

</aside>
```

O bloco não é obrigatório em artigos sem relação com o projeto.

---

## 22. Conclusão

A conclusão deve:

- Resumir os principais aprendizados.
- Reforçar as orientações mais importantes.
- Evitar introduzir assuntos novos.
- Preparar o leitor para a chamada para ação.

---

## 23. Chamada para ação — CTA

A chamada para ação deve possuir relação direta com o assunto do artigo.

```html
<aside class="article-cta"
       aria-labelledby="cta-artigo-titulo">

    <h2 id="cta-artigo-titulo">
        A Coguis Informática pode ajudar.
    </h2>

    <p>
        Apresente uma orientação relacionada aos serviços da empresa.
    </p>

    <a class="button button-primary"
       href="https://wa.me/5511960281070"
       target="_blank"
       rel="noopener noreferrer">
        Falar com a Coguis
    </a>

</aside>
```

### Regras

- Utilizar canais oficiais.
- Conferir o endereço do link.
- Evitar pressão comercial.
- Utilizar textos descritivos.
- Adaptar a mensagem ao contexto.

---

## 24. Perguntas frequentes — FAQ

Recomenda-se incluir entre três e cinco perguntas relevantes quando o assunto permitir.

```html
<section class="article-faq"
         aria-labelledby="faq-artigo-titulo">

    <h2 id="faq-artigo-titulo">
        Perguntas frequentes
    </h2>

    <details>
        <summary>
            Insira uma pergunta frequente.
        </summary>

        <p>
            Apresente uma resposta objetiva.
        </p>
    </details>

</section>
```

Os elementos `details` e `summary` permitem interação nativa sem depender de JavaScript.

O schema `FAQPage` não é gerado automaticamente pela implementação atual.

---

## 25. Tempo estimado de leitura

O tempo de leitura é calculado automaticamente pela função:

```text
getReadingTime()
```

Localizada em:

```text
src/utils/articles.js
```

A referência adotada é de 200 palavras por minuto.

O resultado é arredondado para cima, com mínimo de um minuto.

| Palavras | Tempo estimado |
|---|---|
| 150 | 1 minuto |
| 200 | 1 minuto |
| 201 | 2 minutos |
| 600 | 3 minutos |
| 1000 | 5 minutos |

A estimativa é calculada a partir do campo `body`, desconsiderando tags HTML, comentários e determinados elementos não editoriais.

O algoritmo utiliza expressões regulares e representa uma estimativa, não uma contagem linguística exata.

Não cadastrar manualmente um campo de tempo de leitura.

---

## 26. Artigos recentes

A função `getRecentArticles()` seleciona os artigos mais recentes.

A página inicial apresenta até três artigos.

A ordenação utiliza:

1. Data de publicação decrescente.
2. Slug como critério de desempate.

Não é necessário editar manualmente os cards da página inicial.

---

## 27. Artigos relacionados

A função `getRelatedArticles()` seleciona automaticamente até três artigos.

Critérios:

- Pertencer à mesma categoria.
- Excluir o artigo atual.
- Priorizar os artigos mais recentes.

Quando não existem conteúdos relacionados, a seção não deve apresentar artigos fictícios.

A seleção atual é baseada em categoria, não em análise semântica do conteúdo.

---

## 28. Pesquisa e categorias

A pesquisa considera:

- Título.
- Resumo.
- Categoria selecionada.

A normalização permite pesquisar sem distinção entre:

- Letras maiúsculas e minúsculas.
- Caracteres acentuados e não acentuados.
- Espaços excedentes.

Pesquisas com múltiplos termos exigem a presença de todos os termos pesquisados no texto pesquisável.

O corpo completo dos artigos não faz parte do índice de pesquisa atual.

---

## 29. Paginação

A listagem apresenta até seis artigos por página.

A paginação é controlada pela função:

```text
paginateArticles()
```

O componente `Pagination.jsx` apresenta os controles de navegação.

A alteração da pesquisa deve reiniciar a paginação.

Não é necessário criar páginas HTML adicionais para cada página de resultados.

---

## 30. Links internos

Utilizar links internos quando contribuírem para a compreensão do assunto.

Exemplos:

```html
<a href="../artigos/notebook-esquentando.html">
    Entenda as causas do superaquecimento.
</a>
```

```html
<a href="../categorias/seguranca.html">
    Conheça nossos artigos sobre segurança.
</a>
```

```html
<a href="../../index.html">
    Conheça a Coguis Informática.
</a>
```

A aplicação adapta esses caminhos conhecidos à base de publicação.

Validar os links tanto no ambiente local quanto no build destinado ao GitHub Pages.

Evitar textos genéricos como "clique aqui".

---

## 31. Links externos

Utilizar fontes confiáveis e relevantes.

Quando um link abrir uma nova aba:

```html
target="_blank" rel="noopener noreferrer"
```

Conferir os endereços antes da publicação.

Não incluir links comerciais ou promocionais sem relação com o conteúdo.

---

## 32. Imagens intermediárias

As imagens internas devem possuir texto alternativo descritivo quando forem informativas.

```html
<figure class="article-content__media">

    <img
        src="../../images/blog/artigos/exemplo/imagem-01.webp"
        alt="Descrição objetiva do conteúdo visual"
    >

    <figcaption>
        Legenda explicativa quando necessária.
    </figcaption>

</figure>
```

Imagens puramente decorativas podem utilizar `alt=""`.

Não publicar textos alternativos provisórios.

A imagem principal atualmente utiliza o título do artigo como texto alternativo na página de leitura.

---

## 33. Segurança do conteúdo editorial

O conteúdo do campo `body` é renderizado por meio de:

```jsx
dangerouslySetInnerHTML
```

Portanto, somente HTML editorial local, revisado e confiável deve ser cadastrado.

É proibido inserir:

- Scripts executáveis.
- Eventos HTML como `onclick` e `onerror`.
- URLs com protocolo `javascript:`.
- HTML recebido diretamente de usuários.
- Conteúdo externo não revisado.
- Formulários ou recursos executáveis não autorizados.
- Credenciais, tokens ou informações privadas.

A implementação atual não possui sanitização automática do conteúdo editorial.

A inclusão futura de conteúdo externo ou enviado por usuários exigirá uma estratégia específica de sanitização.

---

## 34. SEO automatizado

O script responsável pela geração de SEO é:

```text
scripts/seo.mjs
```

A geração inclui:

- Title.
- Meta description.
- Meta robots.
- URL canônica.
- Open Graph.
- Twitter Card.
- Dados estruturados JSON-LD.
- BreadcrumbList.
- BlogPosting.
- Sitemap.
- Robots.txt.

As informações institucionais são centralizadas em:

```text
src/content/site.json
```

Não editar manualmente os metadados dos arquivos HTML gerados.

As alterações devem ser realizadas nas respectivas fontes de dados ou no script responsável.

---

## 35. Geração automática das páginas

Ao cadastrar um artigo em `articles.json`, o script SEO determina o caminho:

```text
blog/artigos/<slug>.html
```

O arquivo HTML é criado ou atualizado automaticamente.

O script também impede:

- Slugs inválidos.
- Slugs duplicados.

Não é necessário copiar o template HTML antigo.

O layout compartilhado permanece nos componentes React.

---

## 36. Controle de indexação

O script SEO utiliza regras explícitas de indexação.

| Tipo de página | Indexação |
|---|---|
| Página inicial | Permitida |
| Página principal do Blog | Permitida |
| Artigo cadastrado | Permitida |
| Categoria com artigos | Permitida |
| Categoria vazia | Não permitida |
| Template editorial | Não permitida |
| Artigo sem registro no JSON | Não permitida |
| Página desconhecida | Não permitida |

As ferramentas seguem suas configurações individuais.

Somente páginas consideradas indexáveis são incluídas no sitemap.

A permissão de indexação não garante que uma página será efetivamente indexada pelo Google.

---

## 37. Dados estruturados

Os artigos utilizam o tipo `BlogPosting`.

O script SEO gera informações como:

- Headline.
- Description.
- Image.
- DatePublished.
- DateModified.
- Author.
- Publisher.
- MainEntityOfPage.
- InLanguage.

Os dados estruturados fazem parte de um grafo JSON-LD que também representa a organização e o website.

Não duplicar os dados estruturados dentro do conteúdo editorial.

---

## 38. Sitemap e robots.txt

Os arquivos são gerados automaticamente pelo script SEO.

```text
sitemap.xml
robots.txt
```

O sitemap inclui as URLs consideradas indexáveis.

A implementação atual não gera o elemento `lastmod` no sitemap.

As datas dos artigos estão disponíveis nos dados estruturados.

Não adicionar URLs manualmente ao sitemap gerado.

---

## 39. Pré-renderização estática — SSG

O script:

```text
scripts/prerender.mjs
```

é responsável pela geração do conteúdo HTML pré-renderizado durante o build.

O objetivo é disponibilizar conteúdo editorial no HTML inicial, antes da execução do JavaScript no navegador.

A pré-renderização favorece:

- Descoberta do conteúdo.
- Acessibilidade ao conteúdo inicial.
- Compartilhamento de páginas.
- SEO técnico.
- Navegação direta pelas URLs públicas.

Recursos interativos, como pesquisa e paginação, dependem da hidratação da aplicação React.

---

## 40. Acessibilidade

Antes da publicação, verificar:

- Existência de apenas um H1.
- Hierarquia adequada dos títulos.
- Textos alternativos.
- Contraste.
- Foco visível.
- Links descritivos.
- Navegação por teclado.
- Identificadores HTML únicos.
- Uso adequado de atributos ARIA.
- Funcionamento das perguntas frequentes.

Os identificadores HTML devem utilizar letras minúsculas, sem acentos, preferencialmente separados por hífen.

---

## 41. Responsividade

Validar os artigos em:

- Desktop.
- Tablet.
- Celular.

Conferir:

- Breadcrumb.
- Título.
- Resumo.
- Metadados.
- Imagem principal.
- Parágrafos.
- Listas.
- Tabelas.
- Imagens intermediárias.
- CTA.
- FAQ.
- Artigos relacionados.
- Rodapé.

Nenhum conteúdo deve provocar rolagem horizontal indevida.

---

## 42. Performance

Antes da publicação:

- Conferir o tamanho das imagens.
- Utilizar recursos otimizados.
- Evitar imagens desnecessárias.
- Preservar o carregamento prioritário da imagem principal.
- Utilizar carregamento tardio nas imagens secundárias quando adequado.
- Evitar scripts editoriais.
- Validar os caminhos dos recursos.

A geração das imagens responsivas é centralizada na infraestrutura do projeto.

---

## 43. Fluxo de criação de um artigo

### Etapa 1 — Planejamento

Definir:

- Assunto.
- Público-alvo.
- Categoria.
- Intenção de busca.
- Palavra-chave principal.
- Objetivo editorial.

### Etapa 2 — Produção

Elaborar:

- Título.
- Slug.
- Resumo.
- Conteúdo HTML.
- Dica do Coguis.
- Conclusão.
- CTA.
- FAQ, quando pertinente.

### Etapa 3 — Identidade visual

Criar a imagem principal e as imagens complementares.

### Etapa 4 — Cadastro

Adicionar o registro completo em:

```text
src/content/articles.json
```

### Etapa 5 — Validação

Executar o build e os testes automatizados.

### Etapa 6 — Publicação

Revisar as alterações, criar o commit e seguir o fluxo de Pull Request do projeto.

---

## 44. Comandos de desenvolvimento

Na raiz do projeto:

```bash
npm run dev
```

Para gerar somente os metadados e as entradas HTML:

```bash
npm run seo
```

Para gerar o build completo:

```bash
npm run build
```

Para visualizar o build:

```bash
npm run preview
```

Para executar os testes:

```bash
npm test
```

O script `pretest` executa automaticamente o build antes da suíte de testes.

---

## 45. Validação para GitHub Pages

A aplicação deve funcionar com a base:

```text
/coguisinformatica-site-coguis/
```

### Windows CMD

```bat
set "VITE_BASE_PATH=/coguisinformatica-site-coguis/"
npm run build
npm run preview
```

Após encerrar o preview, restaurar o ambiente:

```bat
set "VITE_BASE_PATH="
```

### Git Bash ou ambiente Unix

```bash
VITE_BASE_PATH=/coguisinformatica-site-coguis/ npm run build
```

A variável de ambiente não deve permanecer configurada incorretamente durante os testes do ambiente local.

---

## 46. Testes automatizados

A infraestrutura de testes utiliza o runner nativo do Node.js e Playwright.

Os testes editoriais verificam funcionalidades como:

- Normalização de textos.
- Ordenação.
- Pesquisa.
- Filtros por categoria.
- Paginação.
- Artigos recentes.
- Artigos relacionados.
- Tempo estimado de leitura.
- Geração automática de páginas.
- Metadados SEO.
- Sitemap.
- Pré-renderização.
- Interações no navegador.

Os testes não substituem a revisão técnica e editorial humana.

---

## 47. Checklist editorial

- [ ] O artigo responde a uma dúvida real.
- [ ] O título representa corretamente o assunto.
- [ ] O resumo está claro e objetivo.
- [ ] A categoria é adequada.
- [ ] A introdução apresenta o assunto.
- [ ] As informações técnicas foram revisadas.
- [ ] A linguagem está acessível.
- [ ] Os parágrafos estão organizados.
- [ ] As fontes são confiáveis.
- [ ] A Dica do Coguis agrega valor.
- [ ] A conclusão resume os aprendizados.
- [ ] A CTA possui relação com o assunto.
- [ ] As perguntas frequentes são relevantes.
- [ ] A identidade visual foi preservada.

---

## 48. Checklist técnico

- [ ] O registro JSON está válido.
- [ ] Todos os campos obrigatórios estão preenchidos.
- [ ] O slug é válido e único.
- [ ] A categoria existe.
- [ ] As datas estão corretas.
- [ ] As imagens existem.
- [ ] Não existem placeholders.
- [ ] O HTML editorial é confiável.
- [ ] Existe apenas um H1 na página.
- [ ] Os identificadores HTML são únicos.
- [ ] Os textos alternativos estão corretos.
- [ ] Os links internos funcionam.
- [ ] Os links externos funcionam.
- [ ] A CTA funciona.
- [ ] O tempo de leitura está visível.
- [ ] A página HTML foi gerada.
- [ ] Os metadados estão corretos.
- [ ] O artigo está presente no sitemap.
- [ ] A responsividade foi validada.
- [ ] O build foi concluído.
- [ ] Todos os testes passaram.
- [ ] O diff foi revisado.

---

## 49. Validação após publicação

Após a publicação:

- [ ] Abrir a URL pública do artigo.
- [ ] Confirmar o carregamento da página.
- [ ] Verificar o status HTTP.
- [ ] Conferir imagens e links.
- [ ] Conferir a URL canônica.
- [ ] Verificar a presença no sitemap público.
- [ ] Validar os dados estruturados.
- [ ] Testar em dispositivo móvel.
- [ ] Inspecionar a URL no Google Search Console.
- [ ] Solicitar indexação quando apropriado.

A solicitação de indexação não garante inclusão imediata nos resultados de pesquisa.

---

## 50. Controle editorial

Os artigos podem possuir os seguintes estados internos:

```text
Rascunho
Em revisão
Aguardando imagens
Pronto para publicação
Publicado
Atualização necessária
Arquivado
```

Esses estados representam o controle editorial interno.

A implementação atual não possui um campo de status de publicação no JSON.

Todo artigo cadastrado em `articles.json` é considerado conteúdo destinado à publicação.

Rascunhos devem permanecer fora do arquivo oficial até serem aprovados.

---

## 51. Manutenção dos artigos

Revisar conteúdos publicados quando:

- Informações técnicas mudarem.
- Ferramentas forem atualizadas.
- Links deixarem de funcionar.
- Informações comerciais mudarem.
- Surgirem novas recomendações.
- Forem identificados problemas de acessibilidade.
- O conteúdo perder relevância.

Atualizar `dateModified` quando houver alteração relevante.

Preservar o slug e a data original de publicação.

---

## 52. Limitações conhecidas

A arquitetura atual possui os seguintes pontos de evolução:

- Validação integral do esquema editorial.
- Sanitização automática de HTML, caso seja necessária.
- Campo específico para texto alternativo da imagem principal.
- Inclusão de `lastmod` no sitemap.
- Metadados sociais específicos de datas de publicação e atualização.
- Pesquisa no conteúdo completo dos artigos.
- Recomendação de artigos por relevância semântica.
- Controle automatizado de rascunhos.

Esses itens representam oportunidades de evolução e não funcionalidades já implementadas.

---

## 53. Histórico de versões

### v1.0 — 2026

- Criação do padrão editorial.
- Utilização de templates HTML.
- Configuração manual de metadados.
- Organização das imagens.
- Definição dos requisitos editoriais.
- Criação dos checklists.

### v2.0 — 2027

- Adoção da arquitetura React.
- Centralização do conteúdo em JSON.
- Geração automática de páginas.
- Automação dos metadados SEO.
- Controle explícito de indexação.
- Geração automática do sitemap.
- Pré-renderização estática.
- Pesquisa normalizada.
- Paginação.
- Artigos recentes automáticos.
- Artigos relacionados automáticos.
- Tempo estimado de leitura.
- Integração com testes automatizados.
- Atualização do fluxo editorial.

---

## 54. Considerações finais

O Blog da Coguis Informática deve contribuir para:

- Compartilhar conhecimento.
- Ajudar pessoas.
- Fortalecer a autoridade da marca.
- Gerar tráfego orgânico.
- Atrair potenciais clientes.
- Apoiar os serviços da empresa.
- Preservar o conhecimento técnico.
- Construir uma presença digital consistente.

A evolução tecnológica deve reduzir o trabalho manual sem comprometer a qualidade editorial.

Cada artigo deve fortalecer a identidade, a confiança e o posicionamento da Coguis Informática.

---

**Coguis Informática 🍄**

**Tecnologia que vai até você.**

© 2027 Coguis Informática. Todos os direitos reservados.
