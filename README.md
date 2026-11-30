# Metalúrgica Digital — IHM Web (Client-Side)

Interface Homem-Máquina (IHM) desenvolvida em HTML5, CSS3 puro e JavaScript Vanilla para monitoramento preditivo de células robotizadas de solda, prensa hidráulica e cabine de pintura.

## Arquitetura do Projeto

- `index.html`: estrutura semântica HTML5 com landmarks (`aside`, `header`, `nav`, `main`, `section`, `article`, `footer`) e 4 visões integradas sem rotas cegas.
- `style.css`: design autoral com navegação lateral (sidebar), CSS Grid/Flexbox nativos, variáveis CSS para tema claro/escuro e ergonomia adaptativa por persona.
- `script.js`: modelo de dados JSON estático com 6 ativos industriais, filtros combinados, validação em tempo real, sanitização contra XSS e persistência via `localStorage`.

## Telas e Funcionalidades

1. **Monitoramento:** banner de alerta crítico ativo, KPIs (OEE, Ok, Atenção, Falha), painel analítico por setor (perfil Engenheiro), filtros combinados (texto, setor e estado) e estado vazio com redefinição.
2. **Detalhe do Ativo:** telemetria (temperatura, corrente, ciclos e vibração), tabela semântica de especificações técnicas, histórico cronológico de eventos e atalho para abrir OS.
3. **Ordem de Serviço (OS):** validação em tempo real (campos obrigatórios, formato de e-mail, telefone >= 10 dígitos e diagnóstico >= 15 caracteres), salvamento/recuperação de rascunho local e listagem persistida de OS.
4. **Comunicados & Decisões:** mural categorizado (*Engenharia*, *Segurança NR-12*, *Passagem de Turno*) com formulário de publicação e filtro por categoria.

## Como Executar

Basta abrir o arquivo `index.html` diretamente em qualquer navegador moderno ou utilizar a extensão **Live Server** no VS Code. Não há dependências externas nem back-end.

## Decisões de Acessibilidade (WCAG 2.1) e Segurança

- **Navegação por teclado e foco:** link "Pular para o conteúdo principal", foco visível com `:focus-visible`, gerenciamento de foco ao trocar de tela e respeito a `prefers-reduced-motion`.
- **Contraste e ergonomia:** contraste AA tanto no tema claro quanto no escuro; alvos de toque mínimos de 44px (Desktop) e ampliados para 52px no modo Técnico (Tablet).
- **Semântica e leitores de tela:** hierarquia de títulos (`h1` -> `h2` -> `h3`), labels associados (`for`/`id`), `aria-live="polite"`, `aria-pressed`, `aria-current="page"` e tabela técnica com `caption` e `scope`.
- **Prevenção a XSS:** toda entrada do usuário passa por sanitização (`sanitizarTexto`) e é inserida no DOM exclusivamente via `textContent`.
