
# 🍄 Estratégia de Testes — Coguis Informática

> Documentação oficial da infraestrutura de testes automatizados da Coguis Informática.

| Informação | Descrição |
|---|---|
| Versão | 2.0 |
| Atualização | 01/01/2027 |
| Runner | Node.js Test Runner |
| Automação de navegador | Playwright |
| Navegador | Chromium |
| Última validação | 87 testes aprovados |
| Branch de referência | feat/blog-v2 |

---

## 1. Objetivo

Estabelecer uma estratégia de testes que garanta a confiabilidade, estabilidade e evolução sustentável da aplicação.

A infraestrutura de testes busca:

- Identificar regressões.
- Validar regras de negócio.
- Preservar funcionalidades existentes.
- Validar a geração de páginas.
- Verificar a integridade dos metadados SEO.
- Validar a responsividade.
- Verificar a acessibilidade funcional.
- Validar a geração de documentos PDF.
- Reduzir riscos durante novas implementações.
- Aumentar a confiança nas publicações.

Os testes automatizados complementam a revisão manual e não eliminam sua necessidade.

---

## 2. Stack de testes

| Tecnologia | Responsabilidade |
|---|---|
| Node.js | Ambiente de execução |
| node:test | Runner de testes |
| node:assert/strict | Asserções |
| Playwright | Automação do navegador |
| Chromium | Navegador utilizado nos testes |
| Vite Preview | Servidor do build de produção |
| Node.js HTTP | Servidor de integração editorial |
| Node.js File System | Manipulação de arquivos temporários |
| Node.js Child Process | Execução de processos externos |

O projeto utiliza o runner nativo do Node.js.

O Playwright é utilizado como biblioteca de automação do navegador, sem substituir o runner principal.

---

## 3. Estrutura dos arquivos

```text
tests/
├── articles.test.mjs
├── blog-build.test.mjs
├── orcamento-validacao.test.mjs
├── orcamento.test.mjs
├── ordemServico.test.mjs
├── seo.test.mjs
└── site.test.mjs
```

Cada arquivo concentra testes relacionados a uma responsabilidade específica da aplicação.

---

## 4. Inventário de testes

Referência registrada ao final da Fase 04 do Blog v2.0:

| Arquivo | Testes | Linhas |
|---|---:|---:|
| articles.test.mjs | 34 | 348 |
| blog-build.test.mjs | 1 | 1029 |
| orcamento-validacao.test.mjs | 10 | 261 |
| orcamento.test.mjs | 10 | 225 |
| ordemServico.test.mjs | 9 | 106 |
| seo.test.mjs | 7 | 435 |
| site.test.mjs | 16 | 1744 |
| **Total** | **87** | **4148** |

O teste de integração editorial possui 34 cenários internos de validação.

Esses cenários não são contabilizados individualmente pelo runner.

Os números representam uma referência histórica da infraestrutura de testes e podem mudar conforme a evolução do projeto.

---

## 5. Classificação dos testes

A infraestrutura está organizada em três níveis principais.

### 5.1 Testes unitários

Validam funções e regras de negócio independentemente da interface.

Arquivos:

- articles.test.mjs
- orcamento.test.mjs
- orcamento-validacao.test.mjs
- ordemServico.test.mjs

Total de referência: 63 testes.

### 5.2 Testes de integração

Validam a comunicação entre diferentes partes da aplicação.

Arquivos:

- seo.test.mjs
- blog-build.test.mjs

Total de referência: 8 testes.

### 5.3 Testes funcionais de navegador

Validam a aplicação compilada por meio de interações no Chromium.

Arquivo:

- site.test.mjs

Total de referência: 16 testes.

O arquivo blog-build.test.mjs também possui validações funcionais de navegador.

---

## 6. Visão geral da estratégia

```text
Testes automatizados
│
├── Testes unitários
│   ├── Regras editoriais
│   ├── Cálculos financeiros
│   ├── Validação de orçamentos
│   └── Ordens de serviço
│
├── Testes de integração
│   ├── Automação SEO
│   ├── Geração de artigos
│   ├── Sitemap
│   ├── Build
│   └── Pré-renderização
│
└── Testes de navegador
    ├── Navegação
    ├── Responsividade
    ├── Pesquisa
    ├── Acessibilidade funcional
    ├── Analytics
    ├── Imagens
    └── Ferramentas PDF
```

Cada nível possui responsabilidades complementares.

---

## 7. Testes unitários editoriais

Arquivo:

`tests/articles.test.mjs`

Código testado:

`src/utils/articles.js`

Total de referência: 34 testes.

### 7.1 Normalização textual

Função:

`normalizeText()`

Validações:

- Normalização de acentos.
- Normalização de letras maiúsculas.
- Remoção de espaços excedentes.
- Tratamento de textos vazios.

### 7.2 Ordenação

Função:

`sortArticles()`

Validações:

- Ordenação cronológica decrescente.
- Preservação do array original.
- Desempate pelo slug.

### 7.3 Pesquisa e filtragem

Função:

`filterArticles()`

Validações:

- Pesquisa sem distinção de acentos.
- Pesquisa sem distinção de maiúsculas.
- Pesquisa com múltiplos termos.
- Pesquisa em títulos e resumos.
- Filtragem por categoria.
- Combinação entre pesquisa e categoria.
- Ausência de resultados.
- Pesquisa vazia.

### 7.4 Artigos recentes

Função:

`getRecentArticles()`

Validações:

- Seleção dos artigos mais recentes.
- Limite padrão de três artigos.

### 7.5 Artigos relacionados

Função:

`getRelatedArticles()`

Validações:

- Seleção pela mesma categoria.
- Exclusão do artigo atual.
- Ausência de recomendações.

### 7.6 Paginação

Função:

`paginateArticles()`

Validações:

- Primeira página.
- Última página.
- Ajuste de páginas superiores ao limite.
- Coleções vazias.
- Rejeição de números de página inválidos.
- Rejeição de tamanhos de página inválidos.

### 7.7 Tempo estimado de leitura

Função:

`getReadingTime()`

Validações:

- Cálculo do tempo estimado.
- Arredondamento para cima.
- Duração mínima de um minuto.
- Conteúdo vazio.
- Remoção de tags HTML.
- Desconsideração de atributos HTML.
- Desconsideração de scripts, estilos e comentários.
- Tratamento de entidades HTML de espaçamento.
- Velocidade de leitura personalizada.
- Rejeição de velocidades inválidas.

A estimativa utiliza 200 palavras por minuto por padrão.

---

## 8. Testes financeiros de orçamento

Arquivo:

`tests/orcamento.test.mjs`

Código relacionado:

`src/utils/orcamento.js`

Total de referência: 10 testes.

### Validações

- Conversão de valores monetários em centavos.
- Conversão de quantidades fracionadas.
- Cálculo de subtotais.
- Arredondamento de frações de centavo.
- Rejeição de quantidades inválidas.
- Rejeição de valores monetários inválidos.
- Cálculo de serviços, produtos e despesas.
- Aplicação de descontos.
- Rejeição de descontos superiores ao subtotal.
- Tratamento de orçamentos vazios.
- Formatação monetária brasileira.

### Objetivo

Preservar a precisão dos cálculos financeiros e evitar inconsistências nos documentos comerciais.

---

## 9. Testes de validação de orçamento

Arquivo:

`tests/orcamento-validacao.test.mjs`

Total de referência: 10 testes.

### Validações

- Orçamentos com produtos e serviços.
- Orçamentos somente com produtos.
- Orçamentos somente com serviços.
- Campos obrigatórios preenchidos com espaços.
- Orçamentos sem itens.
- Datas de emissão inválidas.
- Validade da proposta.
- Informações obrigatórias dos itens.
- Quantidades e valores inválidos.
- Descontos superiores ao subtotal.
- Formatação brasileira de datas e quantidades.

As regras de validação devem permanecer consistentes com os formulários e documentos PDF gerados.

---

## 10. Testes de ordem de serviço

Arquivo:

`tests/ordemServico.test.mjs`

Código relacionado:

`src/utils/ordemServico.js`

Total de referência: 9 testes.

### Validações

- Subtotal de um serviço.
- Subtotal de várias unidades.
- Valores decimais.
- Quantidades inválidas.
- Quantidades fracionadas.
- Valores negativos.
- Separação dos totais de serviços e peças.
- Ordens de serviço sem itens.
- Formatação monetária brasileira.

---

## 11. Testes de automação SEO

Arquivo:

`tests/seo.test.mjs`

Código testado:

`scripts/seo.mjs`

Total de referência: 7 testes.

### Cenários

1. Execução do gerador SEO em ambiente isolado.
2. Geração automática do HTML de um novo artigo e inclusão no sitemap.
3. Impedimento da indexação de artigos não cadastrados no JSON.
4. Rejeição de slugs inválidos.
5. Rejeição de slugs duplicados.
6. Exclusão de templates do sitemap e aplicação de noindex.
7. Indexação somente de categorias com artigos cadastrados.

### Objetivo

Garantir que a automação editorial produza páginas e metadados consistentes, preservando as regras de indexação.

Os testes não verificam se o Google efetivamente indexou uma página.

---

## 12. Integração completa do Blog

Arquivo:

`tests/blog-build.test.mjs`

Total de referência:

- Um teste declarado no runner.
- 34 cenários internos de validação.

Esse teste valida o fluxo editorial completo, desde o cadastro de artigos até a navegação no navegador.

### Fluxo

```text
Criar ambiente temporário
          ↓
Copiar arquivos do projeto
          ↓
Reutilizar dependências
          ↓
Cadastrar artigos fictícios
          ↓
Executar build completo
          ↓
Validar arquivos gerados
          ↓
Validar SEO e sitemap
          ↓
Iniciar servidor HTTP
          ↓
Executar testes no Chromium
          ↓
Encerrar recursos
          ↓
Remover ambiente temporário
```

---

## 13. Isolamento dos testes editoriais

O teste de integração cria um diretório temporário na raiz do projeto.

Prefixo:

```text
.blog-build-test-
```

A criação utiliza:

```javascript
mkdtempSync()
```

Os arquivos necessários são copiados para esse ambiente.

O conteúdo editorial original não é substituído no projeto principal pelo teste isolado.

### Reutilização das dependências

O diretório temporário reutiliza o node_modules existente.

A implementação utiliza:

```javascript
symlinkSync()
```

Com os seguintes tipos:

- Windows: junction.
- Demais sistemas: dir.

Essa estratégia evita uma nova instalação de dependências para cada execução.

O isolamento é aplicado aos arquivos e ao conteúdo editorial, não às dependências compartilhadas.

---

## 14. Limpeza dos ambientes temporários

O teste registra uma rotina de limpeza através de:

```javascript
t.after()
```

A remoção utiliza:

```javascript
rmSync(directory, {
    recursive: true,
    force: true,
});
```

O objetivo é remover os arquivos temporários após a execução.

Em caso de interrupção abrupta do processo, podem permanecer diretórios residuais.

Antes de removê-los manualmente, verificar se nenhuma execução está em andamento.

Não adicionar ambientes temporários ao Git.

---

## 15. Dados fictícios de integração

O teste editorial substitui a coleção de artigos somente na cópia temporária do projeto.

São utilizados dez artigos fictícios.

### Artigo principal

```text
Slug: teste-integracao-blog
Categoria: seguranca
```

Responsável por validar a geração automática da entrada HTML e a pré-renderização.

### Coleção editorial

Oito artigos identificados por:

```text
teste-editorial-01
teste-editorial-02
teste-editorial-03
teste-editorial-04
teste-editorial-05
teste-editorial-06
teste-editorial-07
teste-editorial-08
```

Os títulos utilizam o padrão:

```text
Proteção Digital 01
Proteção Digital 02
...
Proteção Digital 08
```

Todos pertencem à categoria Segurança.

As datas fictícias utilizam janeiro de 2099 para estabelecer uma ordenação previsível.

### Artigo isolado

```text
Slug: teste-artigo-isolado
Categoria: presenca-digital
```

Responsável por validar o comportamento quando não existem artigos relacionados.

### Segurança dos dados

Os registros fictícios não devem ser adicionados ao arquivo editorial oficial.

---

## 16. Validação do tempo de leitura

Os oito artigos fictícios possuem diferentes quantidades de palavras.

| Artigo | Palavras | Tempo esperado |
|---|---:|---:|
| Proteção Digital 01 | 100 | 1 minuto |
| Proteção Digital 02 | 200 | 1 minuto |
| Proteção Digital 03 | 300 | 2 minutos |
| Proteção Digital 04 | 400 | 2 minutos |
| Proteção Digital 05 | 500 | 3 minutos |
| Proteção Digital 06 | 600 | 3 minutos |
| Proteção Digital 07 | 700 | 4 minutos |
| Proteção Digital 08 | 800 | 4 minutos |

A integração verifica a apresentação do tempo de leitura em diferentes contextos:

- Página inicial.
- Listagem do Blog.
- Categorias.
- Resultados de pesquisa.
- Página individual do artigo.
- Artigos relacionados.
- HTML pré-renderizado.

---

## 17. Validação da integração editorial

Os cenários internos abrangem:

### Geração e compilação

- Ausência inicial da entrada HTML.
- Geração automática da entrada.
- Compilação pelo Vite.
- Geração do HTML final.
- Presença do conteúdo pré-renderizado.
- Metadados SEO.
- Inclusão no sitemap.

### Funcionalidades editoriais

- Artigos recentes.
- Ordenação.
- Paginação.
- Pesquisa normalizada.
- Filtragem por categoria.
- Artigos relacionados.
- Ausência de recomendações.
- Contagem de resultados.
- Estado sem resultados.
- Limpeza da pesquisa.

### Acessibilidade funcional

- Identificação da página selecionada.
- Atributos ARIA.
- Comportamento de foco.
- Navegação de retorno ao Blog.

### Responsividade

- Layout em dispositivo móvel.
- Ausência de rolagem horizontal indevida.
- Dimensões do botão de retorno.
- Interação por toque.

---

## 18. Build isolado de produção

O teste editorial executa:

```bash
npm run build
```

Dentro do diretório temporário.

A execução utiliza spawnSync com:

- Diretório de trabalho isolado.
- Codificação UTF-8.
- Timeout de 180 segundos.
- Variáveis de ambiente herdadas.
- Base de publicação do GitHub Pages.

Base utilizada:

```text
/coguisinformatica-site-coguis/
```

O teste valida a conclusão bem-sucedida do build antes de prosseguir.

Essa estratégia permite verificar a geração de artigos em um ambiente semelhante ao destino de publicação.

---

## 19. Testes funcionais do site

Arquivo:

`tests/site.test.mjs`

Total de referência: 16 testes.

### Inventário

| Nº | Responsabilidade |
|---:|---|
| 1 | Renderização das páginas e integridade dos recursos |
| 2 | Menu mobile, FAQ e responsividade |
| 3 | Pesquisa, categorias e conteúdo dos artigos |
| 4 | HTML de produção e SEO sem JavaScript |
| 5 | Imagens responsivas e otimização WebP |
| 6 | Rastreamento de contatos |
| 7 | Navegação e responsividade das ferramentas |
| 8 | Validação e geração de PDF da OS |
| 9 | Ordem de serviço em mobile e desktop |
| 10 | Proteção dos dados da OS sem JavaScript |
| 11 | Validação e geração de PDF do laudo |
| 12 | Laudo em mobile e tratamento de textos longos |
| 13 | Proteção dos dados do laudo sem JavaScript |
| 14 | Validação e geração de PDF do orçamento |
| 15 | Orçamento em mobile e tratamento de textos longos |
| 16 | Proteção dos dados do orçamento sem JavaScript |

---

## 20. Infraestrutura do navegador

A suíte principal utiliza os hooks:

```javascript
before()
after()
```

### Inicialização

O hook before é responsável por:

- Iniciar o Vite Preview.
- Aguardar a disponibilidade do servidor.
- Inicializar o Chromium.
- Criar uma página de navegador.
- Configurar a interceptação de requisições.

### Encerramento

O hook after é responsável por:

- Encerrar o navegador.
- Encerrar o servidor de preview.

---

## 21. Servidor de testes

A suíte principal utiliza:

```text
http://127.0.0.1:4174
```

O Vite Preview é iniciado com:

```text
--host 127.0.0.1
--port 4174
--strictPort
```

A opção strictPort impede a alteração automática da porta.

A inicialização verifica a disponibilidade do servidor antes de executar os testes.

Caso a porta esteja ocupada, verificar se existe outro processo de preview em execução.

---

## 22. Bloqueio de requisições externas

A página principal de testes utiliza interceptação de requisições do Playwright.

As requisições destinadas ao servidor local de testes são permitidas.

As demais requisições dessa página são bloqueadas.

### Objetivos

- Reduzir dependências externas.
- Evitar envio desnecessário de dados.
- Reduzir instabilidades causadas pela rede.
- Evitar interferências de serviços externos.

Esse comportamento não significa que todos os contextos de navegador da suíte possuam necessariamente a mesma configuração.

---

## 23. Validação das páginas públicas

A suíte principal lê informações de:

```text
src/content/articles.json
src/content/categories.json
src/content/ferramentas.json
```

A verificação geral de páginas utiliza os registros editoriais e categorias para construir parte da lista de URLs.

### Validações

- Status HTTP 200.
- Presença de título principal.
- Existência de apenas um H1.
- Carregamento das imagens.
- Ausência de respostas HTTP com erro nos recursos monitorados.
- Ausência de erros JavaScript monitorados.

As ferramentas individuais também possuem testes funcionais específicos.

A quantidade de páginas verificadas pode aumentar conforme novos artigos forem cadastrados.

---

## 24. Responsividade

A suíte principal verifica a página inicial nas seguintes larguras:

| Largura | Referência |
|---:|---|
| 360 px | Celular compacto |
| 390 px | Celular |
| 768 px | Tablet |
| 1440 px | Desktop |

O teste editorial isolado também utiliza uma configuração móvel de 375 × 812 pixels, com suporte à interação por toque.

### Validações

- Ausência de overflow horizontal.
- Funcionamento do menu mobile.
- Abertura e fechamento do menu.
- Fechamento por meio da tecla Escape.
- Funcionamento dos elementos interativos.
- Comportamento dos componentes editoriais.
- Navegação de retorno ao Blog.

Esses testes não substituem a validação em dispositivos físicos.

---

## 25. Validação de SEO sem JavaScript

A aplicação utiliza pré-renderização estática.

A suíte funcional verifica a disponibilidade do conteúdo no HTML de produção sem depender da execução do JavaScript.

Essa validação busca garantir que o conteúdo principal e os metadados estejam disponíveis no documento inicial.

Recursos interativos continuam dependendo da hidratação do React.

---

## 26. Validação de imagens

A infraestrutura verifica:

- Preservação das imagens originais.
- Utilização de recursos WebP otimizados.
- Disponibilidade das imagens.
- Redução do tamanho dos recursos nos cenários testados.

Código relacionado:

```text
scripts/images.mjs
src/images.js
```

As imagens geradas automaticamente não devem ser modificadas manualmente.

---

## 27. Validação de Analytics

A suíte funcional verifica o comportamento do evento:

```text
contact_click
```

Código relacionado:

```text
src/analytics.js
```

A validação verifica a identificação do canal e da posição do contato, sem incluir mensagens ou destinatários no evento personalizado.

O teste não comprova o recebimento efetivo do evento em uma propriedade GA4 de produção.

Essa confirmação deve ser realizada separadamente.

---

## 28. Validação das ferramentas PDF

A Coguis Informática disponibiliza três geradores de documentos:

- Ordem de serviço.
- Laudo técnico.
- Orçamento.

Os testes funcionais verificam, conforme a ferramenta:

- Preenchimento dos formulários.
- Validação de dados.
- Geração e download de PDF.
- Funcionamento em dispositivos móveis.
- Tratamento de textos longos.
- Comportamento quando o JavaScript está indisponível.

Os testes de geração de documentos não substituem a revisão visual dos PDFs.

---

## 29. Instalação do ambiente

Requisito declarado pelo projeto:

```text
Node.js >= 22.12.0
```

Versão recomendada:

```text
Node.js 24
```

Instalar as dependências:

```bash
npm ci
```

Instalar o Chromium utilizado pelo Playwright, quando necessário:

```bash
npx playwright install chromium
```

Executar os comandos na raiz do projeto.

---

## 30. Execução completa dos testes

```bash
npm test
```

Configuração do package.json:

```json
{
  "pretest": "npm run build",
  "test": "node --test tests/*.test.mjs"
}
```

O npm executa automaticamente o script pretest antes do script test.

### Fluxo

```text
npm test
    ↓
npm run build
    ↓
Geração de imagens
    ↓
Geração de SEO
    ↓
Compilação Vite
    ↓
Pré-renderização
    ↓
Execução dos testes
```

Não é obrigatório executar npm run build separadamente antes de npm test.

A execução do build isolado continua ocorrendo dentro do teste de integração editorial.

---

## 31. Execução individual

Para executar somente os testes editoriais:

```bash
node --test tests/articles.test.mjs
```

Para executar somente os testes SEO:

```bash
node --test tests/seo.test.mjs
```

Para executar a integração editorial:

```bash
node --test tests/blog-build.test.mjs
```

Para executar os testes de orçamento:

```bash
node --test tests/orcamento.test.mjs
```

Para executar as validações de orçamento:

```bash
node --test tests/orcamento-validacao.test.mjs
```

Para executar os testes de ordem de serviço:

```bash
node --test tests/ordemServico.test.mjs
```

Para executar os testes funcionais do site:

```bash
npm run build
node --test tests/site.test.mjs
```

A execução direta com node --test não dispara automaticamente o script pretest do npm.

---

## 32. Variáveis de ambiente

| Variável | Responsabilidade |
|---|---|
| VITE_BASE_PATH | Base utilizada na compilação e configuração do Vite |
| TEST_BASE_PATH | Caminho base utilizado pela suíte funcional |
| CHROMIUM_PATH | Caminho opcional para um executável Chromium |

### VITE_BASE_PATH

Define a base da aplicação.

Ambiente local:

```text
/
```

GitHub Pages:

```text
/coguisinformatica-site-coguis/
```

### TEST_BASE_PATH

Utilizada pelo arquivo site.test.mjs para construir a URL do servidor de testes.

Deve ser compatível com a base utilizada na compilação.

### CHROMIUM_PATH

Permite indicar um executável Chromium específico.

Quando não informada, a infraestrutura utiliza as alternativas previstas na configuração dos testes.

---

## 33. Validação no Windows CMD

### Ambiente local

```bat
set "VITE_BASE_PATH="
set "TEST_BASE_PATH="
npm test
```

Essa configuração utiliza a base padrão da aplicação.

### Build do GitHub Pages

```bat
set "VITE_BASE_PATH=/coguisinformatica-site-coguis/"
npm run build
npm run preview
```

Encerrar o preview com Ctrl+C.

### Suíte completa com base de publicação

A configuração compatível com o código dos testes é:

```bat
set "VITE_BASE_PATH=/coguisinformatica-site-coguis/"
set "TEST_BASE_PATH=/coguisinformatica-site-coguis/"
npm test
```

A execução completa com ambas as variáveis foi validada
em 01/01/2027, com 87 testes aprovados e nenhuma falha.

A compatibilidade com a base de publicação do GitHub Pages
foi confirmada no ambiente local de testes.

### Restaurar o ambiente

```bat
set "VITE_BASE_PATH="
set "TEST_BASE_PATH="
```

---

## 34. Validação em Git Bash ou Unix

Quando Node.js e npm estiverem disponíveis no PATH:

```bash
unset VITE_BASE_PATH
unset TEST_BASE_PATH
npm test
```

Para testar com a base de publicação:

```bash
VITE_BASE_PATH=/coguisinformatica-site-coguis/ \
TEST_BASE_PATH=/coguisinformatica-site-coguis/ \
npm test
```

As variáveis devem permanecer consistentes durante a compilação e execução da suíte funcional.

No ambiente Windows de desenvolvimento da Coguis, os comandos Node.js e npm podem ser executados pelo CMD caso não estejam disponíveis no Git Bash.

---

## 35. Padrão para novos testes

Os testes devem possuir:

- Nome descritivo.
- Responsabilidade identificável.
- Dados previsíveis.
- Resultado esperado explícito.
- Asserções objetivas.
- Independência sempre que possível.
- Limpeza dos recursos utilizados.

Exemplo:

```javascript
import { test } from "node:test";
import assert from "node:assert/strict";

import { normalizeText } from "../src/utils/articles.js";

test("normaliza textos com acentos", () => {
    const result = normalizeText("Proteção Digital");

    assert.equal(result, "protecao digital");
});
```

---

## 36. Padrão Arrange, Act, Assert

Recomenda-se organizar os testes em três etapas.

### Arrange

Preparar os dados e condições necessárias.

### Act

Executar a função ou interação testada.

### Assert

Verificar o resultado obtido.

Exemplo:

```javascript
test("calcula o tempo de leitura", () => {
    // Arrange
    const body = Array(400)
        .fill("tecnologia")
        .join(" ");

    // Act
    const result = getReadingTime(body);

    // Assert
    assert.equal(result, 2);
});
```

O exemplo pressupõe a importação de getReadingTime.

---

## 37. Testes de regressão

Ao identificar um defeito:

1. Reproduzir o problema.
2. Identificar a causa.
3. Criar um teste que represente o comportamento esperado.
4. Confirmar que o teste detecta o defeito.
5. Corrigir a implementação.
6. Executar novamente o teste.
7. Executar a suíte completa.
8. Documentar a alteração quando necessário.

Não remover ou enfraquecer asserções apenas para obter uma execução bem-sucedida.

---

## 38. Segurança durante os testes

Os testes devem utilizar informações fictícias.

Não utilizar:

- Dados reais de clientes.
- Documentos pessoais.
- Credenciais.
- Tokens privados.
- Senhas.
- Informações financeiras confidenciais.
- Dados comerciais sensíveis.

Não realizar ações externas reais durante testes de formulários, contatos ou geração de documentos.

A auditoria de dependências é realizada separadamente:

```bash
npm audit
```

A ausência de vulnerabilidades conhecidas em uma auditoria não garante segurança absoluta.

---

## 39. Cobertura de código

A quantidade de testes aprovados não representa automaticamente o percentual de cobertura do código.

A referência atual é:

```text
87 testes aprovados
```

Não existe, nesta documentação, um percentual de cobertura de linhas, funções ou branches confirmado.

A cobertura quantitativa poderá ser incorporada futuramente.

Não declarar 100% de cobertura apenas porque todos os testes passaram.

---

## 40. Limitações conhecidas

### Navegadores

A automação atual utiliza Chromium.

Não existe validação automatizada confirmada para Firefox e WebKit.

### Acessibilidade

Existem verificações funcionais de acessibilidade.

Não existe uma auditoria automatizada completa de conformidade WCAG confirmada.

### SEO

Os testes verificam arquivos, metadados e regras de indexação.

Não verificam o posicionamento real nos mecanismos de busca.

### Performance

Existem verificações de otimização de imagens.

Não existe uma suíte completa de Core Web Vitals confirmada.

### Segurança

Existem validações específicas e auditoria de dependências.

Não existe uma suíte completa de testes de segurança ou pentest confirmada.

### Integração editorial

Os 34 cenários internos estão agrupados em um único teste declarado.

Uma falha pode interromper os cenários seguintes da mesma execução.

---

## 41. Compatibilidade dos testes com a paginação

**Status:** Resolvido e validado em 01/01/2027.

Arquivo:

`tests/site.test.mjs`

Durante a revisão técnica do Blog v2.0, foram identificadas
três asserções que consideravam a quantidade total de
artigos, sem respeitar o limite de paginação.

As validações foram atualizadas para considerar:

- Quantidade de artigos na primeira página do Blog.
- Quantidade de resultados da pesquisa.
- Quantidade de artigos por categoria.

A expectativa utiliza o menor valor entre a quantidade
de artigos disponíveis e o limite de seis artigos por página.

Também foram implementadas melhorias na normalização
textual e nas mensagens de erro das asserções.

Foi adicionada uma validação explícita para garantir
que pesquisas sem resultados não exibam cards.

### Resultados

| Ambiente | Aprovados | Reprovados |
|---|---:|---:|
| Local | 87 | 0 |
| Base GitHub Pages | 87 | 0 |

A correção foi realizada exclusivamente na infraestrutura
de testes, sem modificar o comportamento da aplicação.

Os testes de integração editorial isolados continuam
validando coleções superiores ao limite de paginação.

A compatibilidade foi confirmada nos dois ambientes.

---

## 42. Evoluções futuras

Possíveis melhorias:

- Medição quantitativa de cobertura.
- Testes adicionais em Firefox.
- Testes adicionais em WebKit.
- Auditoria automatizada de acessibilidade.
- Validação de Core Web Vitals.
- Separação dos cenários internos de integração.
- Relatórios automatizados.
- Ampliação dos testes de segurança.
- Ampliação da validação de conteúdo editorial.

Esses itens representam oportunidades de evolução, não funcionalidades atualmente implementadas.

---

## 43. Checklist antes da publicação

- [ ] Dependências instaladas.
- [ ] Ambiente Node.js compatível.
- [ ] Chromium disponível.
- [ ] Build concluído.
- [ ] Testes unitários aprovados.
- [ ] Testes de integração aprovados.
- [ ] Testes funcionais aprovados.
- [ ] SEO validado.
- [ ] Responsividade conferida.
- [ ] Base do GitHub Pages validada.
- [ ] Documentos PDF revisados quando aplicável.
- [ ] Auditoria de dependências executada.
- [ ] Nenhum artigo fictício no conteúdo oficial.
- [ ] Nenhum arquivo temporário incluído no commit.
- [ ] Alterações revisadas com git diff.
- [ ] Nenhum erro em git diff --check.

---

## 44. Referência histórica

Ao final da Fase 04 do Blog v2.0:

| Indicador | Resultado |
|---|---:|
| Arquivos de testes | 7 |
| Testes unitários | 63 |
| Testes de integração | 8 |
| Testes funcionais | 16 |
| Total de testes aprovados | 87 |
| Testes reprovados na última execução | 0 |
| Cenários internos da integração editorial | 34 |
| Linhas de código de testes | 4148 |

Esses indicadores representam a última validação registrada, não uma execução automática realizada durante a elaboração deste documento.

### Commit de referência

```text
597d64c feat(blog): implementa funcionalidades editoriais e navegacao responsiva
```

---

## 45. Documentação complementar

- [README principal](../README.md)
- [Arquitetura React](REACT-ARCHITECTURE.md)
- [Padrão oficial de artigos](BLOG-ARTICLE-STANDARD.md)
- [SEO e Google](SEO-GOOGLE.md)
- [Analytics e Performance](ANALYTICS-PERFORMANCE.md)

---

## 46. Filosofia de qualidade

A qualidade da aplicação deve ser construída continuamente.

Cada funcionalidade deve possuir critérios de aceitação claros e testes proporcionais aos riscos envolvidos.

A aprovação dos testes deve representar o funcionamento correto da aplicação, e não apenas a ausência de mensagens de erro.

> Implementar com responsabilidade.
>
> Testar com critérios objetivos.
>
> Corrigir sem comprometer funcionalidades.
>
> Publicar com confiança.

---

**Coguis Informática 🍄**

**Tecnologia que vai até você.**

© 2027 Coguis Informática. Todos os direitos reservados.
