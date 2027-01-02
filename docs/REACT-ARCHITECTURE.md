# 🍄 Arquitetura React — Coguis Informática

> Documento oficial da arquitetura da aplicação React
> da Coguis Informática.

**Versão:** 2.0
**Atualização:** 01/01/2027

---

## 1. Objetivo

Este documento descreve a arquitetura da aplicação
React da Coguis Informática.

Seu objetivo é estabelecer uma referência técnica
para manutenção, desenvolvimento de funcionalidades,
reutilização de componentes e evolução do projeto.

A arquitetura segue os princípios de:

- Separação de responsabilidades.
- Reutilização de componentes.
- Modularização.
- Manutenção simplificada.
- Acessibilidade.
- Responsividade.
- Compatibilidade com SEO.
- Testabilidade.

---

## 2. Stack tecnológica

| Tecnologia | Responsabilidade |
|---|---|
| React 19 | Interface e componentes |
| React DOM | Renderização e hidratação |
| Vite 8 | Desenvolvimento e compilação |
| Tailwind CSS 4 | Estilização |
| JavaScript | Lógica da aplicação |
| Node.js | Automação e processamento |
| Lucide React | Iconografia |
| Sharp | Otimização de imagens |
| jsPDF | Geração de documentos PDF |
| Playwright | Testes de navegador |

---

## 3. Modelo arquitetural

A aplicação utiliza React com múltiplas entradas
HTML, seguindo uma arquitetura Multi-Page
Application (MPA).

Cada página pública possui uma entrada HTML real.

O conteúdo React é pré-renderizado durante o build
e posteriormente hidratado no navegador.

A aplicação não depende de React Router ou de
redirecionamentos de uma SPA tradicional.

### Benefícios

- Preservação das URLs públicas.
- Acesso direto aos artigos.
- Metadados individuais por página.
- Conteúdo disponível antes do JavaScript.
- Compatibilidade com hospedagem estática.
- Melhor suporte à indexação.

---

## 4. Estrutura de diretórios

```text
src/
├── components/
│   ├── blog/
│   │   ├── ArticleCard.jsx
│   │   ├── Breadcrumbs.jsx
│   │   ├── Pagination.jsx
│   │   └── RelatedArticles.jsx
│   │
│   ├── ferramentas/
│   │
│   ├── layout/
│   │   ├── Brand.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Header.jsx
│   │
│   └── ui/
│       ├── Button.jsx
│       └── Eyebrow.jsx
│
├── content/
│   ├── articles.json
│   ├── categories.json
│   ├── ferramentas.json
│   ├── services.js
│   └── site.json
│
├── pages/
│   ├── Home.jsx
│   ├── blog/
│   │   ├── Article.jsx
│   │   └── Blog.jsx
│   │
│   └── ferramentas/
│       ├── Ferramentas.jsx
│       ├── GeradorLaudoTecnico.jsx
│       ├── GeradorOrcamento.jsx
│       └── GeradorOrdemServico.jsx
│
├── utils/
│   ├── articles.js
│   ├── gerarPdfLaudoTecnico.js
│   ├── gerarPdfOrcamento.js
│   ├── gerarPdfOrdemServico.js
│   ├── orcamento.js
│   ├── ordemServico.js
│   └── paths.js
│
├── analytics.js
├── images.js
├── App.jsx
├── main.jsx
└── styles.css
```

---

## 5. Camadas da aplicação

### 5.1 Componentes de interface

Diretório:

`src/components/ui/`

Contém elementos visuais reutilizáveis,
independentes de uma página específica.

Exemplos:

- Button.
- Eyebrow.

Esses componentes devem concentrar comportamentos
visuais compartilhados e evitar duplicação de código.

### 5.2 Componentes de layout

Diretório:

`src/components/layout/`

Responsável pela estrutura compartilhada
entre as páginas.

| Componente | Responsabilidade |
|---|---|
| Brand | Identidade visual da empresa |
| Header | Cabeçalho e navegação |
| Footer | Rodapé |
| Contact | Seção de contato |

### 5.3 Componentes editoriais

Diretório:

`src/components/blog/`

Responsável pelos elementos reutilizáveis
do Blog da Coguis.

| Componente | Responsabilidade |
|---|---|
| ArticleCard | Apresentação resumida dos artigos |
| Breadcrumbs | Navegação hierárquica |
| Pagination | Navegação entre páginas de resultados |
| RelatedArticles | Recomendações editoriais |

### 5.4 Componentes das ferramentas

Diretório:

`src/components/ferramentas/`

Responsável pelos elementos utilizados nos
geradores de documentos técnicos.

Inclui componentes de formulário, itens,
resumos financeiros e prévias de documentos.

### 5.5 Páginas

Diretório:

`src/pages/`

As páginas são responsáveis pela composição
dos componentes e apresentação das funcionalidades.

Devem utilizar os componentes compartilhados
sempre que possível.

### 5.6 Conteúdo

Diretório:

`src/content/`

Centraliza informações institucionais,
editoriais e configurações da aplicação.

### 5.7 Utilitários

Diretório:

`src/utils/`

Contém funções auxiliares e regras de negócio.

Sempre que possível, essas funções devem ser
independentes da interface e do navegador.

---

## 6. Componente principal

Arquivo:

`src/App.jsx`

O componente App é responsável pela composição
da estrutura principal e seleção da página.

Sua estrutura geral é:

```text
App
├── Skip Link
├── Header
├── Main
│   ├── Página selecionada
│   └── Contact (condicional)
└── Footer
```

A seção Contact não é renderizada nas páginas
da área de ferramentas.

O elemento principal utiliza o identificador:

`conteudo-principal`

Esse identificador permite a navegação direta
por meio do link de acessibilidade.

### Responsabilidades do App

- Receber ou identificar o pathname.
- Normalizar o caminho da página.
- Identificar a área de ferramentas.
- Localizar artigos pelo slug.
- Identificar categorias do Blog.
- Selecionar a página correspondente.
- Compor o layout compartilhado.

Novas regras de negócio não devem ser
concentradas diretamente no App.

---

## 7. Navegação

A navegação utiliza links HTML reais.

A seleção da página é realizada pelo componente
App a partir do pathname recebido.

### Entradas públicas

| Caminho relativo | Página |
|---|---|
| `/` | Home |
| `index.html` | Home |
| `blog/index.html` | Blog |
| `blog/categorias/<categoria>.html` | Categoria |
| `blog/artigos/<slug>.html` | Artigo |
| `ferramentas/index.html` | Ferramentas |
| `ferramentas/gerador-ordem-servico.html` | Ordem de Serviço |
| `ferramentas/gerador-laudo-tecnico.html` | Laudo Técnico |
| `ferramentas/gerador-orcamento.html` | Orçamento |

### Seleção de artigos

O App identifica o slug presente no pathname
e procura o artigo correspondente em:

`src/content/articles.json`

Quando encontra um artigo, renderiza o componente
Article com o registro correspondente.

### Seleção de categorias

As páginas de categorias utilizam o componente
Blog, recebendo o identificador da categoria.

Isso permite reutilizar a mesma estrutura editorial
sem criar um componente para cada categoria.

### Limitação atual

O App não possui um componente dedicado
para páginas 404.

A seleção possui caminhos de fallback para
Blog e Home.

O tratamento de URLs inexistentes também
depende do servidor de hospedagem.

---

## 8. Resolução de URLs

Arquivo:

`src/utils/paths.js`

Implementação:

```javascript
export const base = import.meta.env.BASE_URL;

export const asset = (path) => `${base}${path}`;
```

O utilitário asset centraliza a construção
de caminhos internos.

Exemplo:

```jsx
<a href={asset("blog/index.html")}>
    Blog
</a>
```

### Ambiente local

Base padrão:

```text
/
```

### GitHub Pages

Base de publicação:

```text
/coguisinformatica-site-coguis/
```

### Regras de manutenção

- Utilizar asset para caminhos internos relativos.
- Evitar repetir o nome do repositório no JSX.
- Não adicionar uma barra inicial ao argumento de asset.
- Não utilizar asset para URLs externas completas.
- Validar os caminhos no build de produção.

---

## 9. Inicialização e hidratação

Arquivo:

`src/main.jsx`

O ponto de entrada é responsável por:

- Importar a aplicação.
- Carregar os estilos globais.
- Localizar o elemento root.
- Inicializar ou hidratar o React.
- Instalar o rastreamento de contatos.

A aplicação utiliza React.StrictMode.

### Fluxo de inicialização

```text
Localizar elemento root
         ↓
Verificar conteúdo existente
         ↓
    Possui conteúdo?
       /       \
     Sim       Não
      ↓         ↓
 hydrateRoot  createRoot
      \         /
       Aplicação React
```

Quando o elemento root possui conteúdo,
a aplicação utiliza hydrateRoot.

Quando o elemento está vazio, utiliza createRoot.

Essa estratégia permite trabalhar com HTML
pré-renderizado e renderização no navegador.

### Rastreamento

O rastreamento de contatos é instalado por:

`installContactTracking()`

Durante atualizações por HMR, a função de
limpeza é registrada em import.meta.hot.dispose.

---

## 10. Configuração do Vite

Arquivo:

`vite.config.js`

O Vite utiliza:

- Plugin React.
- Plugin Tailwind CSS.
- Plugin personalizado para arquivos estáticos.

### Base de publicação

A configuração utiliza:

```javascript
base: process.env.VITE_BASE_PATH || "/"
```

### Entradas HTML

A configuração identifica recursivamente
os arquivos HTML presentes em:

```text
blog/
ferramentas/
```

Também inclui:

```text
index.html
```

Esses arquivos são utilizados como entradas
do build.

### Arquivos estáticos

O plugin existing-static-assets copia:

```text
images/
robots.txt
sitemap.xml
```

para o diretório dist durante o fechamento
do bundle.

---

## 11. Pipeline de build

O build é executado por:

```bash
npm run build
```

Ordem de execução:

```text
scripts/images.mjs
         ↓
scripts/seo.mjs
         ↓
vite build
         ↓
scripts/prerender.mjs
         ↓
dist/
```

### Processamento de imagens

Responsável pela geração das imagens
otimizadas utilizadas pela aplicação.

### Automação de SEO

Responsável pela preparação das entradas HTML,
metadados e sitemap.

Também gera entradas HTML ausentes para
novos artigos cadastrados.

### Compilação

O Vite processa as entradas HTML,
componentes React, JavaScript e estilos.

### Pré-renderização

O conteúdo React é inserido nos arquivos
HTML compilados.

---

## 12. Pré-renderização estática

Arquivo:

`scripts/prerender.mjs`

O script utiliza:

- React.
- renderToString.
- Vite em middleware mode.
- API de arquivos do Node.js.

### Fluxo de execução

1. Inicializar um servidor Vite interno.
2. Carregar o componente App com ssrLoadModule.
3. Identificar os arquivos HTML em dist.
4. Construir o pathname correspondente.
5. Renderizar o App com renderToString.
6. Localizar o elemento root no HTML.
7. Inserir o conteúdo renderizado.
8. Salvar o arquivo HTML.
9. Encerrar o servidor Vite.

### Resultado

O conteúdo principal das páginas é disponibilizado
no HTML antes da execução do JavaScript.

Exemplo simplificado:

```html
<div id="root">
    <header>...</header>

    <main>
        <article>
            <h1>Título do artigo</h1>
            <p>Conteúdo editorial.</p>
        </article>
    </main>

    <footer>...</footer>
</div>
```

### Compatibilidade

Os componentes devem ser compatíveis com
renderização fora do navegador.

Evite acessar diretamente durante a renderização:

- window.
- document.
- localStorage.
- sessionStorage.
- navigator.

Quando necessário, utilize verificações de ambiente
ou efeitos executados no navegador.

O conteúdo inicial também deve ser consistente
entre a pré-renderização e a hidratação.

---

## 13. Arquitetura editorial

O Blog utiliza conteúdo centralizado em:

```text
src/content/articles.json
src/content/categories.json
```

### Fluxo editorial

```text
Conteúdo JSON
      ↓
Utilitários editoriais
      ↓
Páginas e componentes React
      ↓
HTML pré-renderizado
      ↓
Navegador
```

### Utilitários editoriais

Arquivo:

`src/utils/articles.js`

| Função | Responsabilidade |
|---|---|
| normalizeText | Normalização textual |
| sortArticles | Ordenação cronológica |
| filterArticles | Pesquisa e filtragem |
| getRecentArticles | Artigos recentes |
| getRelatedArticles | Artigos relacionados |
| paginateArticles | Paginação |
| getReadingTime | Tempo estimado de leitura |

### Regras editoriais

- Ordenação por data de publicação decrescente.
- Desempate de ordenação pelo slug.
- Pesquisa sem distinção de acentos.
- Pesquisa sem distinção de maiúsculas.
- Correspondência de todos os termos pesquisados.
- Pesquisa baseada em título e resumo.
- Filtragem por categoria.
- Paginação padrão de seis artigos.
- Exibição dos três artigos mais recentes na Home.
- Até três artigos relacionados.
- Exclusão do artigo atual das recomendações.

### Tempo estimado de leitura

O cálculo utiliza:

- 200 palavras por minuto.
- Arredondamento para cima.
- Duração mínima de um minuto.

O tempo de leitura é uma estimativa editorial.

A implementação remove marcações HTML por
expressões regulares, não sendo um parser HTML
completo.

---

## 14. Componentes reutilizáveis

### Button

Arquivo:

`src/components/ui/Button.jsx`

O componente representa um link HTML
estilizado como botão.

| Propriedade | Finalidade |
|---|---|
| children | Conteúdo do botão |
| href | Destino do link |
| secondary | Variante visual secundária |
| icon | Ícone personalizado |
| iconPosition | Posição do ícone |
| className | Classes complementares |

Exemplo:

```jsx
<Button
    href={asset("blog/index.html")}
    secondary
    icon={ArrowLeft}
    iconPosition="left"
>
    Voltar para o Blog
</Button>
```

Os ícones decorativos são ocultados
dos leitores de tela.

O comportamento padrão utiliza ArrowUpRight
à direita do conteúdo.

Para ações que não representam navegação,
deve-se utilizar um elemento button adequado.

---

## 15. Arquitetura de estilos

A aplicação React carrega os estilos globais
através de:

`src/styles.css`

A estratégia atual combina:

- Tailwind CSS.
- Classes utilitárias.
- CSS personalizado.
- Classes reutilizáveis.
- Media queries.
- Estilos específicos das ferramentas.

Alguns componentes das ferramentas possuem
arquivos CSS próprios para suas prévias.

### Implementação legada

Os diretórios:

```text
css/
js/
```

contêm a implementação anterior à migração.

A documentação da arquitetura CSS original
deve ser preservada como referência histórica.

As novas funcionalidades React não devem
seguir automaticamente a antiga estrutura
de arquivos CSS.

### Diretrizes atuais

- Reutilizar classes existentes.
- Evitar duplicação de estilos.
- Preservar a identidade visual.
- Verificar a responsividade.
- Preservar os estados de foco.
- Respeitar preferências de movimento reduzido.
- Evitar dependências desnecessárias.

---

## 16. Acessibilidade

A aplicação deve preservar:

- HTML semântico.
- Navegação por teclado.
- Foco visível.
- Links com destinos reais.
- Textos alternativos adequados.
- Identificação da categoria selecionada.
- Contadores de resultados acessíveis.
- Navegação de retorno ao Blog.
- Link para pular ao conteúdo principal.

Os atributos ARIA devem complementar
a semântica HTML, não substituí-la.

---

## 17. Segurança

### Conteúdo editorial

O componente Article utiliza:

`dangerouslySetInnerHTML`

O conteúdo renderizado deve ser proveniente
de fontes editoriais locais e confiáveis.

HTML recebido de usuários ou APIs externas
não deve ser inserido diretamente sem
sanitização apropriada.

### Dependências

Utilizar:

```bash
npm audit
```

para identificar vulnerabilidades conhecidas.

As atualizações devem ser avaliadas e
validadas por meio dos testes automatizados.

### Informações sensíveis

Variáveis utilizadas pelo frontend não devem
conter senhas, tokens privados ou credenciais.

O código compilado é disponibilizado
publicamente ao navegador.

---

## 18. Estratégia de testes

A arquitetura utiliza testes unitários
e testes de integração.

Os utilitários editoriais são testados
independentemente dos componentes React.

Os testes de integração utilizam Chromium
e Playwright.

A integração editorial é validada em uma
cópia temporária do projeto, utilizando
artigos fictícios.

Ao final da Fase 04 do Blog v2.0,
foram registrados 87 testes aprovados.

### Validação

```bash
npm test
```

O script pretest executa automaticamente
o build antes da suíte de testes.

---

## 19. Diretrizes de desenvolvimento

Ao implementar uma nova funcionalidade:

1. Identificar sua responsabilidade.
2. Verificar os componentes existentes.
3. Definir a camada correspondente.
4. Separar regras de negócio da interface.
5. Implementar a funcionalidade.
6. Criar ou atualizar os testes.
7. Validar o build.
8. Conferir a responsividade.
9. Verificar a compatibilidade com SSG.
10. Atualizar a documentação.
11. Versionar as alterações.

### Convenções

- Componentes React em PascalCase.
- Funções JavaScript em camelCase.
- Classes CSS com nomes descritivos.
- Componentes organizados por responsabilidade.
- Imports agrupados por finalidade.
- Regras de negócio em utilitários quando aplicável.
- Commits pequenos e relacionados ao mesmo objetivo.

---

## 20. Limitações e evolução

A arquitetura atual foi desenvolvida para
uma aplicação com hospedagem estática.

Não possui backend obrigatório para
o funcionamento editorial.

Possíveis evoluções futuras:

- Tratamento dedicado de páginas 404.
- Modularização adicional dos estilos React.
- Ampliação da cobertura de navegadores.
- Separação adicional de componentes complexos.
- Melhorias de desempenho.
- Novos recursos editoriais.

Esses itens representam possibilidades de evolução,
não funcionalidades atualmente implementadas.

Novas dependências devem ser introduzidas
somente quando houver necessidade técnica.

---

## 21. Histórico

### Blog v2.0

- Padronização das quebras de linha.
- Atualização de dependências.
- Automação da geração de artigos.
- Validação de SEO.
- Modularização da aplicação React.
- Centralização da lógica editorial.
- Pesquisa normalizada.
- Paginação.
- Artigos recentes.
- Artigos relacionados.
- Tempo estimado de leitura.
- Navegação responsiva.
- Ampliação da suíte de testes.

### Commits de referência

| Commit | Descrição |
|---|---|
| d248c59 | Padronização do repositório |
| df672e8 | Segurança das dependências |
| ff7f7c7 | Automação editorial e SEO |
| 6e56dba | Modularização React |
| 597d64c | Funcionalidades editoriais |

---

## 22. Filosofia da arquitetura

A arquitetura da Coguis deve permitir que
o projeto evolua sem comprometer sua organização.

Cada componente, página ou utilitário deve
possuir uma responsabilidade identificável.

A complexidade deve ser introduzida apenas
quando necessária.

> Reutilizar antes de duplicar.
> Organizar antes de expandir.
> Testar antes de publicar.
> Documentar antes de esquecer.

---

**Coguis Informática 🍄**

Tecnologia que vai até você.

© Coguis Informática. Todos os direitos reservados.