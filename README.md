# Coguis Informática 🍄

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22.12+-339933?logo=node.js&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-Testes-2EAD33)
![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?logo=github)

> Tecnologia que vai até você.

Site institucional, blog e plataforma de ferramentas gratuitas da
Coguis Informática.

O projeto utiliza React, Tailwind CSS e Vite, com arquitetura
modular, geração estática de páginas, otimização de imagens,
automação de SEO e testes automatizados.

## Sobre a Coguis Informática

A Coguis Informática oferece soluções de tecnologia para
clientes residenciais e empresariais.

Principais áreas de atuação:

- Manutenção de computadores e notebooks.
- Suporte técnico.
- Limpeza preventiva.
- Upgrade de hardware.
- Desenvolvimento de sites.
- SEO e presença digital.
- Ferramentas digitais para profissionais de informática.

## Site oficial

https://coguisinformatica.github.io/coguisinformatica-site-coguis/

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React 19 | Interface e componentes reutilizáveis |
| Vite 8 | Desenvolvimento e build de produção |
| Tailwind CSS 4 | Estilização e responsividade |
| JavaScript | Lógica da aplicação |
| Node.js | Automação, build e testes |
| Lucide React | Iconografia |
| Sharp | Otimização de imagens |
| jsPDF | Geração de documentos PDF |
| jsPDF AutoTable | Geração de tabelas em PDF |
| Playwright | Testes automatizados no navegador |
| GitHub Actions | Automação de publicação |
| GitHub Pages | Hospedagem estática |

## Funcionalidades

### Site institucional

- Apresentação da empresa.
- Catálogo de serviços.
- Identidade visual própria.
- Interface responsiva.
- Canais de atendimento.
- Integração com Google Analytics.
- Otimização para mecanismos de busca.

### Blog da Coguis

O Blog da Coguis possui uma infraestrutura editorial
integrada ao pipeline de build.

Funcionalidades:

- Conteúdo centralizado em JSON.
- Geração automática das entradas HTML dos artigos.
- Ordenação cronológica.
- Pesquisa sem distinção de acentos ou maiúsculas.
- Pesquisa por múltiplos termos.
- Filtragem por categorias.
- Paginação automática.
- Contador de resultados.
- Artigos recentes na Home.
- Artigos relacionados.
- Tempo estimado de leitura.
- Navegação de retorno ao Blog.
- Recursos de acessibilidade.
- Pré-renderização estática.
- Metadados individuais.
- Sitemap automatizado.

A pesquisa e a navegação editorial funcionam no navegador,
sem necessidade de API, banco de dados ou credenciais.

### Ferramentas gratuitas

A plataforma disponibiliza ferramentas voltadas aos
profissionais de assistência técnica:

| Ferramenta | Finalidade |
|---|---|
| Gerador de Ordem de Serviço | Registro de atendimentos técnicos |
| Gerador de Orçamentos | Elaboração de propostas comerciais |
| Gerador de Laudos Técnicos | Documentação de diagnósticos técnicos |

As ferramentas utilizam componentes React e utilitários
JavaScript para processamento e geração de documentos PDF.

## Arquitetura do projeto

```text
coguisinformatica-site-coguis/
│
├── .github/
│   └── workflows/
│
├── blog/
│   ├── artigos/
│   └── categorias/
│
├── ferramentas/
├── docs/
├── images/
├── public/
├── scripts/
│   ├── images.mjs
│   ├── seo.mjs
│   └── prerender.mjs
│
├── src/
│   ├── components/
│   │   ├── blog/
│   │   ├── ferramentas/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── content/
│   ├── pages/
│   │   ├── blog/
│   │   └── ferramentas/
│   │
│   ├── utils/
│   ├── analytics.js
│   ├── images.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── tests/
├── css/
├── js/
├── index.html
├── robots.txt
├── sitemap.xml
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Responsabilidades

| Diretório ou arquivo | Responsabilidade |
|---|---|
| `src/components/` | Componentes reutilizáveis |
| `src/components/blog/` | Componentes editoriais |
| `src/components/layout/` | Estrutura compartilhada |
| `src/components/ui/` | Elementos de interface |
| `src/components/ferramentas/` | Componentes das ferramentas |
| `src/pages/` | Páginas da aplicação |
| `src/content/` | Conteúdo e configurações |
| `src/utils/` | Funções utilitárias e regras de negócio |
| `src/App.jsx` | Composição e seleção das páginas |
| `src/main.jsx` | Inicialização e hidratação do React |
| `src/styles.css` | Estilos globais e identidade visual |
| `scripts/` | Automação de imagens, SEO e build estático |
| `tests/` | Testes unitários e de integração |
| `docs/` | Documentação técnica |
| `css/` e `js/` | Implementação legada mantida como referência |

## Requisitos

- Node.js 22.12 ou superior.
- Node.js 24 recomendado.
- npm.
- Git.
- Chromium para os testes de navegador.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/coguisinformatica/coguisinformatica-site-coguis.git
```

Acesse o diretório:

```bash
cd coguisinformatica-site-coguis
```

Instale as dependências:

```bash
npm ci
```

Instale o navegador utilizado nos testes:

```bash
npx playwright install chromium
```

## Desenvolvimento

Execute:

```bash
npm run dev
```

Acesse o endereço informado pelo Vite no terminal.

O ambiente de desenvolvimento prepara automaticamente
as imagens otimizadas e os arquivos de SEO por meio
do script `predev`.

Não utilize `python -m http.server` como servidor de
desenvolvimento da aplicação React.

## Comandos disponíveis

| Comando | Descrição |
|---|---|
| `npm ci` | Instala dependências utilizando o lockfile |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Visualiza o build localmente |
| `npm test` | Executa o build e a suíte de testes |
| `npm run seo` | Executa a automação de SEO |
| `npm run format` | Formata os arquivos com Prettier |
| `npm audit` | Verifica vulnerabilidades nas dependências |

## Pipeline de build

O comando:

```bash
npm run build
```

Executa as seguintes etapas:

```text
Otimização de imagens
         ↓
Automação de SEO
         ↓
Compilação com Vite
         ↓
Pré-renderização React
         ↓
Diretório dist/
```

### Otimização de imagens

O script `scripts/images.mjs` utiliza Sharp para gerar
imagens WebP otimizadas e responsivas.

Os arquivos originais são preservados.

### Automação de SEO

O script `scripts/seo.mjs` prepara as entradas HTML,
metadados e sitemap do projeto.

Também automatiza a criação das entradas HTML dos
novos artigos cadastrados no conteúdo editorial.

### Pré-renderização estática

O script `scripts/prerender.mjs` gera HTML com conteúdo
React antes da execução do JavaScript no navegador.

Essa estratégia permite disponibilizar o conteúdo
principal diretamente no HTML e favorece a indexação
pelos mecanismos de busca.

## Publicação de artigos

O conteúdo editorial está centralizado em:

```text
src/content/articles.json
```

As categorias estão centralizadas em:

```text
src/content/categories.json
```

Fluxo básico para publicação:

1. Definir o título e a categoria do artigo.
2. Criar um slug único.
3. Preparar o resumo.
4. Definir a data de publicação.
5. Preparar a imagem de capa.
6. Elaborar o conteúdo HTML.
7. Adicionar o registro em `articles.json`.
8. Executar o build.
9. Executar os testes.
10. Conferir o artigo no navegador.
11. Versionar e publicar as alterações.

```bash
npm run build
npm test
npm run preview
```

Não é necessário criar manualmente uma entrada HTML
para cada novo artigo.

O pipeline de SEO gera as entradas ausentes a partir
dos registros editoriais.

### Tempo estimado de leitura

O tempo de leitura é calculado automaticamente
pelo utilitário:

```text
src/utils/articles.js
```

O cálculo utiliza como referência 200 palavras por minuto,
com arredondamento para cima e duração mínima de um minuto.

### Segurança do conteúdo editorial

O campo `body` contém HTML editorial local e confiável.

A aplicação utiliza `dangerouslySetInnerHTML` para
renderizar esse conteúdo.

Não insira HTML recebido de usuários, formulários
ou APIs externas sem sanitização apropriada.

## Testes automatizados

O projeto utiliza o runner nativo de testes do Node.js
e Playwright para validações no navegador.

Ao final da evolução editorial do Blog v2.0,
a suíte registrou 87 testes aprovados.

As validações abrangem:

- Utilitários JavaScript.
- Regras de negócio.
- Geração de artigos.
- Metadados e sitemap.
- Pré-renderização estática.
- Pesquisa editorial.
- Ordenação de artigos.
- Paginação.
- Filtragem por categorias.
- Artigos relacionados.
- Tempo estimado de leitura.
- Navegação.
- Acessibilidade.
- Responsividade mobile.
- Funcionalidades do site e das ferramentas.

### Executar a suíte completa

```bash
npm test
```

O script `pretest` executa automaticamente o build
antes da suíte de testes.

### Executar testes editoriais unitários

```bash
node --test tests/articles.test.mjs
```

### Executar testes de integração do Blog

```bash
node --test tests/blog-build.test.mjs
```

Os testes de integração editorial utilizam artigos
fictícios em uma cópia temporária do projeto.

Isso permite validar as funcionalidades sem modificar
os artigos reais ou depender da quantidade de
conteúdos publicados.

Caso seja necessário utilizar um executável específico
do Chromium, configure a variável `CHROMIUM_PATH`.

## SEO e Google

O projeto utiliza uma estratégia de SEO baseada em:

- HTML pré-renderizado.
- Metadados individuais.
- URLs canônicas.
- Sitemap XML.
- Robots.txt.
- Controle de indexação.
- Otimização de imagens.
- Preservação das URLs públicas.

Categorias vazias permanecem fora da indexação.

A geração dos arquivos de SEO não garante a indexação
imediata pelo Google.

O acompanhamento deve ser realizado por meio do
Google Search Console.

Consulte:

[Documentação de SEO e Google](docs/SEO-GOOGLE.md)

## Google Analytics

O identificador do Google Analytics 4 está
centralizado em:

```text
src/content/site.json
```

A aplicação registra eventos de contato por meio
do evento personalizado `contact_click`.

A confirmação do recebimento dos eventos deve ser
realizada na propriedade correspondente do GA4.

Consulte:

[Analytics e desempenho](docs/ANALYTICS-PERFORMANCE.md)

## GitHub Pages

O projeto utiliza GitHub Pages para hospedagem
estática e GitHub Actions para automação da publicação.

O workflow de publicação está localizado em:

```text
.github/workflows/deploy.yml
```

O diretório de publicação é:

```text
dist/
```

### Simular o build de produção

No Git Bash:

```bash
VITE_BASE_PATH=/coguisinformatica-site-coguis/ npm run build
```

No Windows CMD:

```cmd
set "VITE_BASE_PATH=/coguisinformatica-site-coguis/"
npm run build
npm run preview
```

Para retornar à configuração padrão no CMD:

```cmd
set "VITE_BASE_PATH="
```

A navegação utiliza entradas HTML reais, sem depender
de redirecionamentos de SPA para acessar diretamente
os artigos.

## Arquivos gerados

Os seguintes diretórios contêm arquivos regeneráveis:

```text
dist/
public/optimized/
.generated/
```

Esses arquivos são produzidos pelo processo de
desenvolvimento ou build.

Os arquivos originais devem ser preservados.

## Documentação técnica

| Documento | Descrição |
|---|---|
| [Design System](docs/DESIGN-SYSTEM.md) | Identidade visual |
| [Arquitetura CSS do Site](docs/SITE-CSS-ARCHITECTURE.md) | Organização dos estilos |
| [Arquitetura CSS do Blog](docs/BLOG-CSS-ARCHITECTURE.md) | Estilos editoriais |
| [Padrão de Artigos](docs/BLOG-ARTICLE-STANDARD.md) | Padronização editorial |
| [SEO e Google](docs/SEO-GOOGLE.md) | Otimização e indexação |
| [Analytics e Performance](docs/ANALYTICS-PERFORMANCE.md) | Métricas e desempenho |
| [Arquitetura React](docs/REACT-ARCHITECTURE.md) | Arquitetura atual da aplicação React |
| [Estratégia de testes](docs/TESTING-STRATEGY.md) | Infraestrutura de testes, integração e validação da aplicação |

## Versionamento

O projeto utiliza Git para controle de versão.

As alterações devem ser implementadas em branches
específicas, revisadas e validadas antes da integração
com a branch principal.

Padrões de commits:

```text
feat: nova funcionalidade
fix: correção de problema
refactor: melhoria estrutural
docs: atualização de documentação
test: implementação ou melhoria de testes
chore: manutenção do projeto
```

## Contato

- WhatsApp: https://wa.me/5511960281070
- Instagram: https://www.instagram.com/coguisinformatica/
- GitHub: https://github.com/coguisinformatica

---

**Coguis Informática 🍄**

Tecnologia que vai até você.

© Coguis Informática. Todos os direitos reservados.