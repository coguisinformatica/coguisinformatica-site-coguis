
# Estratégia de SEO e Presença Digital — Coguis Informática

> Documentação técnica oficial de SEO, indexação, presença digital
> e publicação do site da Coguis Informática.

---

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | Coguis Informática |
| Documento | SEO-GOOGLE.md |
| Versão da documentação | 2.0 |
| Arquitetura | React + Vite + SSG |
| Hospedagem | GitHub Pages |
| Idioma | Português do Brasil |
| Revisão | Janeiro de 2027 |
| Responsável | Coguis Informática |

---

## 2. Objetivo

Este documento estabelece os padrões técnicos e operacionais
de SEO utilizados no site institucional, no Blog e na central
de ferramentas da Coguis Informática.

A estratégia busca:

- Facilitar o rastreamento das páginas.
- Melhorar a compreensão do conteúdo pelos mecanismos de busca.
- Garantir consistência das informações institucionais.
- Automatizar a geração de metadados.
- Evitar a indexação de páginas incompletas.
- Melhorar a acessibilidade dos conteúdos.
- Fortalecer a presença digital da empresa.
- Atrair potenciais clientes organicamente.
- Acompanhar resultados por meio de indicadores reais.
- Reduzir regressões durante a evolução do projeto.

SEO é um processo contínuo de melhoria.

Nenhuma implementação técnica garante posições específicas
nos resultados de pesquisa.

---

## 3. Arquitetura de SEO

O site utiliza uma arquitetura baseada em:

- React.
- Vite.
- Static Site Generation (SSG).
- Pré-renderização de HTML.
- Hidratação no navegador.
- Conteúdo estruturado em JSON.
- Automação de metadados.
- GitHub Pages.

A aplicação não depende de um servidor Node.js em produção.

O Node.js é utilizado durante o desenvolvimento, os testes
e o processo de geração dos arquivos estáticos.

---

## 4. Pré-renderização estática

A pré-renderização permite que as páginas sejam entregues
com conteúdo HTML antes da execução do JavaScript.

O script responsável é:

`scripts/prerender.mjs`

Durante o build, o conteúdo React é renderizado e inserido
nos arquivos HTML de produção.

Isso permite disponibilizar:

- Títulos.
- Parágrafos.
- Links internos.
- Conteúdo dos artigos.
- Listagens.
- Informações institucionais.
- Elementos semânticos.
- Metadados.

Após o carregamento, o React hidrata o conteúdo para
disponibilizar as funcionalidades interativas.

Entre essas funcionalidades estão:

- Menu responsivo.
- Pesquisa de artigos.
- Paginação.
- Navegação interativa.
- Componentes das ferramentas.

A pré-renderização reduz a dependência da execução de
JavaScript para a descoberta do conteúdo principal.

---

## 5. Organização dos arquivos

    src/
    └── content/
        ├── site.json
        ├── articles.json
        ├── categories.json
        └── ferramentas.json

    scripts/
    ├── images.mjs
    ├── seo.mjs
    └── prerender.mjs

    tests/
    ├── seo.test.mjs
    ├── blog-build.test.mjs
    └── site.test.mjs

    .github/
    └── workflows/
        └── deploy.yml

    robots.txt
    sitemap.xml

    dist/

O diretório `dist/` contém os arquivos gerados para publicação.

Alterações permanentes devem ser realizadas nos arquivos
de origem, e não diretamente no diretório de distribuição.

---

## 6. Fontes oficiais de conteúdo

### 6.1 site.json

Arquivo:

`src/content/site.json`

Centraliza as informações institucionais utilizadas
pela aplicação e pelo gerador SEO.

Entre elas:

- Nome da empresa.
- Descrição institucional.
- URL canônica.
- Telefone.
- E-mail.
- Endereço.
- Área atendida.
- Horários.
- Idiomas.
- Redes sociais.
- Google Maps.
- Identificador do Google Analytics.

### 6.2 articles.json

Arquivo:

`src/content/articles.json`

Representa a fonte oficial dos artigos do Blog.

### 6.3 categories.json

Arquivo:

`src/content/categories.json`

Centraliza as categorias editoriais cadastradas.

### 6.4 ferramentas.json

Arquivo:

`src/content/ferramentas.json`

Centraliza as informações utilizadas pelas páginas
das ferramentas gratuitas.

Inclui configurações individuais relacionadas à
indexação e ao carregamento do Analytics.

---

## 7. Gerador automático de SEO

Arquivo responsável:

`scripts/seo.mjs`

O gerador é executado durante o processo de build.

Suas responsabilidades incluem:

- Leitura das fontes JSON.
- Identificação das páginas existentes.
- Identificação dos artigos cadastrados.
- Geração de entradas HTML.
- Validação de slugs.
- Detecção de slugs duplicados.
- Geração de títulos.
- Geração de descrições.
- Geração de URLs canônicas.
- Geração de Open Graph.
- Geração de Twitter Card.
- Geração de dados estruturados.
- Definição das regras de indexação.
- Geração do sitemap.
- Geração do robots.txt.
- Inclusão condicional do Google Analytics.

Os metadados gerados não devem ser editados manualmente
nos arquivos HTML.

---

## 8. Pipeline de geração estática

O comando oficial de build é:

    npm run build

O processo executa as seguintes etapas:

    Preparação das imagens
            |
            v
    Geração dos metadados SEO
            |
            v
    Compilação pelo Vite
            |
            v
    Pré-renderização do React
            |
            v
    Arquivos estáticos em dist/

Os scripts são executados na ordem definida
no package.json.

O processo pode ser reproduzido localmente
antes de qualquer publicação.

---

## 9. URLs canônicas

A URL oficial atual do projeto é:

https://coguisinformatica.github.io/coguisinformatica-site-coguis/

Cada página recebe uma URL canônica gerada automaticamente.

Exemplo:

    <link
      rel="canonical"
      href="https://coguisinformatica.github.io/coguisinformatica-site-coguis/blog/index.html"
    />

A URL canônica informa aos mecanismos de busca
qual endereço representa a versão preferencial
de determinado conteúdo.

### Regras

- Utilizar URLs absolutas.
- Preservar os endereços dos artigos publicados.
- Evitar alterações desnecessárias de slugs.
- Manter consistência entre sitemap e canonical.
- Atualizar a configuração centralizada em caso
  de migração para domínio próprio.

A indicação canônica não garante que o mecanismo
de busca escolherá necessariamente aquela URL.

---

## 10. Títulos e descrições

Cada página possui metadados gerados de acordo
com sua finalidade.

### Página institucional

O título e a descrição apresentam os serviços
e a localização da Coguis Informática.

### Artigos

O título é gerado a partir do campo `title`.

A descrição utiliza o campo `summary`.

### Categorias

Os títulos e descrições são gerados utilizando
as informações das categorias cadastradas.

### Ferramentas

Os metadados utilizam as configurações individuais
de cada ferramenta.

### Boas práticas editoriais

- Criar títulos claros e específicos.
- Evitar títulos enganosos.
- Evitar repetição artificial de palavras-chave.
- Produzir descrições coerentes com o conteúdo.
- Priorizar a intenção de pesquisa do usuário.

Os mecanismos de busca podem apresentar títulos
e descrições diferentes dos valores fornecidos.

---

## 11. Open Graph

O gerador implementa metadados Open Graph
para compartilhamento de páginas.

Propriedades utilizadas:

- og:type
- og:locale
- og:site_name
- og:title
- og:description
- og:url
- og:image
- og:image:alt

Artigos utilizam:

    og:type = article

As demais páginas utilizam:

    og:type = website

As imagens utilizadas devem existir no projeto
e estar acessíveis após a publicação.

Atualmente, os metadados específicos de datas
do Open Graph não são gerados.

As datas dos artigos são disponibilizadas
nos dados estruturados BlogPosting.

---

## 12. Twitter Card

O site utiliza:

    twitter:card = summary_large_image

Também são gerados:

- twitter:title
- twitter:description
- twitter:image

Esses metadados auxiliam plataformas compatíveis
na apresentação dos links compartilhados.

A exibição final depende da plataforma responsável
pelo compartilhamento.

---

## 13. Dados estruturados

O site utiliza JSON-LD com o vocabulário Schema.org.

Tipos implementados:

| Tipo | Finalidade |
|---|---|
| LocalBusiness | Identidade empresarial |
| WebSite | Identificação do site |
| WebPage | Representação de páginas |
| CollectionPage | Representação de listagens e outras páginas |
| BlogPosting | Representação dos artigos |
| BreadcrumbList | Hierarquia de navegação |
| PostalAddress | Endereço cadastrado |
| OpeningHoursSpecification | Horários de atendimento |
| ContactPoint | Informações de contato |
| OfferCatalog | Catálogo de serviços |
| Service | Representação de serviços |

Os dados estruturados são gerados automaticamente
pelo script SEO.

Não devem ser inseridas informações fictícias
para tentar melhorar o posicionamento.

---

## 14. Identidade empresarial nos dados estruturados

A entidade LocalBusiness utiliza um identificador
consistente associado à URL oficial do site.

Esse identificador também é utilizado nas referências
de autoria e publicação dos artigos.

As informações empresariais são obtidas
do arquivo site.json.

Entre elas:

- Nome.
- Descrição.
- Endereço.
- Telefone.
- E-mail.
- Área de atendimento.
- Horários.
- Logo.
- Google Maps.
- Redes sociais.
- Idiomas.
- Serviços.

Não devem ser inventados:

- Avaliações.
- Notas médias.
- Quantidades de clientes.
- Certificações.
- Horários especiais.
- Informações comerciais não confirmadas.

---

## 15. Dados estruturados dos artigos

Cada artigo cadastrado recebe uma entidade BlogPosting.

Propriedades implementadas:

- headline
- description
- image
- inLanguage
- datePublished
- dateModified
- author
- publisher
- mainEntityOfPage

As informações são obtidas do conteúdo editorial
e da identidade institucional.

A existência da marcação não garante a apresentação
de resultados enriquecidos no Google.

---

## 16. Breadcrumbs

Os breadcrumbs representam a hierarquia
de navegação do site.

Exemplos:

    Início > Blog > Artigo

    Início > Blog > Categoria

    Início > Ferramentas > Gerador de Orçamento

O gerador também disponibiliza a marcação
BreadcrumbList nas páginas aplicáveis.

A navegação deve permanecer consistente com
a estrutura apresentada ao visitante.

---

## 17. Política oficial de indexação

A indexação é controlada pelo gerador SEO.

| Tipo de página | Regra |
|---|---|
| Home | Indexável |
| Página principal do Blog | Indexável |
| Artigo cadastrado | Indexável |
| Artigo órfão | Noindex |
| Categoria com artigos | Indexável |
| Categoria vazia | Noindex |
| Categoria desconhecida | Noindex |
| Ferramenta | Conforme configuração individual |
| Template editorial | Noindex |
| Página desconhecida | Noindex |

Páginas indexáveis recebem:

    index, follow, max-image-preview:large

Páginas não indexáveis recebem:

    noindex, follow

A política evita solicitar a indexação
de conteúdos incompletos ou não cadastrados.

A diretiva index permite a indexação, mas não
obriga o mecanismo de busca a indexar a página.

---

## 18. Geração automática de artigos

Os artigos são cadastrados em:

`src/content/articles.json`

O gerador utiliza o slug para construir
o caminho correspondente:

    blog/artigos/<slug>.html

Caso a entrada HTML ainda não exista,
ela é criada durante a execução do gerador.

Isso reduz a necessidade de criar manualmente
os arquivos HTML de entrada.

O conteúdo principal é posteriormente
pré-renderizado pelo React.

---

## 19. Validação de slugs

O slug representa o identificador público
do artigo.

Exemplo válido:

    notebook-esquentando

O padrão implementado permite:

- Letras minúsculas de a até z.
- Números.
- Hífens entre segmentos.

Não são permitidos:

- Espaços.
- Letras maiúsculas.
- Caracteres acentuados.
- Barras.
- Segmentos vazios.
- Hífens consecutivos.
- Hífens no início ou no final.

O gerador interrompe a execução quando
encontra um slug inválido.

Também interrompe a execução quando
identifica slugs duplicados.

A validação atual não representa uma validação
completa de todos os campos editoriais.

---

## 20. Sitemap XML

Arquivo:

`sitemap.xml`

O sitemap é gerado automaticamente
pelo script SEO.

Somente páginas consideradas indexáveis
são adicionadas.

Podem fazer parte do sitemap:

- Página institucional.
- Página principal do Blog.
- Artigos cadastrados.
- Categorias com conteúdo.
- Central de ferramentas.
- Ferramentas configuradas como indexáveis.

Não devem fazer parte:

- Templates editoriais.
- Categorias vazias.
- Artigos órfãos.
- Páginas desconhecidas.
- Ferramentas não indexáveis.

A quantidade de URLs é dinâmica e depende
do conteúdo cadastrado.

Não editar manualmente o sitemap.

---

## 21. Endereço oficial do sitemap

https://coguisinformatica.github.io/coguisinformatica-site-coguis/sitemap.xml

O endereço deve ser utilizado na propriedade
correspondente do Google Search Console.

Após a publicação de novos conteúdos,
o sitemap deve ser conferido no ambiente público.

O envio do sitemap auxilia a descoberta
das páginas, mas não garante sua indexação.

Atualmente, o sitemap não utiliza o elemento lastmod.

---

## 22. Robots.txt

Arquivo:

`robots.txt`

Configuração gerada:

    User-agent: *
    Allow: /
    Sitemap: https://coguisinformatica.github.io/coguisinformatica-site-coguis/sitemap.xml

A configuração permite o rastreamento das páginas.

O controle individual de indexação é realizado
pelas diretivas meta robots.

Não utilizar robots.txt como mecanismo
de proteção de informações confidenciais.

---

## 23. Limitação do robots.txt no GitHub Pages

O projeto está publicado em um subdiretório
do domínio GitHub Pages.

Endereço do arquivo gerado pelo projeto:

https://coguisinformatica.github.io/coguisinformatica-site-coguis/robots.txt

Endereço padrão consultado pelos rastreadores:

https://coguisinformatica.github.io/robots.txt

Os rastreadores consultam o robots.txt
na raiz da origem.

Portanto, o arquivo publicado no subdiretório
não deve ser considerado uma política efetiva
de rastreamento para todo o domínio.

Essa limitação deve ser considerada enquanto
o projeto utilizar o endereço atual.

O sitemap continua podendo ser enviado
diretamente pelo Google Search Console.

Uma futura migração para domínio próprio
deverá incluir a revisão dessa configuração.

---

## 24. SEO editorial

O Blog da Coguis Informática tem como objetivo
publicar conteúdos úteis, acessíveis e tecnicamente
responsáveis.

A estratégia editorial deve priorizar:

- Dúvidas reais dos clientes.
- Problemas recorrentes de tecnologia.
- Orientações preventivas.
- Segurança digital.
- Manutenção de equipamentos.
- Presença digital.
- Educação tecnológica.
- Experiências profissionais.

O conteúdo deve ser produzido para pessoas,
e não exclusivamente para mecanismos de busca.

---

## 25. Categorias editoriais

O Blog possui sete categorias editoriais:

1. Manutenção.
2. Presença Digital.
3. Segurança.
4. Dicas.
5. Bastidores do Coguis.
6. Meu Site de Estudos.
7. Tecnologia Explicada.

As categorias organizam o conteúdo
e facilitam a navegação.

Uma categoria vazia permanece fora do sitemap
até receber conteúdo cadastrado.

O arquivo categories.json é a referência
para os identificadores oficiais das categorias.

---

## 26. Estrutura editorial dos artigos

Cada artigo possui os seguintes campos:

| Campo | Finalidade |
|---|---|
| slug | Identificador da URL |
| title | Título principal |
| summary | Resumo e descrição SEO |
| category | Categoria editorial |
| image | Imagem principal |
| body | Conteúdo HTML |
| datePublished | Data de publicação |
| dateModified | Data da última revisão |

O campo body armazena HTML como uma string JSON.

O conteúdo deve seguir os padrões definidos em:

`docs/BLOG-ARTICLE-STANDARD.md`

Não modificar manualmente os HTMLs gerados
para realizar alterações editoriais.

---

## 27. Datas de publicação e atualização

As datas utilizam o formato:

    AAAA-MM-DD

### datePublished

Representa a data original de publicação.

Deve ser preservada após a publicação.

### dateModified

Representa a última revisão relevante
do conteúdo editorial.

Não deve ser atualizada automaticamente
a cada build.

Correções técnicas menores não exigem
necessariamente uma nova data editorial.

Atualizações substanciais devem refletir
a data real da revisão.

Não alterar datas apenas para transmitir
uma aparência artificial de conteúdo recente.

---

## 28. Hierarquia semântica

Os artigos devem possuir uma estrutura
HTML semanticamente organizada.

Elementos recomendados:

- article
- section
- aside
- figure
- figcaption
- h1
- h2
- h3
- p
- ul
- ol
- details
- summary

O título principal deve ser apresentado
de forma consistente com a página.

Os subtítulos devem respeitar
a hierarquia lógica do conteúdo.

A estrutura deve facilitar a leitura,
a navegação e a compreensão por tecnologias
assistivas.

---

## 29. Acessibilidade das imagens

Imagens informativas devem possuir
textos alternativos descritivos.

Exemplo:

    <img
      src="../../images/blog/artigos/manutencaoNotebook.jpg"
      alt="Notebook Dell desmontado para manutenção preventiva, com cooler, placa-mãe, bateria e processador expostos após a remoção do dissipador térmico."
    >

O atributo alt deve:

- Descrever o conteúdo visual relevante.
- Considerar o contexto do artigo.
- Evitar palavras-chave artificiais.
- Evitar informações não observáveis.
- Não utilizar textos provisórios.

Imagens exclusivamente decorativas podem
utilizar um atributo alt vazio quando adequado.

O texto alternativo não deve ser confundido
com a legenda visível da imagem.

---

## 30. Imagens e desempenho

As imagens devem ser selecionadas considerando:

- Qualidade visual.
- Identidade da Coguis Informática.
- Relevância editorial.
- Dimensões adequadas.
- Tamanho dos arquivos.
- Compatibilidade com dispositivos móveis.
- Acessibilidade.

O projeto possui uma etapa de preparação
de imagens durante o build:

`scripts/images.mjs`

A existência dessa etapa não elimina
a necessidade de revisar os arquivos originais.

Antes da publicação, verificar se as imagens
estão acessíveis no ambiente de produção.

---

## 31. Links internos

Os links internos ajudam os visitantes
a descobrir conteúdos relacionados.

O Blog v2.0 possui recursos como:

- Listagem de artigos recentes.
- Navegação por categorias.
- Pesquisa de conteúdo.
- Artigos relacionados.
- Retorno à página principal do Blog.
- Breadcrumbs.

Os links devem possuir destinos válidos
e textos coerentes com sua finalidade.

Evitar links quebrados e referências
a conteúdos ainda não publicados.

---

## 32. Experiência editorial do Blog v2.0

A arquitetura editorial disponibiliza:

- Pesquisa textual normalizada.
- Filtragem por categoria.
- Ordenação dos artigos.
- Paginação de seis artigos.
- Estimativa de tempo de leitura.
- Artigos relacionados.
- Navegação responsiva.
- Estados de pesquisa sem resultados.

Esses recursos auxiliam a experiência
de navegação e descoberta de conteúdo.

Não devem ser apresentados como fatores
isolados que garantem posicionamento no Google.

---

## 33. SEO das ferramentas gratuitas

A central de ferramentas representa
uma área complementar da presença digital.

Ferramentas existentes na revisão atual:

- Gerador de Ordem de Serviço.
- Gerador de Laudo Técnico.
- Gerador de Orçamento.

As configurações são centralizadas em:

`src/content/ferramentas.json`

Cada ferramenta possui configuração individual
de indexação.

As páginas devem apresentar:

- Finalidade clara.
- Título coerente.
- Descrição específica.
- Navegação acessível.
- Funcionamento adequado.
- Compatibilidade com dispositivos móveis.

As ferramentas indexáveis são incluídas
automaticamente no sitemap.

---

## 34. Google Perfil da Empresa

O Google Perfil da Empresa é um dos canais
de presença digital local da Coguis Informática.

A estratégia consiste em manter informações
empresariais consistentes entre:

- Site institucional.
- Google Maps.
- Pesquisa Google.
- Redes sociais.
- Canais de atendimento.

A manutenção do perfil deve ser realizada
pelo responsável autorizado pela empresa.

---

## 35. Registro cadastral de referência

As informações abaixo foram registradas
a partir das capturas anteriormente fornecidas
pelo proprietário.

Não representam uma consulta atual ao perfil.

| Informação | Registro |
|---|---|
| Empresa | Coguis Informática |
| Categoria principal | Reparação e manutenção de computadores |
| Telefone | (11) 96028-1070 |
| Endereço cadastrado | Rua Guarizinho, 242 |
| Bairro | Casa Verde Média |
| Cidade | São Paulo |
| Estado | SP |
| CEP | 02530-010 |
| Área atendida | São Paulo, SP, Brasil |
| Atendimento | Mediante agendamento |
| Idiomas cadastrados | Português e inglês |

### Horários registrados

| Dia | Horário |
|---|---|
| Segunda a sexta | 08:00–18:00 |
| Sábado | 09:00–13:00 |
| Domingo | Fechado |

Identificador registrado do Google Maps:

    CID: 4843789275991588309

O endereço cadastrado não deve ser interpretado
como promessa de atendimento presencial
sem agendamento.

As informações devem ser reconfirmadas
periodicamente pelo proprietário.

---

## 36. Consistência das informações empresariais

As informações apresentadas no site devem
corresponder aos dados reais da empresa.

Priorizar a consistência de:

- Nome empresarial.
- Telefone.
- Endereço, quando aplicável.
- Área atendida.
- Horários.
- Serviços.
- Website.
- Formas de contato.

Caso a empresa altere seu modelo de atendimento,
o endereço público e os dados estruturados
também deverão ser revisados.

Não divulgar informações comerciais
que não tenham sido confirmadas.

---

## 37. Gestão de avaliações

As avaliações devem representar experiências
reais de clientes.

Boas práticas:

- Solicitar avaliações após serviços concluídos.
- Agradecer pela confiança.
- Responder avaliações profissionalmente.
- Utilizar feedbacks para melhorar os serviços.
- Preservar a privacidade dos clientes.

Não realizar:

- Compra de avaliações.
- Criação de avaliações fictícias.
- Manipulação de notas.
- Oferta de benefícios em troca de avaliações.
- Inserção de avaliações inventadas em JSON-LD.

---

## 38. Google Search Console

O Google Search Console permite acompanhar
a presença do site na Pesquisa Google.

Para o endereço atual, utilizar uma propriedade
do tipo prefixo de URL:

https://coguisinformatica.github.io/coguisinformatica-site-coguis/

A propriedade deve ser verificada por
um método disponibilizado pelo Google.

Não inserir códigos de verificação fictícios.

A estratégia de acompanhamento inclui:

- Envio do sitemap.
- Inspeção de URLs.
- Monitoramento da indexação.
- Identificação de problemas de rastreamento.
- Acompanhamento das consultas de pesquisa.
- Acompanhamento das impressões.
- Acompanhamento dos cliques.
- Monitoramento da posição média.

---

## 39. Inspeção de URLs

Após publicar um artigo ou página relevante:

1. Confirmar que a URL pública funciona.
2. Verificar se a página está no sitemap.
3. Conferir a URL canônica.
4. Conferir a diretiva meta robots.
5. Acessar a inspeção de URL no Search Console.
6. Verificar a possibilidade de rastreamento.
7. Solicitar indexação quando necessário.
8. Acompanhar o processamento.

Uma solicitação de indexação não garante
inclusão imediata nos resultados de pesquisa.

---

## 40. Google Analytics

O identificador GA4 é centralizado em:

`src/content/site.json`

O gerador SEO valida o formato
do identificador antes de inserir
os scripts de carregamento.

As ferramentas podem desabilitar
individualmente a inclusão do Analytics
por meio da configuração correspondente.

O monitoramento pode auxiliar na análise de:

- Páginas visitadas.
- Origem dos acessos.
- Engajamento.
- Navegação.
- Eventos configurados.
- Interações com canais de contato.

A coleta efetiva deve ser conferida
na propriedade autorizada do Google Analytics.

A presença do script não comprova,
isoladamente, o recebimento correto dos dados.

Documentação complementar:

`docs/ANALYTICS-PERFORMANCE.md`

---

## 41. Privacidade e segurança

A implementação de SEO e Analytics
deve respeitar a privacidade dos visitantes.

Diretrizes:

- Não publicar credenciais.
- Não inserir tokens privados no frontend.
- Não transmitir dados pessoais indevidamente.
- Não utilizar robots.txt como controle de acesso.
- Revisar scripts externos.
- Manter dependências atualizadas.
- Avaliar a necessidade de consentimento
  e informações de privacidade.
- Não enviar conteúdo de documentos de clientes
  para serviços de Analytics.

O conteúdo HTML dos artigos é considerado
conteúdo editorial confiável do repositório.

A arquitetura atual não deve ser interpretada
como um mecanismo de sanitização de HTML
fornecido por usuários externos.

---

## 42. Segurança do gerador SEO

O gerador possui mecanismos defensivos como:

- Escape de caracteres nos metadados HTML.
- Validação do formato dos slugs.
- Rejeição de slugs duplicados.
- Validação do identificador GA4.
- Tratamento do caractere de abertura de tag
  na serialização dos dados JSON-LD.

Esses mecanismos reduzem determinados riscos
de geração de conteúdo inválido.

Não representam uma auditoria completa
de segurança da aplicação.

---

## 43. Auditoria de dependências

Comando oficial:

    npm audit

Na revisão de janeiro de 2027,
o resultado registrado foi:

    found 0 vulnerabilities

Esse resultado representa a situação
das dependências no momento da auditoria.

Novas vulnerabilidades podem ser identificadas
posteriormente.

A auditoria deve ser repetida periodicamente
e após alterações nas dependências.

---

## 44. Testes automatizados de SEO

Arquivos relacionados:

- tests/seo.test.mjs
- tests/blog-build.test.mjs
- tests/site.test.mjs

As validações incluem aspectos como:

- Geração de metadados.
- URLs canônicas.
- Regras de indexação.
- Sitemap.
- Geração de entradas HTML.
- Slugs inválidos.
- Slugs duplicados.
- Conteúdo pré-renderizado.
- Navegação editorial.
- Compatibilidade com a base de publicação.

A estratégia completa de testes está em:

`docs/TESTING-STRATEGY.md`

---

## 45. Validação local

Para executar a suíte de testes:

    npm test

O script pretest executa automaticamente
o build antes dos testes.

Para validar a base de publicação
do GitHub Pages no CMD do Windows:

    set "VITE_BASE_PATH=/coguisinformatica-site-coguis/"
    set "TEST_BASE_PATH=/coguisinformatica-site-coguis/"
    npm test

Após a execução:

    set "VITE_BASE_PATH="
    set "TEST_BASE_PATH="

Na revisão de janeiro de 2027,
foram registrados 87 testes aprovados
nas configurações local e GitHub Pages.

Esse resultado é histórico e não substitui
novas execuções após alterações.

---

## 46. Pipeline CI/CD

Arquivo:

`.github/workflows/deploy.yml`

O pipeline atualizado foi preparado
para executar validações automatizadas
em Pull Requests destinados à main
e em execuções relacionadas à publicação.

Fluxo previsto:

    Checkout do repositório
            |
            v
    Configuração do Node.js 24
            |
            v
    Instalação das dependências
            |
            v
    Instalação do Chromium
            |
            v
    Build e testes automatizados
            |
            v
    Upload do artefato de produção
            |
            v
    Deploy no GitHub Pages

O upload e o deploy são condicionados
à branch main e à aprovação do job de build.

Pull Requests não devem publicar
o site de produção.

As permissões de escrita do Pages
ficam restritas ao job de deploy.

### Estado da validação

O pipeline atualizado ainda precisa
ser validado no ambiente remoto
do GitHub Actions.

A aprovação dos testes locais não comprova
a execução bem-sucedida do workflow remoto.

A exigência de testes aprovados antes
do merge depende da configuração
das regras de proteção da branch.

---

## 47. Checklist de SEO para novos artigos

### Conteúdo

- [ ] Definir o assunto principal.
- [ ] Identificar a intenção de pesquisa.
- [ ] Elaborar conteúdo útil e original.
- [ ] Revisar as informações técnicas.
- [ ] Revisar ortografia e clareza.
- [ ] Organizar títulos e subtítulos.

### Metadados

- [ ] Definir slug válido e único.
- [ ] Definir título específico.
- [ ] Elaborar resumo coerente.
- [ ] Selecionar categoria existente.
- [ ] Definir imagem principal.
- [ ] Registrar a data de publicação.
- [ ] Registrar a data de revisão.

### Acessibilidade

- [ ] Revisar textos alternativos.
- [ ] Revisar a hierarquia semântica.
- [ ] Revisar textos dos links.
- [ ] Conferir a navegação mobile.
- [ ] Remover placeholders editoriais.

### Validação técnica

- [ ] Validar o JSON.
- [ ] Executar o build.
- [ ] Executar os testes.
- [ ] Conferir a página pré-renderizada.
- [ ] Conferir a URL canônica.
- [ ] Conferir a presença no sitemap.
- [ ] Conferir os dados estruturados.

### Publicação

- [ ] Criar commit.
- [ ] Abrir Pull Request.
- [ ] Conferir os testes remotos.
- [ ] Realizar merge após aprovação.
- [ ] Conferir o deploy.
- [ ] Validar a URL pública.
- [ ] Inspecionar a URL no Search Console.

---

## 48. Checklist após publicação

- [ ] Confirmar sucesso do GitHub Actions.
- [ ] Acessar a página inicial.
- [ ] Acessar o Blog.
- [ ] Conferir os artigos publicados.
- [ ] Conferir as categorias.
- [ ] Conferir as ferramentas.
- [ ] Validar as imagens.
- [ ] Verificar links internos.
- [ ] Conferir a navegação mobile.
- [ ] Conferir URLs canônicas.
- [ ] Conferir meta robots.
- [ ] Acessar o sitemap público.
- [ ] Validar dados estruturados.
- [ ] Inspecionar páginas relevantes no Search Console.
- [ ] Conferir a coleta do Analytics.

---

## 49. Indicadores de acompanhamento

| Indicador | Fonte |
|---|---|
| Impressões orgânicas | Search Console |
| Cliques orgânicos | Search Console |
| CTR | Search Console |
| Posição média | Search Console |
| Páginas indexadas | Search Console |
| Consultas de pesquisa | Search Console |
| Sessões | Google Analytics |
| Engajamento | Google Analytics |
| Eventos de contato configurados | Google Analytics |
| Interações com o perfil | Google Perfil da Empresa |
| Avaliações reais | Google Perfil da Empresa |
| Solicitações de orçamento | Controle comercial |
| Clientes conquistados | Controle comercial |

Os indicadores devem ser analisados
considerando períodos comparáveis.

Não inventar métricas quando os dados
não estiverem disponíveis.

---

## 50. Rotina de manutenção SEO

### A cada publicação

- Revisar metadados.
- Conferir acessibilidade.
- Executar testes.
- Conferir sitemap.
- Validar a página pública.

### Semanalmente

- Acompanhar a indexação.
- Revisar erros identificados.
- Acompanhar novos conteúdos.
- Verificar links relevantes.
- Acompanhar avaliações recebidas.

### Mensalmente

- Analisar indicadores.
- Identificar oportunidades editoriais.
- Revisar conteúdos antigos.
- Revisar informações empresariais.
- Executar auditoria de dependências.
- Avaliar desempenho e experiência mobile.

### Trimestralmente

- Revisar a estratégia editorial.
- Avaliar a arquitetura técnica.
- Revisar a organização dos conteúdos.
- Avaliar oportunidades de SEO local.
- Atualizar a documentação técnica.

As frequências representam uma rotina
operacional recomendada.

---

## 51. Ferramentas de validação

### Google Search Console

https://search.google.com/search-console/

### Google Analytics

https://analytics.google.com/

### Google Perfil da Empresa

https://www.google.com/business/

### Google Rich Results Test

https://search.google.com/test/rich-results

### Schema Markup Validator

https://validator.schema.org/

### PageSpeed Insights

https://pagespeed.web.dev/

Os resultados dessas ferramentas devem
ser interpretados considerando o contexto
e as características do projeto.

---

## 52. Limitações atuais

As limitações conhecidas incluem:

- Hospedagem em subdiretório do GitHub Pages.
- Limitação do robots.txt na raiz do domínio.
- Ausência de domínio próprio no endereço atual.
- Ausência de lastmod no sitemap.
- Ausência de datas específicas no Open Graph.
- Validação editorial ainda parcial.
- Conteúdo HTML armazenado em strings JSON.
- Ausência de sanitização para HTML não confiável.
- Necessidade de validação remota do novo CI/CD.
- Necessidade de reconfirmação dos dados cadastrais.
- Dependência de acesso autorizado às plataformas
  para confirmar indicadores e configurações.

Essas limitações não devem ser confundidas
com falhas comprovadas de indexação.

---

## 53. Evoluções futuras

Possibilidades de evolução:

- Migração para domínio próprio.
- Separação do conteúdo HTML dos metadados JSON.
- Ampliação das validações editoriais.
- Validação automatizada de textos alternativos.
- Inclusão de lastmod baseado em revisões reais.
- Metadados adicionais para artigos.
- Monitoramento de links quebrados.
- Auditorias automatizadas de acessibilidade.
- Ampliação dos testes entre navegadores.
- Monitoramento de Core Web Vitals.
- Relatórios periódicos de desempenho orgânico.
- Proteção da branch main com testes obrigatórios.
- Revisão contínua da segurança do pipeline.

As evoluções devem ser planejadas
e implementadas conforme sua prioridade.

---

## 54. Documentação complementar

- [README principal](../README.md)
- [Guia do Blog](../blog/README.md)
- [Arquitetura React](REACT-ARCHITECTURE.md)
- [Padrão Editorial](BLOG-ARTICLE-STANDARD.md)
- [Estratégia de Testes](TESTING-STRATEGY.md)
- [Design System](DESIGN-SYSTEM.md)
- [Analytics e Performance](ANALYTICS-PERFORMANCE.md)

---

## 55. Registro histórico da revisão

### Janeiro de 2027

Durante a evolução do Blog v2.0:

- A geração de artigos foi automatizada.
- A validação de slugs foi implementada.
- A política de indexação foi centralizada.
- O Blog recebeu funcionalidades editoriais.
- Os testes de paginação foram corrigidos.
- A documentação técnica foi ampliada.
- Um texto alternativo provisório foi corrigido.
- A auditoria de dependências retornou
  zero vulnerabilidades conhecidas.
- A suíte registrou 87 testes aprovados.
- O pipeline CI/CD foi atualizado para
  incorporar os testes automatizados.

Na revisão do sitemap foram identificadas
dez URLs indexáveis:

| Tipo | Quantidade |
|---|---:|
| Home | 1 |
| Página principal do Blog | 1 |
| Artigos | 2 |
| Categorias com conteúdo | 2 |
| Central de ferramentas | 1 |
| Geradores de documentos | 3 |
| Total | 10 |

Esses números representam um registro histórico
e serão alterados conforme o projeto evoluir.

---

## 56. Pendências de conferência externa

Devem ser verificadas pelo responsável autorizado:

- Dados atuais do Google Perfil da Empresa.
- Opções de pagamento cadastradas.
- Informações de acessibilidade e estacionamento.
- Configuração atual do Search Console.
- Processamento do sitemap público.
- Estado real de indexação das páginas.
- Recebimento dos eventos do Google Analytics.
- Funcionamento do workflow remoto.
- Resultado da publicação do Blog v2.0.

Nenhuma alteração em contas externas
é comprovada exclusivamente por este documento.

A conferência técnica do repositório
não substitui a validação das plataformas.

---

## 57. Considerações finais

A estratégia de SEO da Coguis Informática
é parte integrante da arquitetura do projeto.

O objetivo é construir uma presença digital
sustentável, organizada e tecnicamente responsável.

A combinação entre conteúdo relevante,
acessibilidade, automação, testes, desempenho
e consistência empresarial contribui para
a evolução contínua do site.

A documentação deve acompanhar as mudanças
reais da aplicação e dos processos operacionais.

---

**Coguis Informática**

*Tecnologia que vai até você.*

Documentação técnica oficial — SEO e Presença Digital v2.0.
