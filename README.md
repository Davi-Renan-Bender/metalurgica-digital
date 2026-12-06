# Metalúrgica Digital — IHM Web

Interface Homem-Máquina (IHM) desenvolvida como projeto da unidade curricular Codificação para Front-End do SENAI.

O sistema simula o monitoramento de equipamentos industriais, o registro de Ordens de Serviço e a comunicação entre Engenharia e Manutenção.

## 1. Tecnologias utilizadas

- HTML5 semântico
- CSS3
- JavaScript Vanilla
- Arrays e objetos JavaScript para os dados estáticos
- localStorage para persistência no navegador
- Lucide para os ícones, carregado por CDN

O projeto funciona exclusivamente no lado do cliente (client-side), sem back-end, API ou banco de dados externo.

## 2. Estrutura dos arquivos

```text
metalurgica-digital/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── robo.svg
```

### Responsabilidade dos arquivos

- `index.html`: estrutura das quatro telas, formulários e elementos semânticos.
- `style.css`: identidade visual, layout, responsividade e acessibilidade.
- `script.js`: dados dos equipamentos, filtragem, navegação, validações e persistência.
- `robo.svg`: ilustração utilizada na identificação visual dos equipamentos.
- `.gitignore`: impede o versionamento de arquivos locais e credenciais.

## 3. Arquitetura e funcionamento

Os equipamentos são representados por um array de objetos JavaScript.

Cada equipamento possui identificador, nome, setor, estado operacional, indicadores OEE, telemetria, ficha técnica e histórico de eventos.

Os dados dos equipamentos são estáticos e ficam definidos no código.

As Ordens de Serviço e os comunicados publicados são armazenados no localStorage do navegador.

O rascunho da Ordem de Serviço também é salvo localmente e recuperado automaticamente durante a inicialização da aplicação.

**Limitação:** os dados armazenados no localStorage pertencem ao navegador e ao dispositivo utilizado. Não existe sincronização entre usuários ou dispositivos.

## 4. Telas e funcionalidades

### 4.1. Monitoramento

- Banner de alerta crítico.
- Indicadores OEE, Ok, Atenção e Falha.
- Busca por código ou nome do equipamento.
- Filtros combinados por setor e estado operacional.
- Grade de equipamentos monitorados.
- Mensagem de estado vazio e redefinição dos filtros.
- Painel analítico por setor para o perfil de Engenharia.

### 4.2. Detalhe do ativo

- Identificação do equipamento.
- Indicador de estado operacional.
- Telemetria de temperatura, corrente, ciclos e vibração.
- Tabela de especificações técnicas.
- Histórico de eventos e alertas.
- Ação para abertura de Ordem de Serviço.

### 4.3. Ordem de Serviço

- Seleção de equipamento e prioridade.
- Cadastro dos dados do solicitante.
- Validação de campos obrigatórios.
- Verificação de e-mail.
- Verificação de telefone com pelo menos 10 dígitos.
- Diagnóstico técnico com pelo menos 15 caracteres.
- Atualização da validação durante a edição.
- Salvamento e recuperação automática de rascunhos.
- Listagem e remoção de Ordens de Serviço.

### 4.4. Comunicados e decisões

- Mural de diretrizes operacionais.
- Publicação de novos comunicados.
- Categorias Engenharia, Segurança NR-12 e Passagem de Turno.
- Filtro por categoria.
- Persistência local e remoção de comunicados.

## 5. Perfis operacionais

A interface possui dois perfis de utilização:

**Técnico de Manutenção**

- Direcionado ao uso em tablets industriais.
- Prioriza alertas e acesso às Ordens de Serviço.
- Alvos de toque configurados com 52 px de altura mínima.

**Engenheiro de Produção**

- Direcionado ao uso em desktops e notebooks.
- Prioriza os indicadores analíticos e as decisões operacionais.
- Alvos de toque configurados com 44 px de altura mínima.

## 6. Responsividade

O layout utiliza CSS Grid, Flexbox e media queries para adaptar a interface a smartphones, tablets e desktops.

A navegação é feita entre quatro telas integradas, sem necessidade de rotas ou servidor de aplicação.

## 7. Como executar

1. Clone ou baixe este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Execute o arquivo `index.html` utilizando a extensão Live Server.
4. A aplicação será aberta no navegador.

Não é necessário instalar dependências por meio de npm.

A biblioteca Lucide é carregada por CDN, portanto o carregamento de seus ícones depende de conexão com a internet.

## 8. Acessibilidade — WCAG 2.1

Foram adotadas as seguintes práticas:

- HTML5 semântico com header, nav, main, section, article e footer.
- Hierarquia de títulos nas quatro telas.
- Labels associados aos campos por meio de `for` e `id`.
- Link para pular diretamente ao conteúdo principal.
- Indicadores visuais de foco com `:focus-visible`.
- Atributos ARIA para estados e anúncios dinâmicos.
- Áreas de toque mínimas de 44 px e ampliadas para 52 px no perfil Técnico.
- Respeito à preferência `prefers-reduced-motion`.
- Contraste reforçado entre textos e superfícies da interface.

O tema implementado atualmente é claro. O projeto não possui alternância entre tema claro e escuro.

## 9. Segurança da informação

- Os textos fornecidos pelos usuários passam pela função `sanitizarTexto`.
- Os dados são inseridos no DOM por meio de `textContent`, evitando interpretar entradas como HTML.
- Os dados recuperados do localStorage passam por tratamento antes de serem utilizados.
- Não devem ser armazenadas credenciais ou informações secretas no código client-side.

Como não existe back-end, os dados locais representam uma simulação operacional, e não um sistema de produção.

## 10. Objetivo do projeto

Reconstruir uma interface industrial legada utilizando tecnologias modernas de front-end, priorizando organização do código, acessibilidade, responsividade, experiência do usuário e controle de versão.
