(() => {
  "use strict";

  /* =========================================================
     1. DADOS PADRÃO DA PLANTA (FALLBACK AUTOSSUFICIENTE)
     ========================================================= */
  const DADOS_PADRAO = Object.freeze({
    ATIVOS_PLANTA: [
      {
        id: "R-01",
        nome: "Robô de Solda KUKA KR 210",
        setor: "Célula de Solda A",
        estado: "Falha",
        oee: 41.2,
        imagem: "assets/robo.svg",
        diagnostico:
          "Sobreaquecimento no servomotor do eixo J3 (92 °C) e pico de corrente acima do limite nominal. Intertravamento de segurança acionado.",
        telemetria: {
          temperatura: {
            valor: 92,
            unidade: "°C",
            limite: 90,
            faixa: "Nominal: 45–75 °C • Limite crítico: 90 °C",
          },
          corrente: {
            valor: 41.8,
            unidade: "A",
            limite: 42,
            faixa: "Nominal: 18–34 A • Disparo térmico: 42 A",
          },
          ciclos: {
            valor: 148920,
            unidade: "ciclos",
            limite: 150000,
            faixa: "Preventiva obrigatória a cada 150.000 ciclos",
          },
          vibracao: {
            valor: 7.4,
            unidade: "mm/s",
            limite: 7.5,
            faixa: "ISO 10816 • Alerta > 4,5 mm/s • Crítico > 7,5 mm/s",
          },
        },
        fichaTecnica: {
          Fabricante: "KUKA Robotics",
          Modelo: "KR 210 R2700-2",
          "Capacidade de Carga": "210 kg",
          "Alcance Máximo": "2.696 mm",
          Controlador: "KR C5 • Firmware 8.7",
          "Última Preventiva": "18/10/2026",
        },
        historico: [
          {
            data: "01/12/2026 18:42",
            nivel: "Falha",
            descricao:
              "Bloqueio automático por sobretemperatura no eixo J3 (92 °C).",
          },
          {
            data: "01/12/2026 16:15",
            nivel: "Atenção",
            descricao:
              "Vibração mecânica elevou para 6,1 mm/s durante solda contínua.",
          },
          {
            data: "30/11/2026 22:00",
            nivel: "Ok",
            descricao: "Calibração de ponto TCP validada na passagem de turno.",
          },
        ],
      },
      {
        id: "R-02",
        nome: "Robô de Solda FANUC M-900iB",
        setor: "Célula de Solda A",
        estado: "Ok",
        oee: 91.8,
        imagem: "assets/robo.svg",
        diagnostico:
          "Operação estável dentro da janela térmica e de corrente. Cadência de soldagem em 98% da meta do turno.",
        telemetria: {
          temperatura: {
            valor: 58,
            unidade: "°C",
            limite: 90,
            faixa: "Nominal: 45–75 °C • Limite crítico: 90 °C",
          },
          corrente: {
            valor: 26.4,
            unidade: "A",
            limite: 42,
            faixa: "Nominal: 18–34 A • Disparo térmico: 42 A",
          },
          ciclos: {
            valor: 82450,
            unidade: "ciclos",
            limite: 150000,
            faixa: "Preventiva obrigatória a cada 150.000 ciclos",
          },
          vibracao: {
            valor: 2.1,
            unidade: "mm/s",
            limite: 7.5,
            faixa: "ISO 10816 • Alerta > 4,5 mm/s • Crítico > 7,5 mm/s",
          },
        },
        fichaTecnica: {
          Fabricante: "FANUC",
          Modelo: "M-900iB/280",
          "Capacidade de Carga": "280 kg",
          "Alcance Máximo": "2.655 mm",
          Controlador: "R-30iB Plus",
          "Última Preventiva": "12/11/2026",
        },
        historico: [
          {
            data: "01/12/2026 14:00",
            nivel: "Ok",
            descricao: "Inspeção de rotina do bico de solda aprovada.",
          },
          {
            data: "29/11/2026 09:30",
            nivel: "Ok",
            descricao: "Lubrificação programada dos redutores concluída.",
          },
        ],
      },
      {
        id: "R-03",
        nome: "Robô Manipulador ABB IRB 6700",
        setor: "Célula de Solda B",
        estado: "Atenção",
        oee: 78.5,
        imagem: "assets/robo.svg",
        diagnostico:
          "Desvio leve de vibração no punho e contador de ciclos atingindo 88% do intervalo de manutenção preventiva.",
        telemetria: {
          temperatura: {
            valor: 73,
            unidade: "°C",
            limite: 90,
            faixa: "Nominal: 45–75 °C • Limite crítico: 90 °C",
          },
          corrente: {
            valor: 31.2,
            unidade: "A",
            limite: 40,
            faixa: "Nominal: 16–32 A • Disparo térmico: 40 A",
          },
          ciclos: {
            valor: 132400,
            unidade: "ciclos",
            limite: 150000,
            faixa: "Preventiva obrigatória a cada 150.000 ciclos",
          },
          vibracao: {
            valor: 5.3,
            unidade: "mm/s",
            limite: 7.5,
            faixa: "ISO 10816 • Alerta > 4,5 mm/s • Crítico > 7,5 mm/s",
          },
        },
        fichaTecnica: {
          Fabricante: "ABB Robotics",
          Modelo: "IRB 6700-200/2.60",
          "Capacidade de Carga": "200 kg",
          "Alcance Máximo": "2.600 mm",
          Controlador: "OmniCore V250XT",
          "Última Preventiva": "25/09/2026",
        },
        historico: [
          {
            data: "01/12/2026 17:20",
            nivel: "Atenção",
            descricao:
              "Sensor piezoelétrico registrou pico intermitente de 5,3 mm/s.",
          },
          {
            data: "28/11/2026 11:10",
            nivel: "Ok",
            descricao: "Reaperto de base e verificação de cortina de luz NR-12.",
          },
        ],
      },
      {
        id: "P-04",
        nome: "Prensa Hidráulica Schuler 800T",
        setor: "Estamparia",
        estado: "Atenção",
        oee: 74.6,
        imagem: "assets/robo.svg",
        diagnostico:
          "Temperatura do óleo hidráulico próxima do limite superior (76 °C). Recomenda-se inspeção do trocador de calor no próximo intervalo.",
        telemetria: {
          temperatura: {
            valor: 76,
            unidade: "°C",
            limite: 85,
            faixa: "Nominal: 40–68 °C • Limite crítico: 85 °C",
          },
          corrente: {
            valor: 112.5,
            unidade: "A",
            limite: 140,
            faixa: "Nominal: 75–115 A • Sobrecarga: 140 A",
          },
          ciclos: {
            valor: 94100,
            unidade: "ciclos",
            limite: 120000,
            faixa: "Revisão de vedações a cada 120.000 golpes",
          },
          vibracao: {
            valor: 4.8,
            unidade: "mm/s",
            limite: 8.0,
            faixa: "ISO 10816 • Alerta > 4,5 mm/s • Crítico > 8,0 mm/s",
          },
        },
        fichaTecnica: {
          Fabricante: "Schuler Pressen",
          Modelo: "HPD 800-3200",
          "Força Nominal": "800 toneladas",
          "Mesa Útil": "3.200 × 1.800 mm",
          Segurança: "Cortina óptica Cat. 4 • NR-12",
          "Última Preventiva": "04/11/2026",
        },
        historico: [
          {
            data: "01/12/2026 18:05",
            nivel: "Atenção",
            descricao:
              "Elevação gradual da temperatura do reservatório hidráulico.",
          },
          {
            data: "27/11/2026 15:40",
            nivel: "Ok",
            descricao: "Troca de estampa e validação de paralelismo concluída.",
          },
        ],
      },
      {
        id: "C-05",
        nome: "Cabine de Pintura Eletrostática Nordson",
        setor: "Pintura",
        estado: "Ok",
        oee: 89.4,
        imagem: "assets/robo.svg",
        diagnostico:
          "Pressão diferencial, exaustão e vazão eletrostática nominais. Sem desvios registrados no turno.",
        telemetria: {
          temperatura: {
            valor: 46,
            unidade: "°C",
            limite: 70,
            faixa: "Nominal: 35–55 °C • Limite crítico: 70 °C",
          },
          corrente: {
            valor: 19.2,
            unidade: "A",
            limite: 32,
            faixa: "Nominal: 14–24 A • Limite crítico: 32 A",
          },
          ciclos: {
            valor: 41280,
            unidade: "ciclos",
            limite: 100000,
            faixa: "Troca de filtros absolutos a cada 100.000 ciclos",
          },
          vibracao: {
            valor: 1.6,
            unidade: "mm/s",
            limite: 6.0,
            faixa: "Exaustores • Alerta > 3,8 mm/s • Crítico > 6,0 mm/s",
          },
        },
        fichaTecnica: {
          Fabricante: "Nordson Industrial",
          Modelo: "ColorMax 3",
          "Tensão Eletrostática": "0–100 kV",
          "Vazão de Exaustão": "18.500 m³/h",
          "Recuperação de Pó": "Ciclone + Pós-filtro 99,4%",
          "Última Preventiva": "21/11/2026",
        },
        historico: [
          {
            data: "01/12/2026 13:30",
            nivel: "Ok",
            descricao: "Teste de aterramento das gancheiras aprovado (< 1 MΩ).",
          },
        ],
      },
      {
        id: "R-06",
        nome: "Robô de Paletização Yaskawa Motoman",
        setor: "Estamparia",
        estado: "Ok",
        oee: 94.1,
        imagem: "assets/robo.svg",
        diagnostico:
          "Sincronizado com esteira de saída da estamparia. Todos os sensores dentro da faixa nominal.",
        telemetria: {
          temperatura: {
            valor: 52,
            unidade: "°C",
            limite: 85,
            faixa: "Nominal: 40–70 °C • Limite crítico: 85 °C",
          },
          corrente: {
            valor: 21.5,
            unidade: "A",
            limite: 38,
            faixa: "Nominal: 15–30 A • Disparo térmico: 38 A",
          },
          ciclos: {
            valor: 64310,
            unidade: "ciclos",
            limite: 150000,
            faixa: "Preventiva obrigatória a cada 150.000 ciclos",
          },
          vibracao: {
            valor: 1.9,
            unidade: "mm/s",
            limite: 7.0,
            faixa: "ISO 10816 • Alerta > 4,2 mm/s • Crítico > 7,0 mm/s",
          },
        },
        fichaTecnica: {
          Fabricante: "Yaskawa Motoman",
          Modelo: "MPL300II",
          "Capacidade de Carga": "300 kg",
          "Alcance Máximo": "3.159 mm",
          Controlador: "YRC1000",
          "Última Preventiva": "15/11/2026",
        },
        historico: [
          {
            data: "01/12/2026 15:10",
            nivel: "Ok",
            descricao: "Checagem das ventosas pneumáticas sem vazamentos.",
          },
        ],
      },
    ],
    OS_INICIAIS: [
      {
        protocolo: "OS-2026-001",
        equipamentoId: "R-01",
        equipamentoNome: "Robô de Solda KUKA KR 210",
        prioridade: "Crítica",
        nome: "Carlos Eduardo Silva",
        email: "carlos.silva@metalurgica.ind.br",
        telefone: "(49) 99988-7766",
        diagnostico:
          "Alarme térmico recorrente no eixo J3 durante ciclo de solda pesada; verificar ventilação do driver e freio eletromagnético.",
        criadaEm: "01/12/2026 18:45",
      },
      {
        protocolo: "OS-2026-002",
        equipamentoId: "P-04",
        equipamentoNome: "Prensa Hidráulica Schuler 800T",
        prioridade: "Alta",
        nome: "Fernanda Almeida",
        email: "fernanda.almeida@metalurgica.ind.br",
        telefone: "(49) 99812-3344",
        diagnostico:
          "Temperatura do óleo subindo acima de 75 °C no segundo turno; agendar limpeza do trocador de calor.",
        criadaEm: "01/12/2026 18:10",
      },
    ],
    COMUNICADOS_INICIAIS: [
      {
        id: "COM-2026-01",
        titulo: "Bloqueio LOTO obrigatório na manutenção da Célula de Solda A",
        categoria: "Segurança NR-12",
        autor: "SESMT • Eng. Rafael Nogueira",
        mensagem:
          "Qualquer acesso ao perímetro do robô R-01 exige travamento individual com cadeado LOTO no seccionador principal e teste de energia zero.",
        data: "01/12/2026 18:48",
      },
      {
        id: "COM-2026-02",
        titulo: "Redistribuição de carga para Célula B até liberação do R-01",
        categoria: "Engenharia",
        autor: "Eng. Mariana Costa",
        mensagem:
          "Enquanto o R-01 permanece em intervenção corretiva, priorizar lotes críticos no R-02 e monitorar vibração do R-03 a cada 60 minutos.",
        data: "01/12/2026 18:52",
      },
      {
        id: "COM-2026-03",
        titulo: "Passagem de turno 01 → 02: prensa P-04 sob monitoramento térmico",
        categoria: "Passagem de Turno",
        autor: "Líder de Produção • Marcos Tavares",
        mensagem:
          "Prensa P-04 operando com redução de 10% na cadência para manter óleo abaixo de 78 °C até a parada programada da madrugada.",
        data: "01/12/2026 17:55",
      },
    ],
  });

  function carregarDadosIniciais() {
    const origem = window.IHM_DADOS;
    return {
      ativos:
        Array.isArray(origem?.ATIVOS_PLANTA) && origem.ATIVOS_PLANTA.length > 0
          ? origem.ATIVOS_PLANTA
          : DADOS_PADRAO.ATIVOS_PLANTA,
      osIniciais: Array.isArray(origem?.OS_INICIAIS)
        ? origem.OS_INICIAIS
        : DADOS_PADRAO.OS_INICIAIS,
      comunicadosIniciais: Array.isArray(origem?.COMUNICADOS_INICIAIS)
        ? origem.COMUNICADOS_INICIAIS
        : DADOS_PADRAO.COMUNICADOS_INICIAIS,
    };
  }

  const {
    ativos: ATIVOS_PLANTA,
    osIniciais: OS_INICIAIS,
    comunicadosIniciais: COMUNICADOS_INICIAIS,
  } = carregarDadosIniciais();

  /* =========================================================
     2. CONSTANTES E CONFIGURAÇÕES
     ========================================================= */
  const CHAVES_STORAGE = Object.freeze({
    perfil: "ihm_metalurgica_perfil",
    tema: "ihm_metalurgica_tema",
    rascunhoOs: "ihm_metalurgica_rascunho_os",
    listaOs: "ihm_metalurgica_ordens_servico",
    comunicados: "ihm_metalurgica_comunicados",
  });

  const TITULOS_TELAS = Object.freeze({
    monitoramento: "Monitoramento | Metalúrgica Digital IHM",
    detalhe: "Detalhe do Ativo | Metalúrgica Digital IHM",
    "ordem-servico": "Ordem de Serviço | Metalúrgica Digital IHM",
    comunicados: "Comunicados e Decisões | Metalúrgica Digital IHM",
  });

  const SENSORES_TELEMETRIA = Object.freeze([
    { chave: "temperatura", titulo: "Temperatura" },
    { chave: "corrente", titulo: "Corrente Elétrica" },
    { chave: "ciclos", titulo: "Contador de Ciclos" },
    { chave: "vibracao", titulo: "Vibração Mecânica" },
  ]);

  const PRIORIDADES_VALIDAS = new Set(["Crítica", "Alta", "Média", "Baixa"]);
  const CATEGORIAS_VALIDAS = new Set([
    "Engenharia",
    "Segurança NR-12",
    "Passagem de Turno",
  ]);
  const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const IMAGEM_PADRAO_ATIVO = "assets/robo.svg";

  const ATIVOS_POR_ID = new Map(
    ATIVOS_PLANTA.map((ativo) => [ativo.id, ativo]),
  );

  /* =========================================================
     3. UTILITÁRIOS (ANTI-XSS, FORMATAÇÃO, DOM E STORAGE)
     ========================================================= */
  function clonar(dado) {
    if (typeof structuredClone === "function") return structuredClone(dado);
    return JSON.parse(JSON.stringify(dado));
  }

  // Sanitiza entradas antes de salvar ou renderizar (sempre combinado com textContent)
  function sanitizarTexto(valor) {
    return String(valor ?? "")
      .replace(/[<>]/g, "")
      .replace(/javascript:/gi, "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function normalizarBusca(texto) {
    return String(texto ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR")
      .trim();
  }

  function formatarTelefoneBr(valor) {
    const digitos = String(valor ?? "")
      .replace(/\D/g, "")
      .slice(0, 11);
    if (digitos.length <= 2) return digitos;
    if (digitos.length <= 6) {
      return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
    }
    if (digitos.length <= 10) {
      return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
    }
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  }

  function formatarDataHoraAtual() {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  }

  function formatarHoraAtual() {
    return new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  }

  function slugEstado(estado) {
    if (estado === "Ok") return "ok";
    if (estado === "Atenção") return "atencao";
    return "falha";
  }

  function classeOee(oee) {
    if (oee >= 85) return "ok";
    if (oee >= 70) return "atencao";
    return "falha";
  }

  function obterPrioridadeSugerida(estado) {
    if (estado === "Falha") return "Crítica";
    if (estado === "Atenção") return "Alta";
    return "Baixa";
  }

  function normalizarTema(valor) {
    return valor === "dark" || valor === "escuro" ? "dark" : "claro";
  }

  function criarElemento(tag, opcoes = {}) {
    const el = document.createElement(tag);
    if (opcoes.classe) el.className = opcoes.classe;
    if (opcoes.texto !== undefined) el.textContent = opcoes.texto;
    if (opcoes.tipo) el.type = opcoes.tipo;
    if (opcoes.valor !== undefined) el.value = opcoes.valor;
    if (opcoes.atributos) {
      Object.entries(opcoes.atributos).forEach(([k, v]) => {
        el.setAttribute(k, String(v));
      });
    }
    if (opcoes.dataset) {
      Object.entries(opcoes.dataset).forEach(([k, v]) => {
        el.dataset[k] = String(v);
      });
    }
    if (opcoes.filhos) el.append(...opcoes.filhos);
    return el;
  }

  function sanitizarItemOs(item) {
    if (!item || typeof item !== "object") return null;
    const protocolo = sanitizarTexto(item.protocolo);
    const equipamentoId = sanitizarTexto(item.equipamentoId);
    const diagnostico = sanitizarTexto(item.diagnostico);
    if (!protocolo || !equipamentoId || !diagnostico) return null;

    const prioridade = PRIORIDADES_VALIDAS.has(item.prioridade)
      ? item.prioridade
      : "Média";

    return {
      protocolo,
      equipamentoId,
      equipamentoNome:
        sanitizarTexto(item.equipamentoNome) ||
        ATIVOS_POR_ID.get(equipamentoId)?.nome ||
        "Equipamento Industrial",
      prioridade,
      nome: sanitizarTexto(item.nome) || "Não informado",
      email: sanitizarTexto(item.email) || "Não informado",
      telefone: sanitizarTexto(item.telefone) || "Não informado",
      diagnostico,
      criadaEm: sanitizarTexto(item.criadaEm) || formatarDataHoraAtual(),
    };
  }

  function sanitizarItemComunicado(item) {
    if (!item || typeof item !== "object") return null;
    const titulo = sanitizarTexto(item.titulo);
    const mensagem = sanitizarTexto(item.mensagem);
    if (!titulo || !mensagem) return null;

    const categoria = CATEGORIAS_VALIDAS.has(item.categoria)
      ? item.categoria
      : "Engenharia";

    return {
      id: sanitizarTexto(item.id) || `COM-${Date.now()}`,
      titulo,
      categoria,
      autor: sanitizarTexto(item.autor) || "Coordenação Operacional",
      mensagem,
      data: sanitizarTexto(item.data) || formatarDataHoraAtual(),
    };
  }

  const Storage = {
    ler(chave, padrao, validador) {
      try {
        const bruto = window.localStorage.getItem(chave);
        if (bruto === null) return clonar(padrao);
        const convertido = JSON.parse(bruto);
        if (validador && !validador(convertido)) return clonar(padrao);
        return convertido;
      } catch {
        return clonar(padrao);
      }
    },
    lerListaSanitizada(chave, padrao, sanitizadorItem) {
      const lista = this.ler(chave, null, Array.isArray);
      const origem = lista ?? padrao;
      return origem.map(sanitizadorItem).filter(Boolean);
    },
    salvar(chave, valor) {
      try {
        window.localStorage.setItem(chave, JSON.stringify(valor));
        return true;
      } catch {
        return false;
      }
    },
    remover(chave) {
      try {
        window.localStorage.removeItem(chave);
        return true;
      } catch {
        return false;
      }
    },
  };

  /* =========================================================
     4. ESTADO DA APLICAÇÃO E MAPEAMENTO DO DOM
     ========================================================= */
  const estado = {
    telaAtual: "monitoramento",
    temaAtual: "claro",
    filtroEstado: "todos",
    filtroCategoria: "todas",
    ativoSelecionadoId: ATIVOS_PLANTA[0]?.id ?? "",
    ativoCriticoAtualId: null,
    ordensServico: [],
    comunicados: [],
    toastTimerId: null,
    relogioTimerId: null,
  };

  let dom = {};

  function mapearDom() {
    const $ = (seletor) => document.querySelector(seletor);
    const $$ = (seletor) => Array.from(document.querySelectorAll(seletor));

    return {
      metaThemeColor: $('meta[name="theme-color"]'),
      telas: {
        monitoramento: $("#tela-monitoramento"),
        detalhe: $("#tela-detalhe"),
        "ordem-servico": $("#tela-ordem-servico"),
        comunicados: $("#tela-comunicados"),
      },
      botoesNav: $$("[data-tela]"),
      linksTela: $$("[data-ir-tela]"),
      conteudoPrincipal: $("#conteudo-principal"),
      relogio: $("#relogio-local"),
      toast: $("#toast-aviso"),

      btnTecnico: $("#btn-perfil-tecnico"),
      btnEngenheiro: $("#btn-perfil-engenheiro"),
      btnAlternarTema: $("#btn-alternar-tema"),
      iconeTema: $("#icone-tema"),
      rotuloTema: $("#rotulo-tema"),
      perfilIcone: $("#perfil-icone"),
      perfilTitulo: $("#perfil-titulo"),
      perfilDescricao: $("#perfil-descricao"),

      navFalhas: $("#nav-qtd-falhas"),
      navOs: $("#nav-qtd-os"),
      navComunicados: $("#nav-qtd-comunicados"),

      bannerCritico: $("#banner-critico"),
      tituloAlertaCritico: $("#titulo-alerta-critico"),
      textoQtdCriticos: $("#texto-qtd-criticos"),
      ativoCriticoNome: $("#ativo-critico-nome"),
      ativoCriticoResumo: $("#ativo-critico-resumo"),
      btnInspecionarCritico: $("#btn-inspecionar-critico"),
      btnOsCritico: $("#btn-os-critico"),
      kpiOee: $("#kpi-oee"),
      kpiOk: $("#kpi-ok"),
      kpiTotal: $("#kpi-total"),
      kpiAtencao: $("#kpi-atencao"),
      kpiFalha: $("#kpi-falha"),
      gradeOeeSetores: $("#grade-oee-setores"),
      filtroBusca: $("#filtro-busca"),
      filtroSetor: $("#filtro-setor"),
      btnLimparFiltros: $("#btn-limpar-filtros"),
      btnRedefinirVazio: $("#btn-redefinir-vazio"),
      chipsEstado: $$("[data-estado]"),
      anuncioResultados: $("#anuncio-resultados"),
      gradeAtivos: $("#grade-ativos"),
      estadoVazio: $("#estado-vazio"),

      detalheCodigo: $("#detalhe-codigo"),
      detalheBadge: $("#detalhe-badge"),
      tituloDetalhe: $("#titulo-detalhe"),
      detalheSubtitulo: $("#detalhe-subtitulo"),
      seletorAtivoDetalhe: $("#seletor-ativo-detalhe"),
      btnDetalheAbrirOs: $("#btn-detalhe-abrir-os"),
      detalheDiagnostico: $("#detalhe-diagnostico"),
      visualAtivoCodigo: $("#visual-ativo-codigo"),
      visualAtivoOee: $("#visual-ativo-oee"),
      visualAtivoImagem: $("#visual-ativo-imagem"),
      visualAtivoLegenda: $("#visual-ativo-legenda"),
      gradeTelemetria: $("#grade-telemetria"),
      tabelaFichaTecnica: $("#tabela-ficha-tecnica"),
      listaHistorico: $("#lista-historico"),

      avisoRascunho: $("#aviso-rascunho"),
      btnDescartarRascunho: $("#btn-descartar-rascunho"),
      formOs: $("#form-os"),
      osEquipamento: $("#os-equipamento"),
      osPrioridade: $("#os-prioridade"),
      osNome: $("#os-nome"),
      osEmail: $("#os-email"),
      osTelefone: $("#os-telefone"),
      osDiagnostico: $("#os-diagnostico"),
      contadorDiagnostico: $("#contador-diagnostico"),
      btnSalvarRascunho: $("#btn-salvar-rascunho"),
      btnLimparOs: $("#btn-limpar-os"),
      listaOs: $("#lista-os"),
      resumoQtdOs: $("#resumo-qtd-os"),

      formComunicado: $("#form-comunicado"),
      comTitulo: $("#com-titulo"),
      comCategoria: $("#com-categoria"),
      comAutor: $("#com-autor"),
      comMensagem: $("#com-mensagem"),
      chipsCategoria: $$("[data-categoria]"),
      muralComunicados: $("#mural-comunicados"),
    };
  }

  function definirTexto(el, texto) {
    if (el) el.textContent = texto;
  }

  function exibirToast(mensagem) {
    if (!dom.toast) return;
    window.clearTimeout(estado.toastTimerId);
    dom.toast.hidden = false;
    dom.toast.textContent = "";

    // Força novo anúncio em leitores de tela quando mensagens se repetem
    window.requestAnimationFrame(() => {
      if (dom.toast) dom.toast.textContent = mensagem;
    });

    estado.toastTimerId = window.setTimeout(() => {
      if (dom.toast) dom.toast.hidden = true;
    }, 4000);
  }

  function atualizarGrupoChips(chips, atributo, valorSelecionado) {
    chips.forEach((chip) => {
      const ativo = chip.dataset[atributo] === valorSelecionado;
      chip.classList.toggle("esta-ativo", ativo);
      chip.setAttribute("aria-pressed", String(ativo));
    });
  }

  /* =========================================================
     5. NAVEGAÇÃO, PERFIL (PERSONAS) E TEMA CLARO / ESCURO
     ========================================================= */
  function navegarPara(nomeTela, opcoes = {}) {
    if (!dom.telas[nomeTela]) return;

    estado.telaAtual = nomeTela;

    Object.entries(dom.telas).forEach(([chave, secao]) => {
      if (secao) secao.hidden = chave !== nomeTela;
    });

    dom.botoesNav.forEach((btn) => {
      const ehAtual = btn.dataset.tela === nomeTela;
      btn.classList.toggle("esta-atual", ehAtual);
      if (ehAtual) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    document.title = TITULOS_TELAS[nomeTela] || document.title;

    if (nomeTela === "detalhe") {
      if (opcoes.ativoId && ATIVOS_POR_ID.has(opcoes.ativoId)) {
        estado.ativoSelecionadoId = opcoes.ativoId;
      }
      renderizarDetalheAtivo(estado.ativoSelecionadoId);
    }

    if (nomeTela === "ordem-servico" && opcoes.ativoId && dom.osEquipamento) {
      if (ATIVOS_POR_ID.has(opcoes.ativoId)) {
        dom.osEquipamento.value = opcoes.ativoId;
        validarCampoOs("equipamento");
      }
      if (
        opcoes.prioridade &&
        PRIORIDADES_VALIDAS.has(opcoes.prioridade) &&
        dom.osPrioridade
      ) {
        dom.osPrioridade.value = opcoes.prioridade;
        validarCampoOs("prioridade");
      }
    }

    dom.conteudoPrincipal?.focus({ preventScroll: true });
    const reduzirMovimento = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduzirMovimento ? "auto" : "smooth" });
  }

  function aplicarPerfil(perfil, persistir = true) {
    const ehTecnico = perfil !== "engenheiro";
    const perfilNormalizado = ehTecnico ? "tecnico" : "engenheiro";

    document.body.dataset.perfil = perfilNormalizado;

    if (dom.btnTecnico) {
      dom.btnTecnico.classList.toggle("esta-ativo", ehTecnico);
      dom.btnTecnico.setAttribute("aria-pressed", String(ehTecnico));
    }
    if (dom.btnEngenheiro) {
      dom.btnEngenheiro.classList.toggle("esta-ativo", !ehTecnico);
      dom.btnEngenheiro.setAttribute("aria-pressed", String(!ehTecnico));
    }

    definirTexto(dom.perfilIcone, ehTecnico ? "⚒" : "▥");
    definirTexto(
      dom.perfilTitulo,
      ehTecnico
        ? "Perfil: Técnico de Manutenção (Tablet Chão de Fábrica)"
        : "Perfil: Engenheiro de Produção (Sala de Controle • Desktop)",
    );
    definirTexto(
      dom.perfilDescricao,
      ehTecnico
        ? "Alvos de toque ampliados (52px), alerta crítico reforçado e acesso imediato à abertura de Ordem de Serviço."
        : "Visão analítica com comparativo de OEE por setor, filtros combinados e registro de diretrizes operacionais.",
    );

    if (persistir) Storage.salvar(CHAVES_STORAGE.perfil, perfilNormalizado);
  }

  function obterTemaInicial() {
    const salvo = Storage.ler(
      CHAVES_STORAGE.tema,
      null,
      (v) => typeof v === "string" && v.length > 0,
    );
    if (salvo) return normalizarTema(salvo);

    const prefereEscuro = window.matchMedia?.(
      "(prefers-color-scheme: dark)",
    ).matches;
    return prefereEscuro ? "dark" : "claro";
  }

  function aplicarTema(tema, persistir = true) {
    // Usa "dark" para coincidir exatamente com body[data-tema="dark"] no style.css
    const temaNormalizado = normalizarTema(tema);
    const ehEscuro = temaNormalizado === "dark";

    estado.temaAtual = temaNormalizado;
    document.body.dataset.tema = temaNormalizado;

    if (dom.btnAlternarTema) {
      dom.btnAlternarTema.setAttribute("aria-pressed", String(ehEscuro));
    }
    definirTexto(dom.iconeTema, ehEscuro ? "☀" : "☾");
    definirTexto(
      dom.rotuloTema,
      ehEscuro ? "Ativar modo claro" : "Ativar modo escuro",
    );

    if (dom.metaThemeColor) {
      dom.metaThemeColor.setAttribute(
        "content",
        ehEscuro ? "#0b1220" : "#0e1930",
      );
    }

    if (persistir) Storage.salvar(CHAVES_STORAGE.tema, temaNormalizado);
  }

  /* =========================================================
     6. TELA 1 — MONITORAMENTO, INDICADORES E FILTROS
     ========================================================= */
  function agruparPorSetor() {
    const mapa = new Map();
    ATIVOS_PLANTA.forEach((ativo) => {
      if (!mapa.has(ativo.setor)) mapa.set(ativo.setor, []);
      mapa.get(ativo.setor).push(ativo);
    });
    return mapa;
  }

  function popularSeletoresEquipamentos() {
    const setoresMap = agruparPorSetor();

    if (dom.filtroSetor) {
      const frag = document.createDocumentFragment();
      frag.append(
        criarElemento("option", {
          valor: "",
          texto: `Todos os setores (${setoresMap.size})`,
        }),
      );
      setoresMap.forEach((lista, setor) => {
        frag.append(
          criarElemento("option", {
            valor: setor,
            texto: `${setor} (${lista.length})`,
          }),
        );
      });
      dom.filtroSetor.replaceChildren(frag);
    }

    if (dom.seletorAtivoDetalhe) {
      const frag = document.createDocumentFragment();
      ATIVOS_PLANTA.forEach((ativo) => {
        frag.append(
          criarElemento("option", {
            valor: ativo.id,
            texto: `${ativo.id} — ${ativo.nome}`,
          }),
        );
      });
      dom.seletorAtivoDetalhe.replaceChildren(frag);
    }

    if (dom.osEquipamento) {
      const frag = document.createDocumentFragment();
      frag.append(
        criarElemento("option", {
          valor: "",
          texto: "Selecione o equipamento...",
        }),
      );
      ATIVOS_PLANTA.forEach((ativo) => {
        frag.append(
          criarElemento("option", {
            valor: ativo.id,
            texto: `${ativo.id} — ${ativo.nome} (${ativo.estado})`,
          }),
        );
      });
      dom.osEquipamento.replaceChildren(frag);
    }
  }

  function renderizarAnaliticoSetores() {
    if (!dom.gradeOeeSetores) return;
    const setoresMap = agruparPorSetor();
    const frag = document.createDocumentFragment();

    setoresMap.forEach((ativosSetor, setor) => {
      const soma = ativosSetor.reduce((acc, item) => acc + item.oee, 0);
      const media = ativosSetor.length > 0 ? soma / ativosSetor.length : 0;
      const percentualLimitado = Math.max(0, Math.min(100, media));
      const cor = classeOee(media);

      const preenchimento = criarElemento("div", {
        classe: `trilha-progresso__preenchimento trilha-progresso__preenchimento--${cor}`,
      });
      preenchimento.style.width = `${percentualLimitado}%`;

      frag.append(
        criarElemento("div", {
          classe: "barra-setor",
          filhos: [
            criarElemento("div", {
              classe: "barra-setor__topo",
              filhos: [
                criarElemento("span", { texto: setor }),
                criarElemento("span", { texto: `${media.toFixed(1)}%` }),
              ],
            }),
            criarElemento("div", {
              classe: "trilha-progresso",
              atributos: {
                role: "progressbar",
                "aria-label": `OEE médio do setor ${setor}`,
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": Math.round(percentualLimitado),
              },
              filhos: [preenchimento],
            }),
          ],
        }),
      );
    });

    dom.gradeOeeSetores.replaceChildren(frag);
  }

  function atualizarIndicadoresMonitoramento() {
    const total = ATIVOS_PLANTA.length;
    const ok = [];
    const atencao = [];
    const falhas = [];
    let somaOee = 0;

    ATIVOS_PLANTA.forEach((ativo) => {
      somaOee += ativo.oee;
      if (ativo.estado === "Ok") ok.push(ativo);
      else if (ativo.estado === "Atenção") atencao.push(ativo);
      else falhas.push(ativo);
    });

    const mediaOee = total > 0 ? somaOee / total : 0;

    definirTexto(dom.kpiOee, `${mediaOee.toFixed(1)}%`);
    definirTexto(dom.kpiOk, String(ok.length));
    definirTexto(dom.kpiTotal, `de ${total} ativos`);
    definirTexto(dom.kpiAtencao, String(atencao.length));
    definirTexto(dom.kpiFalha, String(falhas.length));
    definirTexto(dom.navFalhas, String(falhas.length));

    const haFalhas = falhas.length > 0;
    dom.bannerCritico?.classList.toggle("banner-critico--normal", !haFalhas);

    if (haFalhas) {
      // Prioriza o ativo em falha com menor OEE
      const principal = [...falhas].sort((a, b) => a.oee - b.oee)[0];
      estado.ativoCriticoAtualId = principal.id;
      definirTexto(dom.tituloAlertaCritico, "AÇÃO IMEDIATA NECESSÁRIA");
      definirTexto(
        dom.textoQtdCriticos,
        `${falhas.length} equipamento(s) em falha crítica`,
      );
      definirTexto(
        dom.ativoCriticoNome,
        `${principal.nome} (${principal.id}) — ${principal.setor}`,
      );
      definirTexto(dom.ativoCriticoResumo, principal.diagnostico);
    } else {
      estado.ativoCriticoAtualId = null;
      definirTexto(dom.tituloAlertaCritico, "OPERAÇÃO ESTÁVEL");
      definirTexto(dom.textoQtdCriticos, "0 falhas críticas ativas");
      definirTexto(
        dom.ativoCriticoNome,
        "Todos os equipamentos operando sem bloqueio crítico",
      );
      definirTexto(
        dom.ativoCriticoResumo,
        "Continue monitorando alertas preditivos na grade abaixo.",
      );
    }

    if (dom.btnInspecionarCritico) {
      dom.btnInspecionarCritico.disabled = !haFalhas;
    }
    if (dom.btnOsCritico) {
      dom.btnOsCritico.disabled = !haFalhas;
    }

    renderizarAnaliticoSetores();
  }

  function obterAtivosFiltrados() {
    const termo = normalizarBusca(dom.filtroBusca?.value);
    const setorSelecionado = dom.filtroSetor?.value ?? "";

    return ATIVOS_PLANTA.filter((ativo) => {
      const bateEstado =
        estado.filtroEstado === "todos" || ativo.estado === estado.filtroEstado;
      if (!bateEstado) return false;

      const bateSetor = !setorSelecionado || ativo.setor === setorSelecionado;
      if (!bateSetor) return false;

      if (!termo) return true;
      return [ativo.id, ativo.nome, ativo.setor, ativo.diagnostico].some(
        (campo) => normalizarBusca(campo).includes(termo),
      );
    });
  }

  function criarCartaoAtivo(ativo) {
    const slug = slugEstado(ativo.estado);
    const metricas = [
      [
        "Temp.",
        `${ativo.telemetria.temperatura.valor}${ativo.telemetria.temperatura.unidade}`,
      ],
      ["OEE", `${ativo.oee.toFixed(1)}%`],
      [
        "Vibração",
        `${ativo.telemetria.vibracao.valor} ${ativo.telemetria.vibracao.unidade}`,
      ],
    ].map(([rotulo, valor]) =>
      criarElemento("div", {
        classe: "mini-metrica",
        filhos: [
          criarElemento("span", { texto: rotulo }),
          criarElemento("strong", { texto: valor }),
        ],
      }),
    );

    const classeBtnOs =
      ativo.estado === "Falha"
        ? "btn btn--perigo btn--compacto"
        : "btn btn--primario btn--compacto";

    return criarElemento("article", {
      classe: `cartao-ativo cartao-ativo--${slug}`,
      filhos: [
        criarElemento("div", {
          classe: "cartao-ativo__topo",
          filhos: [
            criarElemento("span", { classe: "codigo-ativo", texto: ativo.id }),
            criarElemento("span", {
              classe: `badge-estado badge-estado--${slug}`,
              texto: ativo.estado,
            }),
          ],
        }),
        criarElemento("h3", { texto: ativo.nome }),
        criarElemento("p", {
          classe: "cartao-ativo__setor",
          texto: `Setor: ${ativo.setor}`,
        }),
        criarElemento("p", {
          classe: "cartao-ativo__resumo",
          texto: ativo.diagnostico,
        }),
        criarElemento("div", {
          classe: "cartao-ativo__metricas",
          filhos: metricas,
        }),
        criarElemento("div", {
          classe: "cartao-ativo__acoes",
          filhos: [
            criarElemento("button", {
              classe: "btn btn--secundario btn--compacto",
              tipo: "button",
              texto: "Ver Detalhes",
              dataset: { acaoAtivo: "detalhe", ativoId: ativo.id },
            }),
            criarElemento("button", {
              classe: classeBtnOs,
              tipo: "button",
              texto: "Abrir OS",
              dataset: { acaoAtivo: "os", ativoId: ativo.id },
            }),
          ],
        }),
      ],
    });
  }

  function renderizarGradeAtivos() {
    if (!dom.gradeAtivos) return;
    const filtrados = obterAtivosFiltrados();
    const frag = document.createDocumentFragment();
    filtrados.forEach((ativo) => frag.append(criarCartaoAtivo(ativo)));
    dom.gradeAtivos.replaceChildren(frag);

    const vazio = filtrados.length === 0;
    dom.gradeAtivos.hidden = vazio;
    if (dom.estadoVazio) dom.estadoVazio.hidden = !vazio;

    definirTexto(
      dom.anuncioResultados,
      vazio
        ? "Nenhum ativo encontrado para os filtros aplicados."
        : `Exibindo ${filtrados.length} de ${ATIVOS_PLANTA.length} ativos monitorados.`,
    );
  }

  function redefinirFiltros() {
    if (dom.filtroBusca) dom.filtroBusca.value = "";
    if (dom.filtroSetor) dom.filtroSetor.value = "";
    estado.filtroEstado = "todos";
    atualizarGrupoChips(dom.chipsEstado, "estado", "todos");
    renderizarGradeAtivos();
    dom.filtroBusca?.focus();
  }

  /* =========================================================
     7. TELA 2 — DETALHE DO ATIVO (GÊMEO DIGITAL E TELEMETRIA)
     ========================================================= */
  function renderizarDetalheAtivo(ativoId) {
    const ativo = ATIVOS_POR_ID.get(ativoId) || ATIVOS_PLANTA[0];
    if (!ativo) return;

    estado.ativoSelecionadoId = ativo.id;
    const slug = slugEstado(ativo.estado);
    const corOee = classeOee(ativo.oee);

    if (dom.seletorAtivoDetalhe) dom.seletorAtivoDetalhe.value = ativo.id;
    definirTexto(dom.detalheCodigo, ativo.id);

    if (dom.detalheBadge) {
      dom.detalheBadge.textContent = ativo.estado;
      dom.detalheBadge.className = `badge-estado badge-estado--${slug}`;
    }

    definirTexto(dom.tituloDetalhe, ativo.nome);
    definirTexto(
      dom.detalheSubtitulo,
      `Setor: ${ativo.setor} • OEE atual: ${ativo.oee.toFixed(1)}%`,
    );

    if (dom.btnDetalheAbrirOs) {
      dom.btnDetalheAbrirOs.className =
        ativo.estado === "Falha" ? "btn btn--perigo" : "btn btn--primario";
    }

    if (dom.detalheDiagnostico) {
      dom.detalheDiagnostico.textContent = `Diagnóstico atual: ${ativo.diagnostico}`;
      dom.detalheDiagnostico.className = `alerta-diagnostico alerta-diagnostico--${slug}`;
    }

    // Painel visual / Gêmeo digital
    definirTexto(dom.visualAtivoCodigo, ativo.id);
    if (dom.visualAtivoOee) {
      dom.visualAtivoOee.textContent = `OEE ${ativo.oee.toFixed(1)}%`;
      dom.visualAtivoOee.className = `pilula pilula--${corOee}`;
    }
    if (dom.visualAtivoImagem) {
      dom.visualAtivoImagem.src = ativo.imagem || IMAGEM_PADRAO_ATIVO;
      dom.visualAtivoImagem.alt = `Esquema técnico do ativo ${ativo.id} — ${ativo.nome}`;
    }
    definirTexto(
      dom.visualAtivoLegenda,
      `${ativo.nome} • ${ativo.setor} • Status: ${ativo.estado}`,
    );

    if (dom.gradeTelemetria) {
      const fragTelemetria = document.createDocumentFragment();
      SENSORES_TELEMETRIA.forEach(({ chave, titulo }) => {
        const leitura = ativo.telemetria?.[chave];
        if (!leitura) return;

        const percentual =
          leitura.limite > 0
            ? Math.max(
                0,
                Math.min(
                  100,
                  Math.round((leitura.valor / leitura.limite) * 100),
                ),
              )
            : 0;
        const cor =
          percentual >= 95 ? "falha" : percentual >= 80 ? "atencao" : "ok";
        const valorFormatado =
          chave === "ciclos"
            ? leitura.valor.toLocaleString("pt-BR")
            : `${leitura.valor} ${leitura.unidade}`;

        const barra = criarElemento("div", {
          classe: `trilha-progresso__preenchimento trilha-progresso__preenchimento--${cor}`,
        });
        barra.style.width = `${percentual}%`;

        fragTelemetria.append(
          criarElemento("article", {
            classe: "cartao-sensor",
            filhos: [
              criarElemento("div", {
                classe: "cartao-sensor__rotulo",
                filhos: [
                  criarElemento("span", { texto: titulo }),
                  criarElemento("span", { texto: `${percentual}% lim.` }),
                ],
              }),
              criarElemento("strong", {
                classe: "cartao-sensor__valor",
                texto: valorFormatado,
              }),
              criarElemento("div", {
                classe: "trilha-progresso",
                atributos: {
                  role: "progressbar",
                  "aria-label": `${titulo} de ${ativo.nome}`,
                  "aria-valuemin": 0,
                  "aria-valuemax": 100,
                  "aria-valuenow": percentual,
                },
                filhos: [barra],
              }),
              criarElemento("p", {
                classe: "cartao-sensor__faixa",
                texto: leitura.faixa,
              }),
            ],
          }),
        );
      });
      dom.gradeTelemetria.replaceChildren(fragTelemetria);
    }

    if (dom.tabelaFichaTecnica) {
      const fragFicha = document.createDocumentFragment();
      Object.entries(ativo.fichaTecnica || {}).forEach(
        ([parametro, especificacao]) => {
          fragFicha.append(
            criarElemento("tr", {
              filhos: [
                criarElemento("th", {
                  texto: parametro,
                  atributos: { scope: "row" },
                }),
                criarElemento("td", { texto: String(especificacao) }),
              ],
            }),
          );
        },
      );
      dom.tabelaFichaTecnica.replaceChildren(fragFicha);
    }

    if (dom.listaHistorico) {
      const fragHistorico = document.createDocumentFragment();
      (ativo.historico || []).forEach((evento) => {
        const slugEv = slugEstado(evento.nivel);
        fragHistorico.append(
          criarElemento("li", {
            classe: `evento-item evento-item--${slugEv}`,
            filhos: [
              criarElemento("div", {
                classe: "evento-item__topo",
                filhos: [
                  criarElemento("span", { texto: evento.data }),
                  criarElemento("strong", {
                    texto: evento.nivel.toUpperCase(),
                  }),
                ],
              }),
              criarElemento("p", { texto: evento.descricao }),
            ],
          }),
        );
      });
      dom.listaHistorico.replaceChildren(fragHistorico);
    }
  }

  /* =========================================================
     8. TELA 3 — ORDEM DE SERVIÇO (VALIDAÇÃO E LOCALSTORAGE)
     ========================================================= */
  function definirErroCampo(inputEl, idErro, mensagem) {
    if (!inputEl) return true;
    const elErro = document.getElementById(idErro);
    if (elErro) elErro.textContent = mensagem;
    inputEl.setAttribute("aria-invalid", mensagem ? "true" : "false");
    return !mensagem;
  }

  function limparErroCampo(inputEl, idErro) {
    if (!inputEl) return;
    const elErro = document.getElementById(idErro);
    if (elErro) elErro.textContent = "";
    inputEl.removeAttribute("aria-invalid");
  }

  function atualizarContadorDiagnostico() {
    if (!dom.osDiagnostico || !dom.contadorDiagnostico) return;
    const tamanho = sanitizarTexto(dom.osDiagnostico.value).length;
    dom.contadorDiagnostico.textContent = `${tamanho} / 15 caracteres mínimos`;
    dom.contadorDiagnostico.classList.toggle(
      "contador-caracteres--valido",
      tamanho >= 15,
    );
  }

  function validarCampoOs(nomeCampo) {
    switch (nomeCampo) {
      case "equipamento":
        return definirErroCampo(
          dom.osEquipamento,
          "erro-os-equipamento",
          dom.osEquipamento?.value && ATIVOS_POR_ID.has(dom.osEquipamento.value)
            ? ""
            : "Selecione o equipamento afetado.",
        );
      case "prioridade":
        return definirErroCampo(
          dom.osPrioridade,
          "erro-os-prioridade",
          PRIORIDADES_VALIDAS.has(dom.osPrioridade?.value)
            ? ""
            : "Informe a prioridade da intervenção.",
        );
      case "nome": {
        const valor = sanitizarTexto(dom.osNome?.value);
        return definirErroCampo(
          dom.osNome,
          "erro-os-nome",
          valor.length >= 3 ? "" : "Informe o nome completo do solicitante.",
        );
      }
      case "email": {
        const valor = sanitizarTexto(dom.osEmail?.value);
        return definirErroCampo(
          dom.osEmail,
          "erro-os-email",
          REGEX_EMAIL.test(valor)
            ? ""
            : "Digite um e-mail válido (ex: nome@empresa.com).",
        );
      }
      case "telefone": {
        const digitos = String(dom.osTelefone?.value ?? "").replace(/\D/g, "");
        return definirErroCampo(
          dom.osTelefone,
          "erro-os-telefone",
          digitos.length === 10 || digitos.length === 11
            ? ""
            : "Informe um telefone com DDD (10 ou 11 dígitos).",
        );
      }
      case "diagnostico": {
        const valor = sanitizarTexto(dom.osDiagnostico?.value);
        return definirErroCampo(
          dom.osDiagnostico,
          "erro-os-diagnostico",
          valor.length >= 15
            ? ""
            : "O diagnóstico técnico deve ter no mínimo 15 caracteres.",
        );
      }
      default:
        return true;
    }
  }

  function validarFormularioOs() {
    return [
      "equipamento",
      "prioridade",
      "nome",
      "email",
      "telefone",
      "diagnostico",
    ]
      .map(validarCampoOs)
      .every(Boolean);
  }

  function gerarProximoProtocoloOs() {
    const anoAtual = new Date().getFullYear();
    const prefixo = `OS-${anoAtual}-`;
    let maiorSequencia = 0;

    estado.ordensServico.forEach((os) => {
      if (
        typeof os?.protocolo === "string" &&
        os.protocolo.startsWith(prefixo)
      ) {
        const numero = Number.parseInt(os.protocolo.slice(prefixo.length), 10);
        if (Number.isFinite(numero) && numero > maiorSequencia) {
          maiorSequencia = numero;
        }
      }
    });

    return `${prefixo}${String(maiorSequencia + 1).padStart(3, "0")}`;
  }

  function salvarRascunhoOs() {
    const rascunho = {
      equipamento: ATIVOS_POR_ID.has(dom.osEquipamento?.value)
        ? dom.osEquipamento.value
        : "",
      prioridade: PRIORIDADES_VALIDAS.has(dom.osPrioridade?.value)
        ? dom.osPrioridade.value
        : "",
      nome: sanitizarTexto(dom.osNome?.value),
      email: sanitizarTexto(dom.osEmail?.value),
      telefone: formatarTelefoneBr(dom.osTelefone?.value),
      diagnostico: sanitizarTexto(dom.osDiagnostico?.value),
    };

    const temConteudo = Object.values(rascunho).some((v) => v.length > 0);
    if (!temConteudo) {
      exibirToast("Preencha ao menos um campo antes de salvar o rascunho.");
      return;
    }

    if (Storage.salvar(CHAVES_STORAGE.rascunhoOs, rascunho)) {
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = false;
      exibirToast("Rascunho da Ordem de Serviço salvo no navegador.");
    } else {
      exibirToast("Não foi possível gravar o rascunho no navegador.");
    }
  }

  function restaurarRascunhoOs() {
    const rascunho = Storage.ler(
      CHAVES_STORAGE.rascunhoOs,
      null,
      (v) => v !== null && typeof v === "object" && !Array.isArray(v),
    );

    if (!rascunho) {
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = true;
      return;
    }

    if (dom.osEquipamento) {
      dom.osEquipamento.value = ATIVOS_POR_ID.has(rascunho.equipamento)
        ? rascunho.equipamento
        : "";
    }
    if (dom.osPrioridade) {
      dom.osPrioridade.value = PRIORIDADES_VALIDAS.has(rascunho.prioridade)
        ? rascunho.prioridade
        : "";
    }
    if (dom.osNome) dom.osNome.value = sanitizarTexto(rascunho.nome);
    if (dom.osEmail) dom.osEmail.value = sanitizarTexto(rascunho.email);
    if (dom.osTelefone) {
      dom.osTelefone.value = formatarTelefoneBr(rascunho.telefone);
    }
    if (dom.osDiagnostico) {
      dom.osDiagnostico.value = sanitizarTexto(rascunho.diagnostico);
    }

    atualizarContadorDiagnostico();
    if (dom.avisoRascunho) dom.avisoRascunho.hidden = false;
  }

  function limparFormularioOs(removerRascunho = false) {
    dom.formOs?.reset();

    [
      [dom.osEquipamento, "erro-os-equipamento"],
      [dom.osPrioridade, "erro-os-prioridade"],
      [dom.osNome, "erro-os-nome"],
      [dom.osEmail, "erro-os-email"],
      [dom.osTelefone, "erro-os-telefone"],
      [dom.osDiagnostico, "erro-os-diagnostico"],
    ].forEach(([el, idErro]) => limparErroCampo(el, idErro));

    atualizarContadorDiagnostico();

    if (removerRascunho) {
      Storage.remover(CHAVES_STORAGE.rascunhoOs);
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = true;
    }
  }

  function renderizarListaOs() {
    definirTexto(dom.navOs, String(estado.ordensServico.length));
    definirTexto(dom.resumoQtdOs, `${estado.ordensServico.length} registro(s)`);
    if (!dom.listaOs) return;

    if (estado.ordensServico.length === 0) {
      dom.listaOs.replaceChildren(
        criarElemento("p", {
          classe: "subtitulo-tela",
          texto: "Nenhuma Ordem de Serviço emitida até o momento.",
        }),
      );
      return;
    }

    const frag = document.createDocumentFragment();
    estado.ordensServico.forEach((os) => {
      const classePrioridade =
        os.prioridade === "Crítica"
          ? "falha"
          : os.prioridade === "Alta" || os.prioridade === "Média"
            ? "atencao"
            : "ok";

      frag.append(
        criarElemento("article", {
          classe: "cartao-os",
          filhos: [
            criarElemento("div", {
              classe: "cartao-os__topo",
              filhos: [
                criarElemento("span", {
                  classe: "codigo-ativo",
                  texto: `${os.protocolo} • ${os.equipamentoId}`,
                }),
                criarElemento("span", {
                  classe: `pilula pilula--${classePrioridade}`,
                  texto: `Prioridade: ${os.prioridade}`,
                }),
              ],
            }),
            criarElemento("h3", { texto: os.equipamentoNome }),
            criarElemento("p", { texto: os.diagnostico }),
            criarElemento("div", {
              classe: "cartao-os__meta",
              filhos: [
                criarElemento("span", { texto: `Solicitante: ${os.nome}` }),
                criarElemento("span", { texto: `Contato: ${os.telefone}` }),
                criarElemento("span", { texto: `E-mail: ${os.email}` }),
                criarElemento("span", { texto: `Emitida em: ${os.criadaEm}` }),
              ],
            }),
          ],
        }),
      );
    });

    dom.listaOs.replaceChildren(frag);
  }

  function tratarEnvioOs(evento) {
    evento.preventDefault();

    if (!validarFormularioOs()) {
      dom.formOs?.querySelector('[aria-invalid="true"]')?.focus();
      exibirToast("Corrija os campos destacados antes de emitir a OS.");
      return;
    }

    const ativo = ATIVOS_POR_ID.get(dom.osEquipamento.value);
    const novaOs = {
      protocolo: gerarProximoProtocoloOs(),
      equipamentoId: ativo ? ativo.id : sanitizarTexto(dom.osEquipamento.value),
      equipamentoNome: ativo ? ativo.nome : "Equipamento Industrial",
      prioridade: sanitizarTexto(dom.osPrioridade.value),
      nome: sanitizarTexto(dom.osNome.value),
      email: sanitizarTexto(dom.osEmail.value),
      telefone: formatarTelefoneBr(dom.osTelefone.value),
      diagnostico: sanitizarTexto(dom.osDiagnostico.value),
      criadaEm: formatarDataHoraAtual(),
    };

    estado.ordensServico.unshift(novaOs);
    Storage.salvar(CHAVES_STORAGE.listaOs, estado.ordensServico);
    limparFormularioOs(true);
    renderizarListaOs();
    exibirToast(`Ordem de Serviço ${novaOs.protocolo} emitida com sucesso.`);
  }

  /* =========================================================
     9. TELA 4 — COMUNICADOS E DECISÕES OPERACIONAIS
     ========================================================= */
  function validarCampoComunicado(campo) {
    switch (campo) {
      case "titulo":
        return definirErroCampo(
          dom.comTitulo,
          "erro-com-titulo",
          sanitizarTexto(dom.comTitulo?.value).length >= 5
            ? ""
            : "Informe um título com pelo menos 5 caracteres.",
        );
      case "categoria":
        return definirErroCampo(
          dom.comCategoria,
          "erro-com-categoria",
          CATEGORIAS_VALIDAS.has(dom.comCategoria?.value)
            ? ""
            : "Selecione a categoria do comunicado.",
        );
      case "autor":
        return definirErroCampo(
          dom.comAutor,
          "erro-com-autor",
          sanitizarTexto(dom.comAutor?.value).length >= 3
            ? ""
            : "Informe o responsável pela publicação.",
        );
      case "mensagem":
        return definirErroCampo(
          dom.comMensagem,
          "erro-com-mensagem",
          sanitizarTexto(dom.comMensagem?.value).length >= 10
            ? ""
            : "Escreva uma diretriz com pelo menos 10 caracteres.",
        );
      default:
        return true;
    }
  }

  function validarFormularioComunicado() {
    return ["titulo", "categoria", "autor", "mensagem"]
      .map(validarCampoComunicado)
      .every(Boolean);
  }

  function limparFormularioComunicado() {
    dom.formComunicado?.reset();
    [
      [dom.comTitulo, "erro-com-titulo"],
      [dom.comCategoria, "erro-com-categoria"],
      [dom.comAutor, "erro-com-autor"],
      [dom.comMensagem, "erro-com-mensagem"],
    ].forEach(([el, idErro]) => limparErroCampo(el, idErro));
  }

  function renderizarComunicados() {
    definirTexto(dom.navComunicados, String(estado.comunicados.length));
    if (!dom.muralComunicados) return;

    const filtrados = estado.comunicados.filter(
      (item) =>
        estado.filtroCategoria === "todas" ||
        item.categoria === estado.filtroCategoria,
    );

    if (filtrados.length === 0) {
      dom.muralComunicados.replaceChildren(
        criarElemento("p", {
          classe: "subtitulo-tela",
          texto: "Nenhum comunicado publicado nesta categoria.",
        }),
      );
      return;
    }

    const frag = document.createDocumentFragment();
    filtrados.forEach((com) => {
      const classeCategoria =
        com.categoria === "Segurança NR-12"
          ? "falha"
          : com.categoria === "Passagem de Turno"
            ? "atencao"
            : "info";

      frag.append(
        criarElemento("article", {
          classe: "cartao-comunicado",
          filhos: [
            criarElemento("div", {
              classe: "cartao-comunicado__topo",
              filhos: [
                criarElemento("span", {
                  classe: `pilula pilula--${classeCategoria}`,
                  texto: com.categoria,
                }),
                criarElemento("span", {
                  classe: "codigo-ativo",
                  texto: com.data,
                }),
              ],
            }),
            criarElemento("h3", { texto: com.titulo }),
            criarElemento("p", { texto: com.mensagem }),
            criarElemento("div", {
              classe: "cartao-comunicado__meta",
              filhos: [
                criarElemento("span", { texto: `Responsável: ${com.autor}` }),
              ],
            }),
          ],
        }),
      );
    });

    dom.muralComunicados.replaceChildren(frag);
  }

  function tratarEnvioComunicado(evento) {
    evento.preventDefault();

    if (!validarFormularioComunicado()) {
      dom.formComunicado?.querySelector('[aria-invalid="true"]')?.focus();
      exibirToast("Verifique os campos obrigatórios antes de publicar.");
      return;
    }

    const novoComunicado = {
      id: `COM-${Date.now()}`,
      titulo: sanitizarTexto(dom.comTitulo.value),
      categoria: sanitizarTexto(dom.comCategoria.value),
      autor: sanitizarTexto(dom.comAutor.value),
      mensagem: sanitizarTexto(dom.comMensagem.value),
      data: formatarDataHoraAtual(),
    };

    estado.comunicados.unshift(novoComunicado);
    Storage.salvar(CHAVES_STORAGE.comunicados, estado.comunicados);

    // Garante visibilidade imediata do novo comunicado se outro filtro estiver ativo
    if (
      estado.filtroCategoria !== "todas" &&
      estado.filtroCategoria !== novoComunicado.categoria
    ) {
      estado.filtroCategoria = "todas";
      atualizarGrupoChips(dom.chipsCategoria, "categoria", "todas");
    }

    limparFormularioComunicado();
    renderizarComunicados();
    exibirToast("Comunicado publicado no mural operacional.");
  }

  /* =========================================================
     10. RELÓGIO, EVENTOS E INICIALIZAÇÃO
     ========================================================= */
  function agendarRelogio() {
    const hora = formatarHoraAtual();
    if (dom.relogio) {
      dom.relogio.textContent = hora;
      dom.relogio.setAttribute("datetime", hora);
    }

    window.clearTimeout(estado.relogioTimerId);
    const agora = new Date();
    const msAteProximoMinuto =
      (60 - agora.getSeconds()) * 1000 - agora.getMilliseconds() + 50;

    estado.relogioTimerId = window.setTimeout(
      agendarRelogio,
      Math.max(1000, msAteProximoMinuto),
    );
  }

  function registrarEventos() {
    dom.botoesNav.forEach((btn) => {
      btn.addEventListener("click", () => navegarPara(btn.dataset.tela));
    });

    dom.linksTela.forEach((el) => {
      el.addEventListener("click", (evento) => {
        evento.preventDefault();
        navegarPara(el.dataset.irTela);
      });
    });

    dom.btnTecnico?.addEventListener("click", () => aplicarPerfil("tecnico"));
    dom.btnEngenheiro?.addEventListener("click", () =>
      aplicarPerfil("engenheiro"),
    );

    dom.btnAlternarTema?.addEventListener("click", () => {
      aplicarTema(estado.temaAtual === "dark" ? "claro" : "dark");
    });

    // Tela 1 — Filtros e atalhos críticos
    dom.filtroBusca?.addEventListener("input", renderizarGradeAtivos);
    dom.filtroSetor?.addEventListener("change", renderizarGradeAtivos);
    dom.btnLimparFiltros?.addEventListener("click", redefinirFiltros);
    dom.btnRedefinirVazio?.addEventListener("click", redefinirFiltros);

    dom.chipsEstado.forEach((chip) => {
      chip.addEventListener("click", () => {
        estado.filtroEstado = chip.dataset.estado || "todos";
        atualizarGrupoChips(dom.chipsEstado, "estado", estado.filtroEstado);
        renderizarGradeAtivos();
      });
    });

    dom.btnInspecionarCritico?.addEventListener("click", () => {
      if (estado.ativoCriticoAtualId) {
        navegarPara("detalhe", { ativoId: estado.ativoCriticoAtualId });
      }
    });

    dom.btnOsCritico?.addEventListener("click", () => {
      if (estado.ativoCriticoAtualId) {
        navegarPara("ordem-servico", {
          ativoId: estado.ativoCriticoAtualId,
          prioridade: "Crítica",
        });
      }
    });

    dom.gradeAtivos?.addEventListener("click", (evento) => {
      const btn = evento.target.closest("button[data-acao-ativo]");
      if (!btn) return;

      const ativo = ATIVOS_POR_ID.get(btn.dataset.ativoId);
      if (!ativo) return;

      if (btn.dataset.acaoAtivo === "detalhe") {
        navegarPara("detalhe", { ativoId: ativo.id });
      } else if (btn.dataset.acaoAtivo === "os") {
        navegarPara("ordem-servico", {
          ativoId: ativo.id,
          prioridade: obterPrioridadeSugerida(ativo.estado),
        });
      }
    });

    // Tela 2 — Detalhe do Ativo
    dom.seletorAtivoDetalhe?.addEventListener("change", () => {
      renderizarDetalheAtivo(dom.seletorAtivoDetalhe.value);
    });

    dom.btnDetalheAbrirOs?.addEventListener("click", () => {
      const ativo = ATIVOS_POR_ID.get(estado.ativoSelecionadoId);
      navegarPara("ordem-servico", {
        ativoId: estado.ativoSelecionadoId,
        prioridade: obterPrioridadeSugerida(ativo?.estado),
      });
    });

    // Tela 3 — Ordem de Serviço
    dom.osEquipamento?.addEventListener("change", () => {
      validarCampoOs("equipamento");
      const ativo = ATIVOS_POR_ID.get(dom.osEquipamento.value);
      if (ativo && dom.osPrioridade && !dom.osPrioridade.value) {
        dom.osPrioridade.value = obterPrioridadeSugerida(ativo.estado);
        validarCampoOs("prioridade");
      }
    });
    dom.osPrioridade?.addEventListener("change", () =>
      validarCampoOs("prioridade"),
    );
    dom.osNome?.addEventListener("input", () => validarCampoOs("nome"));
    dom.osEmail?.addEventListener("input", () => validarCampoOs("email"));
    dom.osTelefone?.addEventListener("input", () => {
      dom.osTelefone.value = formatarTelefoneBr(dom.osTelefone.value);
      validarCampoOs("telefone");
    });
    dom.osDiagnostico?.addEventListener("input", () => {
      atualizarContadorDiagnostico();
      validarCampoOs("diagnostico");
    });

    dom.formOs?.addEventListener("submit", tratarEnvioOs);
    dom.btnSalvarRascunho?.addEventListener("click", salvarRascunhoOs);
    dom.btnLimparOs?.addEventListener("click", () => {
      limparFormularioOs(false);
      exibirToast("Campos do formulário limpos.");
    });
    dom.btnDescartarRascunho?.addEventListener("click", () => {
      limparFormularioOs(true);
      exibirToast("Rascunho removido.");
    });

    // Tela 4 — Comunicados
    dom.comTitulo?.addEventListener("input", () =>
      validarCampoComunicado("titulo"),
    );
    dom.comCategoria?.addEventListener("change", () =>
      validarCampoComunicado("categoria"),
    );
    dom.comAutor?.addEventListener("input", () =>
      validarCampoComunicado("autor"),
    );
    dom.comMensagem?.addEventListener("input", () =>
      validarCampoComunicado("mensagem"),
    );
    dom.formComunicado?.addEventListener("submit", tratarEnvioComunicado);

    dom.chipsCategoria.forEach((chip) => {
      chip.addEventListener("click", () => {
        estado.filtroCategoria = chip.dataset.categoria || "todas";
        atualizarGrupoChips(
          dom.chipsCategoria,
          "categoria",
          estado.filtroCategoria,
        );
        renderizarComunicados();
      });
    });

    // Atualiza relógio ao retornar à aba e sincroniza estado entre abas
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) agendarRelogio();
    });

    window.addEventListener("storage", (evento) => {
      if (evento.key === CHAVES_STORAGE.perfil) {
        aplicarPerfil(Storage.ler(CHAVES_STORAGE.perfil, "tecnico"), false);
      } else if (evento.key === CHAVES_STORAGE.tema) {
        aplicarTema(obterTemaInicial(), false);
      } else if (evento.key === CHAVES_STORAGE.listaOs) {
        estado.ordensServico = Storage.lerListaSanitizada(
          CHAVES_STORAGE.listaOs,
          OS_INICIAIS,
          sanitizarItemOs,
        );
        renderizarListaOs();
      } else if (evento.key === CHAVES_STORAGE.comunicados) {
        estado.comunicados = Storage.lerListaSanitizada(
          CHAVES_STORAGE.comunicados,
          COMUNICADOS_INICIAIS,
          sanitizarItemComunicado,
        );
        renderizarComunicados();
      } else if (evento.key === CHAVES_STORAGE.rascunhoOs) {
        restaurarRascunhoOs();
      }
    });
  }

  function inicializar() {
    dom = mapearDom();

    estado.ordensServico = Storage.lerListaSanitizada(
      CHAVES_STORAGE.listaOs,
      OS_INICIAIS,
      sanitizarItemOs,
    );
    estado.comunicados = Storage.lerListaSanitizada(
      CHAVES_STORAGE.comunicados,
      COMUNICADOS_INICIAIS,
      sanitizarItemComunicado,
    );

    popularSeletoresEquipamentos();
    atualizarIndicadoresMonitoramento();
    renderizarGradeAtivos();
    renderizarDetalheAtivo(estado.ativoSelecionadoId);
    renderizarListaOs();
    renderizarComunicados();
    restaurarRascunhoOs();
    atualizarContadorDiagnostico();

    aplicarPerfil(Storage.ler(CHAVES_STORAGE.perfil, "tecnico"), false);
    aplicarTema(obterTemaInicial(), false);
    agendarRelogio();
    registrarEventos();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializar, { once: true });
  } else {
    inicializar();
  }
})();