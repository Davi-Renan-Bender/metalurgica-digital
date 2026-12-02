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
            descricao:
              "Reaperto de base e verificação de cortina de luz NR-12.",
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
        titulo:
          "Passagem de turno 01 → 02: prensa P-04 sob monitoramento térmico",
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

  const PERFIS = Object.freeze({
    tecnico: {
      icone: "wrench",
      titulo: "Perfil: Técnico de Manutenção (Tablet Chão de Fábrica)",
      descricao:
        "Alvos de toque ampliados (52px), alerta crítico reforçado e acesso imediato à abertura de Ordem de Serviço.",
    },
    engenheiro: {
      icone: "bar-chart-3",
      titulo: "Perfil: Engenheiro de Produção (Análise & Decisão)",
      descricao:
        "Painel analítico de OEE por setor ativado, visão comparativa da planta e atalho direto para diretrizes operacionais.",
    },
  });

  const SENSORES_TELEMETRIA = Object.freeze([
    { chave: "temperatura", titulo: "Temperatura", icone: "thermometer" },
    { chave: "corrente", titulo: "Corrente Elétrica", icone: "zap" },
    { chave: "ciclos", titulo: "Contador de Ciclos", icone: "repeat" },
    { chave: "vibracao", titulo: "Vibração Mecânica", icone: "activity" },
  ]);

  const PRIORIDADES_VALIDAS = new Set(["Crítica", "Alta", "Média", "Baixa"]);
  const CATEGORIAS_VALIDAS = new Set([
    "Engenharia",
    "Segurança NR-12",
    "Passagem de Turno",
  ]);
  const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const IMAGEM_PADRAO_ATIVO = "assets/robo.svg";
  const MIN_DIAGNOSTICO = 15;

  const ATIVOS_POR_ID = new Map(
    ATIVOS_PLANTA.map((ativo) => [ativo.id, ativo]),
  );

  const FORMATADOR_DECIMAL = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const FORMATADOR_INTEIRO = new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 0,
  });

  /* =========================================================
     3. UTILITÁRIOS (ANTI-XSS, FORMATAÇÃO, DOM E STORAGE)
     ========================================================= */
  function clonar(dado) {
    if (typeof structuredClone === "function") return structuredClone(dado);
    return JSON.parse(JSON.stringify(dado));
  }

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

  function formatarValorSensor(valor, unidade) {
    if (unidade === "ciclos" || Number.isInteger(valor)) {
      return `${FORMATADOR_INTEIRO.format(valor)} ${unidade}`;
    }
    return `${FORMATADOR_DECIMAL.format(valor)} ${unidade}`;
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

  function classePrioridade(prioridade) {
    if (prioridade === "Crítica") return "falha";
    if (prioridade === "Alta") return "atencao";
    if (prioridade === "Baixa") return "ok";
    return "info";
  }

  function classeCategoria(categoria) {
    if (categoria === "Segurança NR-12") return "falha";
    if (categoria === "Passagem de Turno") return "atencao";
    return "info";
  }

  function obterPrioridadeSugerida(estado) {
    if (estado === "Falha") return "Crítica";
    if (estado === "Atenção") return "Alta";
    return "Baixa";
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

  function criarIconeLucide(nome, tamanho = "sm") {
    return criarElemento("i", {
      classe: `icone-lucide icone-lucide--${tamanho}`,
      atributos: {
        "data-lucide": nome,
        "aria-hidden": "true",
      },
    });
  }

  function atualizarIconesLucide() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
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
    perfilAtual: "tecnico",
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
      perfilIcone: $("#perfil-icone"),
      perfilTitulo: $("#perfil-titulo"),
      perfilDescricao: $("#perfil-descricao"),

      navFalhas: $("#nav-qtd-falhas"),
      navOs: $("#nav-qtd-os"),
      navComunicados: $("#nav-qtd-comunicados"),

      bannerCritico: $("#banner-critico"),
      bannerCriticoSinal: $("#banner-critico-sinal"),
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

      painelAnalitico: $("#painel-analitico"),
      gradeOeeSetores: $("#grade-oee-setores"),

      filtroBusca: $("#filtro-busca"),
      filtroSetor: $("#filtro-setor"),
      btnLimparFiltros: $("#btn-limpar-filtros"),
      chipsEstado: $$(".chip-estado[data-estado]"),
      anuncioResultados: $("#anuncio-resultados"),
      gradeAtivos: $("#grade-ativos"),
      estadoVazio: $("#estado-vazio"),
      btnRedefinirVazio: $("#btn-redefinir-vazio"),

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
      erroOsEquipamento: $("#erro-os-equipamento"),
      osPrioridade: $("#os-prioridade"),
      erroOsPrioridade: $("#erro-os-prioridade"),
      osNome: $("#os-nome"),
      erroOsNome: $("#erro-os-nome"),
      osEmail: $("#os-email"),
      erroOsEmail: $("#erro-os-email"),
      osTelefone: $("#os-telefone"),
      erroOsTelefone: $("#erro-os-telefone"),
      contadorDiagnostico: $("#contador-diagnostico"),
      osDiagnostico: $("#os-diagnostico"),
      erroOsDiagnostico: $("#erro-os-diagnostico"),
      btnSalvarRascunho: $("#btn-salvar-rascunho"),
      btnLimparOs: $("#btn-limpar-os"),
      resumoQtdOs: $("#resumo-qtd-os"),
      listaOs: $("#lista-os"),

      formComunicado: $("#form-comunicado"),
      comTitulo: $("#com-titulo"),
      erroComTitulo: $("#erro-com-titulo"),
      comCategoria: $("#com-categoria"),
      erroComCategoria: $("#erro-com-categoria"),
      comAutor: $("#com-autor"),
      erroComAutor: $("#erro-com-autor"),
      comMensagem: $("#com-mensagem"),
      erroComMensagem: $("#erro-com-mensagem"),
      chipsCategoria: $$(".chip-estado[data-categoria]"),
      muralComunicados: $("#mural-comunicados"),
    };
  }

  /* =========================================================
     5. FEEDBACK (TOAST), RELÓGIO, PERFIL E NAVEGAÇÃO
     ========================================================= */
  function exibirToast(mensagem) {
    if (!dom.toast) return;
    if (estado.toastTimerId) {
      window.clearTimeout(estado.toastTimerId);
    }

    dom.toast.textContent = mensagem;
    dom.toast.hidden = false;
    dom.toast.classList.add("esta-visivel");

    estado.toastTimerId = window.setTimeout(() => {
      dom.toast.classList.remove("esta-visivel");
      dom.toast.hidden = true;
      estado.toastTimerId = null;
    }, 3600);
  }

  function atualizarRelogio() {
    if (!dom.relogio) return;
    const hora = formatarHoraAtual();
    dom.relogio.textContent = hora;
    dom.relogio.setAttribute("datetime", hora);
  }

  function iniciarRelogio() {
    atualizarRelogio();
    if (estado.relogioTimerId) window.clearInterval(estado.relogioTimerId);
    estado.relogioTimerId = window.setInterval(atualizarRelogio, 15000);
  }

  function aplicarPerfil(perfil, salvar = true) {
    const perfilValido = perfil === "engenheiro" ? "engenheiro" : "tecnico";
    const config = PERFIS[perfilValido];
    estado.perfilAtual = perfilValido;

    document.body.dataset.perfil = perfilValido;

    if (dom.btnTecnico) {
      const ativo = perfilValido === "tecnico";
      dom.btnTecnico.classList.toggle("esta-ativo", ativo);
      dom.btnTecnico.setAttribute("aria-pressed", String(ativo));
    }

    if (dom.btnEngenheiro) {
      const ativo = perfilValido === "engenheiro";
      dom.btnEngenheiro.classList.toggle("esta-ativo", ativo);
      dom.btnEngenheiro.setAttribute("aria-pressed", String(ativo));
    }

    if (dom.perfilIcone) {
      dom.perfilIcone.replaceChildren(criarIconeLucide(config.icone, "md"));
    }
    if (dom.perfilTitulo) dom.perfilTitulo.textContent = config.titulo;
    if (dom.perfilDescricao) dom.perfilDescricao.textContent = config.descricao;

    if (dom.painelAnalitico) {
      dom.painelAnalitico.hidden = perfilValido !== "engenheiro";
    }

    if (salvar) {
      Storage.salvar(CHAVES_STORAGE.perfil, perfilValido);
    }

    atualizarIconesLucide();
  }

  function navegarParaTela(nomeTela, opcoes = {}) {
    if (!dom.telas[nomeTela]) return;
    estado.telaAtual = nomeTela;

    Object.entries(dom.telas).forEach(([chave, secao]) => {
      if (!secao) return;
      secao.hidden = chave !== nomeTela;
    });

    dom.botoesNav.forEach((btn) => {
      const atual = btn.dataset.tela === nomeTela;
      btn.classList.toggle("esta-atual", atual);
      if (atual) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    document.title = TITULOS_TELAS[nomeTela] || document.title;

    if (nomeTela === "detalhe") {
      renderizarDetalheAtivo(estado.ativoSelecionadoId);
    }

    if (opcoes.moverFoco) {
      const reduzMovimento = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({
        top: 0,
        behavior: reduzMovimento ? "auto" : "smooth",
      });
      dom.conteudoPrincipal?.focus({ preventScroll: true });
    }
  }

  function abrirDetalheAtivo(ativoId) {
    if (ATIVOS_POR_ID.has(ativoId)) {
      estado.ativoSelecionadoId = ativoId;
    }
    navegarParaTela("detalhe", { moverFoco: true });
  }

  function abrirOsParaAtivo(ativoId) {
    const ativo = ATIVOS_POR_ID.get(ativoId);
    navegarParaTela("ordem-servico", { moverFoco: true });

    if (ativo && dom.osEquipamento && dom.osPrioridade) {
      dom.osEquipamento.value = ativo.id;
      dom.osPrioridade.value = obterPrioridadeSugerida(ativo.estado);
      limparErroCampo(dom.osEquipamento, dom.erroOsEquipamento);
      limparErroCampo(dom.osPrioridade, dom.erroOsPrioridade);
      salvarRascunhoAutomatico();
      exibirToast(`OS pré-preenchida para ${ativo.id} (${ativo.nome}).`);
      dom.osNome?.focus();
    }
  }

  /* =========================================================
     6. TELA 1: MONITORAMENTO (KPIS, BANNER, OEE E FILTROS)
     ========================================================= */
  function popularSeletoresBase() {
    const setores = [...new Set(ATIVOS_PLANTA.map((a) => a.setor))].sort(
      (a, b) => a.localeCompare(b, "pt-BR"),
    );

    if (dom.filtroSetor) {
      dom.filtroSetor.replaceChildren(
        criarElemento("option", { valor: "", texto: "Todos os setores" }),
        ...setores.map((setor) =>
          criarElemento("option", { valor: setor, texto: setor }),
        ),
      );
    }

    if (dom.seletorAtivoDetalhe) {
      dom.seletorAtivoDetalhe.replaceChildren(
        ...ATIVOS_PLANTA.map((ativo) =>
          criarElemento("option", {
            valor: ativo.id,
            texto: `${ativo.id} — ${ativo.nome}`,
          }),
        ),
      );
    }

    if (dom.osEquipamento) {
      dom.osEquipamento.replaceChildren(
        criarElemento("option", {
          valor: "",
          texto: "Selecione o equipamento...",
        }),
        ...ATIVOS_PLANTA.map((ativo) =>
          criarElemento("option", {
            valor: ativo.id,
            texto: `${ativo.id} — ${ativo.nome} (${ativo.setor})`,
          }),
        ),
      );
    }
  }

  function renderizarResumoPlanta() {
    const total = ATIVOS_PLANTA.length;
    const ativosOk = ATIVOS_PLANTA.filter((a) => a.estado === "Ok");
    const ativosAtencao = ATIVOS_PLANTA.filter((a) => a.estado === "Atenção");
    const ativosFalha = ATIVOS_PLANTA.filter((a) => a.estado === "Falha");

    const somaOee = ATIVOS_PLANTA.reduce((acc, item) => acc + item.oee, 0);
    const mediaOee = total > 0 ? somaOee / total : 0;

    if (dom.kpiOee) {
      dom.kpiOee.textContent = `${FORMATADOR_DECIMAL.format(mediaOee)}%`;
    }
    if (dom.kpiOk) dom.kpiOk.textContent = String(ativosOk.length);
    if (dom.kpiTotal) dom.kpiTotal.textContent = `de ${total} ativos`;
    if (dom.kpiAtencao)
      dom.kpiAtencao.textContent = String(ativosAtencao.length);
    if (dom.kpiFalha) dom.kpiFalha.textContent = String(ativosFalha.length);

    if (dom.navFalhas) {
      dom.navFalhas.textContent = String(ativosFalha.length);
      dom.navFalhas.hidden = ativosFalha.length === 0;
    }

    renderizarBannerCritico(ativosFalha);
    renderizarPainelAnalitico();
  }

  function renderizarBannerCritico(ativosFalha) {
    if (!dom.bannerCritico) return;

    if (ativosFalha.length === 0) {
      estado.ativoCriticoAtualId = null;
      dom.bannerCritico.classList.add("banner-critico--estavel");
      if (dom.bannerCriticoSinal) {
        dom.bannerCriticoSinal.replaceChildren(
          criarIconeLucide("circle-check", "lg"),
        );
      }
      if (dom.tituloAlertaCritico) {
        dom.tituloAlertaCritico.textContent = "PLANTA EM OPERAÇÃO ESTÁVEL";
      }
      if (dom.textoQtdCriticos) {
        dom.textoQtdCriticos.textContent = "0 equipamentos em falha";
      }
      if (dom.ativoCriticoNome) {
        dom.ativoCriticoNome.textContent = "Nenhuma parada crítica ativa";
      }
      if (dom.ativoCriticoResumo) {
        dom.ativoCriticoResumo.textContent =
          "Todos os ativos conectados estão operando dentro dos parâmetros seguros.";
      }
      if (dom.btnInspecionarCritico) dom.btnInspecionarCritico.hidden = true;
      if (dom.btnOsCritico) dom.btnOsCritico.hidden = true;
      atualizarIconesLucide();
      return;
    }

    const principal = ativosFalha[0];
    estado.ativoCriticoAtualId = principal.id;
    dom.bannerCritico.classList.remove("banner-critico--estavel");

    if (dom.bannerCriticoSinal) {
      dom.bannerCriticoSinal.replaceChildren(
        criarIconeLucide("triangle-alert", "lg"),
      );
    }
    if (dom.tituloAlertaCritico) {
      dom.tituloAlertaCritico.textContent = "ALERTA CRÍTICO ATIVO";
    }
    if (dom.textoQtdCriticos) {
      const sufixo =
        ativosFalha.length === 1
          ? "equipamento em falha"
          : "equipamentos em falha";
      dom.textoQtdCriticos.textContent = `${ativosFalha.length} ${sufixo}`;
    }
    if (dom.ativoCriticoNome) {
      dom.ativoCriticoNome.textContent = `${principal.id} — ${principal.nome}`;
    }
    if (dom.ativoCriticoResumo) {
      dom.ativoCriticoResumo.textContent = `${principal.setor} • ${principal.diagnostico}`;
    }
    if (dom.btnInspecionarCritico) dom.btnInspecionarCritico.hidden = false;
    if (dom.btnOsCritico) dom.btnOsCritico.hidden = false;
    atualizarIconesLucide();
  }

  function renderizarPainelAnalitico() {
    if (!dom.gradeOeeSetores) return;

    const grupos = new Map();
    ATIVOS_PLANTA.forEach((ativo) => {
      if (!grupos.has(ativo.setor)) {
        grupos.set(ativo.setor, []);
      }
      grupos.get(ativo.setor).push(ativo);
    });

    const cartoes = Array.from(grupos.entries()).map(([setor, lista]) => {
      const media =
        lista.reduce((soma, item) => soma + item.oee, 0) / lista.length;
      const classe = classeOee(media);
      const largura = Math.min(100, Math.max(0, Math.round(media)));
      const qtdFalhas = lista.filter((a) => a.estado === "Falha").length;
      const qtdAtencao = lista.filter((a) => a.estado === "Atenção").length;

      const barra = criarElemento("div", {
        classe: "barra-progresso",
        atributos: {
          role: "progressbar",
          "aria-label": `OEE do setor ${setor}`,
          "aria-valuemin": "0",
          "aria-valuemax": "100",
          "aria-valuenow": String(largura),
        },
        filhos: [
          criarElemento("span", {
            classe: `barra-progresso__preenchimento barra-progresso__preenchimento--${classe}`,
            atributos: { style: `width: ${largura}%` },
          }),
        ],
      });

      const resumoStatus =
        qtdFalhas > 0
          ? `${qtdFalhas} falha(s) ativa(s)`
          : qtdAtencao > 0
            ? `${qtdAtencao} ativo(s) em atenção`
            : "Todos nominais";

      return criarElemento("article", {
        classe: "cartao-oee-setor",
        filhos: [
          criarElemento("div", {
            classe: "cartao-oee-setor__topo",
            filhos: [
              criarElemento("h3", { texto: setor }),
              criarElemento("span", {
                classe: `pilula pilula--${classe}`,
                texto: `${FORMATADOR_DECIMAL.format(media)}%`,
              }),
            ],
          }),
          barra,
          criarElemento("p", {
            classe: "cartao-oee-setor__meta",
            texto: `${lista.length} ativo(s) • ${resumoStatus}`,
          }),
        ],
      });
    });

    dom.gradeOeeSetores.replaceChildren(...cartoes);
  }

  function obterAtivosFiltrados() {
    const termo = normalizarBusca(dom.filtroBusca?.value);
    const setor = dom.filtroSetor?.value || "";
    const estadoFiltro = estado.filtroEstado;

    return ATIVOS_PLANTA.filter((ativo) => {
      if (setor && ativo.setor !== setor) return false;
      if (estadoFiltro !== "todos" && ativo.estado !== estadoFiltro) {
        return false;
      }
      if (!termo) return true;

      const textoPesquisa = normalizarBusca(
        `${ativo.id} ${ativo.nome} ${ativo.setor} ${ativo.diagnostico}`,
      );
      return textoPesquisa.includes(termo);
    });
  }

  function criarCartaoAtivo(ativo) {
    const slug = slugEstado(ativo.estado);
    const classeMediaOee = classeOee(ativo.oee);

    const badge = criarElemento("span", {
      classe: `badge-estado badge-estado--${slug}`,
      filhos: [
        criarElemento("span", {
          classe: `ponto-estado ponto-estado--${slug}`,
          atributos: { "aria-hidden": "true" },
        }),
        document.createTextNode(ativo.estado),
      ],
    });

    const metricas = [
      {
        rotulo: "OEE",
        valor: `${FORMATADOR_DECIMAL.format(ativo.oee)}%`,
        destaque: classeMediaOee,
      },
      {
        rotulo: "Temp.",
        valor: formatarValorSensor(
          ativo.telemetria.temperatura.valor,
          ativo.telemetria.temperatura.unidade,
        ),
      },
      {
        rotulo: "Corrente",
        valor: formatarValorSensor(
          ativo.telemetria.corrente.valor,
          ativo.telemetria.corrente.unidade,
        ),
      },
      {
        rotulo: "Vibração",
        valor: formatarValorSensor(
          ativo.telemetria.vibracao.valor,
          ativo.telemetria.vibracao.unidade,
        ),
      },
    ];

    const gradeMetricas = criarElemento("dl", {
      classe: "cartao-ativo__metricas",
      filhos: metricas.map((m) =>
        criarElemento("div", {
          classe: "metrica-mini",
          filhos: [
            criarElemento("dt", { texto: m.rotulo }),
            criarElemento("dd", {
              classe: m.destaque ? `texto-${m.destaque}` : "",
              texto: m.valor,
            }),
          ],
        }),
      ),
    });

    const btnInspecionar = criarElemento("button", {
      classe: "btn btn--secundario",
      tipo: "button",
      texto: "Inspecionar",
      dataset: { acao: "inspecionar", ativoId: ativo.id },
    });

    const btnOs = criarElemento("button", {
      classe:
        ativo.estado === "Falha" ? "btn btn--perigo" : "btn btn--primario",
      tipo: "button",
      texto: ativo.estado === "Falha" ? "Abrir OS Urgente" : "Abrir OS",
      dataset: { acao: "abrir-os", ativoId: ativo.id },
    });

    return criarElemento("article", {
      classe: `cartao-ativo cartao-ativo--${slug}`,
      filhos: [
        criarElemento("div", {
          classe: "cartao-ativo__topo",
          filhos: [
            criarElemento("span", {
              classe: "codigo-ativo",
              texto: ativo.id,
            }),
            badge,
          ],
        }),
        criarElemento("h3", {
          classe: "cartao-ativo__titulo",
          texto: ativo.nome,
        }),
        criarElemento("p", {
          classe: "cartao-ativo__setor",
          texto: ativo.setor,
        }),
        criarElemento("p", {
          classe: "cartao-ativo__resumo",
          texto: ativo.diagnostico,
        }),
        gradeMetricas,
        criarElemento("div", {
          classe: "cartao-ativo__acoes",
          filhos: [btnInspecionar, btnOs],
        }),
      ],
    });
  }

  function renderizarGradeAtivos() {
    if (!dom.gradeAtivos) return;
    const filtrados = obterAtivosFiltrados();
    const total = ATIVOS_PLANTA.length;

    if (dom.anuncioResultados) {
      dom.anuncioResultados.textContent =
        filtrados.length === total
          ? `Exibindo todos os ${total} equipamentos monitorados.`
          : `Exibindo ${filtrados.length} de ${total} equipamentos monitorados.`;
    }

    if (filtrados.length === 0) {
      dom.gradeAtivos.replaceChildren();
      dom.gradeAtivos.hidden = true;
      if (dom.estadoVazio) dom.estadoVazio.hidden = false;
      return;
    }

    dom.gradeAtivos.hidden = false;
    if (dom.estadoVazio) dom.estadoVazio.hidden = true;
    dom.gradeAtivos.replaceChildren(...filtrados.map(criarCartaoAtivo));
  }

  function limparFiltrosMonitoramento() {
    if (dom.filtroBusca) dom.filtroBusca.value = "";
    if (dom.filtroSetor) dom.filtroSetor.value = "";
    estado.filtroEstado = "todos";

    dom.chipsEstado.forEach((chip) => {
      const ativo = chip.dataset.estado === "todos";
      chip.classList.toggle("esta-ativo", ativo);
      chip.setAttribute("aria-pressed", String(ativo));
    });

    renderizarGradeAtivos();
  }

  /* =========================================================
     7. TELA 2: DETALHE DO ATIVO
     ========================================================= */
  function classificarPercentualSensor(percentual) {
    if (percentual >= 90) return "falha";
    if (percentual >= 75) return "atencao";
    return "ok";
  }

  function renderizarDetalheAtivo(ativoId) {
    const ativo = ATIVOS_POR_ID.get(ativoId) || ATIVOS_PLANTA[0];
    if (!ativo) return;

    estado.ativoSelecionadoId = ativo.id;
    const slug = slugEstado(ativo.estado);
    const classeMediaOee = classeOee(ativo.oee);

    if (dom.detalheCodigo) dom.detalheCodigo.textContent = ativo.id;
    if (dom.detalheBadge) {
      dom.detalheBadge.className = `badge-estado badge-estado--${slug}`;
      dom.detalheBadge.replaceChildren(
        criarElemento("span", {
          classe: `ponto-estado ponto-estado--${slug}`,
          atributos: { "aria-hidden": "true" },
        }),
        document.createTextNode(ativo.estado),
      );
    }

    if (dom.tituloDetalhe) dom.tituloDetalhe.textContent = ativo.nome;
    if (dom.detalheSubtitulo) {
      dom.detalheSubtitulo.textContent = `${ativo.setor} • OEE atual: ${FORMATADOR_DECIMAL.format(ativo.oee)}%`;
    }
    if (dom.seletorAtivoDetalhe) {
      dom.seletorAtivoDetalhe.value = ativo.id;
    }

    if (dom.detalheDiagnostico) {
      dom.detalheDiagnostico.className = `alerta-diagnostico alerta-diagnostico--${slug}`;
      dom.detalheDiagnostico.textContent = ativo.diagnostico;
    }

    if (dom.visualAtivoCodigo) dom.visualAtivoCodigo.textContent = ativo.id;
    if (dom.visualAtivoOee) {
      dom.visualAtivoOee.className = `pilula pilula--${classeMediaOee}`;
      dom.visualAtivoOee.textContent = `OEE ${FORMATADOR_DECIMAL.format(ativo.oee)}%`;
    }
    if (dom.visualAtivoImagem) {
      dom.visualAtivoImagem.src = ativo.imagem || IMAGEM_PADRAO_ATIVO;
      dom.visualAtivoImagem.alt = `Esquema técnico do equipamento ${ativo.nome}`;
    }
    if (dom.visualAtivoLegenda) {
      dom.visualAtivoLegenda.textContent = `${ativo.setor} • Telemetria IoT em tempo real`;
    }

    if (dom.gradeTelemetria) {
      const cartoesSensores = SENSORES_TELEMETRIA.map((sensorDef) => {
        const dados = ativo.telemetria?.[sensorDef.chave];
        if (!dados) return null;

        const percentualBruto =
          dados.limite > 0 ? (dados.valor / dados.limite) * 100 : 0;
        const percentual = Math.min(
          100,
          Math.max(0, Math.round(percentualBruto)),
        );
        const classe = classificarPercentualSensor(percentualBruto);

        const barra = criarElemento("div", {
          classe: "barra-progresso",
          atributos: {
            role: "progressbar",
            "aria-label": `${sensorDef.titulo}: ${percentual}% do limite`,
            "aria-valuemin": "0",
            "aria-valuemax": "100",
            "aria-valuenow": String(percentual),
          },
          filhos: [
            criarElemento("span", {
              classe: `barra-progresso__preenchimento barra-progresso__preenchimento--${classe}`,
              atributos: { style: `width: ${percentual}%` },
            }),
          ],
        });

        return criarElemento("article", {
          classe: `cartao-telemetria cartao-telemetria--${classe}`,
          filhos: [
            criarElemento("div", {
              classe: "cartao-telemetria__topo",
              filhos: [
                criarElemento("h3", { texto: sensorDef.titulo }),
                criarElemento("span", {
                  classe: `pilula pilula--${classe}`,
                  texto: `${percentual}%`,
                }),
              ],
            }),
            criarElemento("p", {
              classe: "cartao-telemetria__valor",
              texto: formatarValorSensor(dados.valor, dados.unidade),
            }),
            barra,
            criarElemento("p", {
              classe: "cartao-telemetria__faixa",
              texto: dados.faixa,
            }),
          ],
        });
      }).filter(Boolean);

      dom.gradeTelemetria.replaceChildren(...cartoesSensores);
    }

    if (dom.tabelaFichaTecnica) {
      const linhas = Object.entries(ativo.fichaTecnica || {}).map(
        ([parametro, valor]) =>
          criarElemento("tr", {
            filhos: [
              criarElemento("th", {
                texto: parametro,
                atributos: { scope: "row" },
              }),
              criarElemento("td", { texto: String(valor) }),
            ],
          }),
      );
      dom.tabelaFichaTecnica.replaceChildren(...linhas);
    }

    if (dom.listaHistorico) {
      const itens = (ativo.historico || []).map((evento) => {
        const nivelSlug = slugEstado(evento.nivel);
        return criarElemento("li", {
          classe: `item-historico item-historico--${nivelSlug}`,
          filhos: [
            criarElemento("div", {
              classe: "item-historico__topo",
              filhos: [
                criarElemento("span", {
                  classe: `pilula pilula--${nivelSlug}`,
                  texto: evento.nivel,
                }),
                criarElemento("time", {
                  classe: "item-historico__data",
                  texto: evento.data,
                }),
              ],
            }),
            criarElemento("p", {
              classe: "item-historico__descricao",
              texto: evento.descricao,
            }),
          ],
        });
      });

      dom.listaHistorico.replaceChildren(...itens);
    }
  }

  /* =========================================================
     8. VALIDAÇÃO DE FORMULÁRIOS
     ========================================================= */
  function definirErroCampo(campo, spanErro, mensagem) {
    if (!campo || !spanErro) return;
    const invalido = Boolean(mensagem);
    spanErro.textContent = mensagem || "";
    campo.setAttribute("aria-invalid", String(invalido));
    campo.classList.toggle("campo-invalido", invalido);
  }

  function limparErroCampo(campo, spanErro) {
    definirErroCampo(campo, spanErro, "");
  }

  /* =========================================================
     9. TELA 3: ORDEM DE SERVIÇO (OS) + RASCUNHO LOCAL
     ========================================================= */
  function atualizarContadorDiagnostico() {
    if (!dom.osDiagnostico || !dom.contadorDiagnostico) return;
    const tamanho = sanitizarTexto(dom.osDiagnostico.value).length;
    if (tamanho >= MIN_DIAGNOSTICO) {
      dom.contadorDiagnostico.textContent = `${tamanho} caracteres (mínimo atingido)`;
      dom.contadorDiagnostico.classList.add("esta-valido");
    } else {
      dom.contadorDiagnostico.textContent = `${tamanho} / ${MIN_DIAGNOSTICO} caracteres mínimos`;
      dom.contadorDiagnostico.classList.remove("esta-valido");
    }
  }

  function validarCampoOs(nomeCampo) {
    switch (nomeCampo) {
      case "equipamento": {
        const valor = dom.osEquipamento?.value || "";
        const msg = ATIVOS_POR_ID.has(valor)
          ? ""
          : "Selecione um equipamento válido da planta.";
        definirErroCampo(dom.osEquipamento, dom.erroOsEquipamento, msg);
        return !msg;
      }
      case "prioridade": {
        const valor = dom.osPrioridade?.value || "";
        const msg = PRIORIDADES_VALIDAS.has(valor)
          ? ""
          : "Selecione a prioridade do atendimento.";
        definirErroCampo(dom.osPrioridade, dom.erroOsPrioridade, msg);
        return !msg;
      }
      case "nome": {
        const valor = sanitizarTexto(dom.osNome?.value);
        const msg =
          valor.length >= 3
            ? ""
            : "Informe o nome completo do solicitante (mínimo 3 caracteres).";
        definirErroCampo(dom.osNome, dom.erroOsNome, msg);
        return !msg;
      }
      case "email": {
        const valor = sanitizarTexto(dom.osEmail?.value);
        const msg = REGEX_EMAIL.test(valor)
          ? ""
          : "Informe um e-mail corporativo válido.";
        definirErroCampo(dom.osEmail, dom.erroOsEmail, msg);
        return !msg;
      }
      case "telefone": {
        const digitos = String(dom.osTelefone?.value ?? "").replace(/\D/g, "");
        const msg =
          digitos.length >= 10
            ? ""
            : "Informe um telefone ou WhatsApp válido com DDD (mínimo 10 dígitos).";
        definirErroCampo(dom.osTelefone, dom.erroOsTelefone, msg);
        return !msg;
      }
      case "diagnostico": {
        const valor = sanitizarTexto(dom.osDiagnostico?.value);
        const msg =
          valor.length >= MIN_DIAGNOSTICO
            ? ""
            : `Descreva os sintomas com pelo menos ${MIN_DIAGNOSTICO} caracteres.`;
        definirErroCampo(dom.osDiagnostico, dom.erroOsDiagnostico, msg);
        return !msg;
      }
      default:
        return true;
    }
  }

  function lerDadosFormularioOs() {
    return {
      equipamento: dom.osEquipamento?.value || "",
      prioridade: dom.osPrioridade?.value || "",
      nome: sanitizarTexto(dom.osNome?.value),
      email: sanitizarTexto(dom.osEmail?.value),
      telefone: formatarTelefoneBr(dom.osTelefone?.value),
      diagnostico: sanitizarTexto(dom.osDiagnostico?.value),
    };
  }

  function rascunhoTemConteudo(rascunho) {
    if (!rascunho || typeof rascunho !== "object") return false;
    return Object.values(rascunho).some(
      (valor) => sanitizarTexto(valor).length > 0,
    );
  }

  function salvarRascunhoAutomatico() {
    const dados = lerDadosFormularioOs();
    if (!rascunhoTemConteudo(dados)) {
      Storage.remover(CHAVES_STORAGE.rascunhoOs);
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = true;
      return false;
    }
    return Storage.salvar(CHAVES_STORAGE.rascunhoOs, dados);
  }

  function recuperarRascunhoOs() {
    const rascunho = Storage.ler(
      CHAVES_STORAGE.rascunhoOs,
      null,
      (v) => v && typeof v === "object",
    );
    if (!rascunhoTemConteudo(rascunho)) {
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = true;
      return;
    }

    if (dom.osEquipamento && ATIVOS_POR_ID.has(rascunho.equipamento)) {
      dom.osEquipamento.value = rascunho.equipamento;
    }
    if (dom.osPrioridade && PRIORIDADES_VALIDAS.has(rascunho.prioridade)) {
      dom.osPrioridade.value = rascunho.prioridade;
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
      [dom.osEquipamento, dom.erroOsEquipamento],
      [dom.osPrioridade, dom.erroOsPrioridade],
      [dom.osNome, dom.erroOsNome],
      [dom.osEmail, dom.erroOsEmail],
      [dom.osTelefone, dom.erroOsTelefone],
      [dom.osDiagnostico, dom.erroOsDiagnostico],
    ].forEach(([campo, erro]) => limparErroCampo(campo, erro));

    atualizarContadorDiagnostico();

    if (removerRascunho) {
      Storage.remover(CHAVES_STORAGE.rascunhoOs);
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = true;
    }
  }

  function gerarProximoProtocoloOs() {
    const ano = new Date().getFullYear();
    const maiorNumero = estado.ordensServico.reduce((max, item) => {
      const match = String(item.protocolo).match(/(\d+)$/);
      const num = match ? Number.parseInt(match[1], 10) : 0;
      return Number.isNaN(num) ? max : Math.max(max, num);
    }, 0);

    return `OS-${ano}-${String(maiorNumero + 1).padStart(3, "0")}`;
  }

  function renderizarListaOs() {
    const qtd = estado.ordensServico.length;
    if (dom.navOs) dom.navOs.textContent = String(qtd);
    if (dom.resumoQtdOs) {
      dom.resumoQtdOs.textContent =
        qtd === 1 ? "1 registro" : `${qtd} registros`;
    }
    if (!dom.listaOs) return;

    if (qtd === 0) {
      dom.listaOs.replaceChildren(
        criarElemento("p", {
          classe: "estado-lista-vazia",
          texto: "Nenhuma Ordem de Serviço registrada até o momento.",
        }),
      );
      return;
    }

    const cartoes = estado.ordensServico.map((os) => {
      const classePrio = classePrioridade(os.prioridade);
      return criarElemento("article", {
        classe: `cartao-os cartao-os--${classePrio}`,
        filhos: [
          criarElemento("div", {
            classe: "cartao-os__topo",
            filhos: [
              criarElemento("span", {
                classe: "codigo-ativo",
                texto: os.protocolo,
              }),
              criarElemento("span", {
                classe: `pilula pilula--${classePrio}`,
                texto: os.prioridade,
              }),
            ],
          }),
          criarElemento("h3", {
            classe: "cartao-os__equipamento",
            texto: `${os.equipamentoId} — ${os.equipamentoNome}`,
          }),
          criarElemento("p", {
            classe: "cartao-os__diagnostico",
            texto: os.diagnostico,
          }),
          criarElemento("div", {
            classe: "cartao-os__rodape",
            filhos: [
              criarElemento("span", {
                texto: `${os.nome} • ${os.telefone} • ${os.email}`,
              }),
              criarElemento("time", { texto: os.criadaEm }),
            ],
          }),
        ],
      });
    });

    dom.listaOs.replaceChildren(...cartoes);
  }

  function tratarEnvioOs(evento) {
    evento.preventDefault();

    const campos = [
      ["equipamento", dom.osEquipamento],
      ["prioridade", dom.osPrioridade],
      ["nome", dom.osNome],
      ["email", dom.osEmail],
      ["telefone", dom.osTelefone],
      ["diagnostico", dom.osDiagnostico],
    ];

    let primeiroInvalido = null;
    campos.forEach(([chave, elemento]) => {
      const valido = validarCampoOs(chave);
      if (!valido && !primeiroInvalido) {
        primeiroInvalido = elemento;
      }
    });

    if (primeiroInvalido) {
      primeiroInvalido.focus();
      exibirToast("Revise os campos destacados antes de emitir a OS.");
      return;
    }

    const dados = lerDadosFormularioOs();
    const ativo = ATIVOS_POR_ID.get(dados.equipamento);
    const novaOs = sanitizarItemOs({
      protocolo: gerarProximoProtocoloOs(),
      equipamentoId: ativo.id,
      equipamentoNome: ativo.nome,
      prioridade: dados.prioridade,
      nome: dados.nome,
      email: dados.email,
      telefone: dados.telefone,
      diagnostico: dados.diagnostico,
      criadaEm: formatarDataHoraAtual(),
    });

    if (!novaOs) return;

    estado.ordensServico.unshift(novaOs);
    Storage.salvar(CHAVES_STORAGE.listaOs, estado.ordensServico);

    ativo.historico.unshift({
      data: novaOs.criadaEm,
      nivel: novaOs.prioridade === "Crítica" ? "Falha" : "Atenção",
      descricao: `OS ${novaOs.protocolo} (${novaOs.prioridade}) aberta por ${novaOs.nome}: ${novaOs.diagnostico}`,
    });

    limparFormularioOs(true);
    renderizarListaOs();
    exibirToast(`Ordem de Serviço ${novaOs.protocolo} emitida com sucesso.`);
  }

  /* =========================================================
     10. TELA 4: COMUNICADOS & DECISÕES
     ========================================================= */
  function validarCampoComunicado(nomeCampo) {
    switch (nomeCampo) {
      case "titulo": {
        const valor = sanitizarTexto(dom.comTitulo?.value);
        const msg =
          valor.length >= 5
            ? ""
            : "Informe um título claro (mínimo 5 caracteres).";
        definirErroCampo(dom.comTitulo, dom.erroComTitulo, msg);
        return !msg;
      }
      case "categoria": {
        const valor = dom.comCategoria?.value || "";
        const msg = CATEGORIAS_VALIDAS.has(valor)
          ? ""
          : "Selecione a categoria do comunicado.";
        definirErroCampo(dom.comCategoria, dom.erroComCategoria, msg);
        return !msg;
      }
      case "autor": {
        const valor = sanitizarTexto(dom.comAutor?.value);
        const msg =
          valor.length >= 3
            ? ""
            : "Informe o responsável ou setor (mínimo 3 caracteres).";
        definirErroCampo(dom.comAutor, dom.erroComAutor, msg);
        return !msg;
      }
      case "mensagem": {
        const valor = sanitizarTexto(dom.comMensagem?.value);
        const msg =
          valor.length >= 10
            ? ""
            : "Detalhe a diretriz com pelo menos 10 caracteres.";
        definirErroCampo(dom.comMensagem, dom.erroComMensagem, msg);
        return !msg;
      }
      default:
        return true;
    }
  }

  function atualizarFiltroCategoria(categoria) {
    estado.filtroCategoria = categoria;
    dom.chipsCategoria.forEach((chip) => {
      const ativo = chip.dataset.categoria === categoria;
      chip.classList.toggle("esta-ativo", ativo);
      chip.setAttribute("aria-pressed", String(ativo));
    });
    renderizarMuralComunicados();
  }

  function renderizarMuralComunicados() {
    if (dom.navComunicados) {
      dom.navComunicados.textContent = String(estado.comunicados.length);
    }
    if (!dom.muralComunicados) return;

    const filtrados =
      estado.filtroCategoria === "todas"
        ? estado.comunicados
        : estado.comunicados.filter(
            (item) => item.categoria === estado.filtroCategoria,
          );

    if (filtrados.length === 0) {
      dom.muralComunicados.replaceChildren(
        criarElemento("p", {
          classe: "estado-lista-vazia",
          texto: "Nenhum comunicado encontrado para a categoria selecionada.",
        }),
      );
      return;
    }

    const cartoes = filtrados.map((item) => {
      const classeCat = classeCategoria(item.categoria);
      return criarElemento("article", {
        classe: "cartao-comunicado",
        filhos: [
          criarElemento("div", {
            classe: "cartao-comunicado__topo",
            filhos: [
              criarElemento("span", {
                classe: `pilula pilula--${classeCat}`,
                texto: item.categoria,
              }),
              criarElemento("time", { texto: item.data }),
            ],
          }),
          criarElemento("h3", {
            classe: "cartao-comunicado__titulo",
            texto: item.titulo,
          }),
          criarElemento("p", {
            classe: "cartao-comunicado__mensagem",
            texto: item.mensagem,
          }),
          criarElemento("p", {
            classe: "cartao-comunicado__rodape",
            texto: `Responsável: ${item.autor}`,
          }),
        ],
      });
    });

    dom.muralComunicados.replaceChildren(...cartoes);
  }

  function tratarEnvioComunicado(evento) {
    evento.preventDefault();

    const campos = [
      ["titulo", dom.comTitulo],
      ["categoria", dom.comCategoria],
      ["autor", dom.comAutor],
      ["mensagem", dom.comMensagem],
    ];

    let primeiroInvalido = null;
    campos.forEach(([chave, elemento]) => {
      const valido = validarCampoComunicado(chave);
      if (!valido && !primeiroInvalido) {
        primeiroInvalido = elemento;
      }
    });

    if (primeiroInvalido) {
      primeiroInvalido.focus();
      exibirToast("Preencha todos os campos obrigatórios do comunicado.");
      return;
    }

    const novoComunicado = sanitizarItemComunicado({
      id: `COM-${Date.now()}`,
      titulo: dom.comTitulo.value,
      categoria: dom.comCategoria.value,
      autor: dom.comAutor.value,
      mensagem: dom.comMensagem.value,
      data: formatarDataHoraAtual(),
    });

    if (!novoComunicado) return;

    estado.comunicados.unshift(novoComunicado);
    Storage.salvar(CHAVES_STORAGE.comunicados, estado.comunicados);

    dom.formComunicado?.reset();
    [
      [dom.comTitulo, dom.erroComTitulo],
      [dom.comCategoria, dom.erroComCategoria],
      [dom.comAutor, dom.erroComAutor],
      [dom.comMensagem, dom.erroComMensagem],
    ].forEach(([campo, erro]) => limparErroCampo(campo, erro));

    if (
      estado.filtroCategoria !== "todas" &&
      estado.filtroCategoria !== novoComunicado.categoria
    ) {
      atualizarFiltroCategoria("todas");
    } else {
      renderizarMuralComunicados();
    }

    exibirToast("Comunicado publicado no mural operacional.");
  }

  /* =========================================================
     11. REGISTRO DE EVENTOS
     ========================================================= */
  function registrarEventos() {
    dom.botoesNav.forEach((btn) => {
      btn.addEventListener("click", () => {
        navegarParaTela(btn.dataset.tela, { moverFoco: true });
      });
    });

    dom.linksTela.forEach((link) => {
      link.addEventListener("click", (evento) => {
        evento.preventDefault();
        navegarParaTela(link.dataset.irTela, { moverFoco: true });
      });
    });

    dom.btnTecnico?.addEventListener("click", () => aplicarPerfil("tecnico"));
    dom.btnEngenheiro?.addEventListener("click", () =>
      aplicarPerfil("engenheiro"),
    );

    dom.btnInspecionarCritico?.addEventListener("click", () => {
      if (estado.ativoCriticoAtualId) {
        abrirDetalheAtivo(estado.ativoCriticoAtualId);
      }
    });

    dom.btnOsCritico?.addEventListener("click", () => {
      if (estado.ativoCriticoAtualId) {
        abrirOsParaAtivo(estado.ativoCriticoAtualId);
      }
    });

    dom.filtroBusca?.addEventListener("input", renderizarGradeAtivos);
    dom.filtroSetor?.addEventListener("change", renderizarGradeAtivos);
    dom.btnLimparFiltros?.addEventListener("click", limparFiltrosMonitoramento);
    dom.btnRedefinirVazio?.addEventListener(
      "click",
      limparFiltrosMonitoramento,
    );

    dom.chipsEstado.forEach((chip) => {
      chip.addEventListener("click", () => {
        estado.filtroEstado = chip.dataset.estado || "todos";
        dom.chipsEstado.forEach((item) => {
          const ativo = item === chip;
          item.classList.toggle("esta-ativo", ativo);
          item.setAttribute("aria-pressed", String(ativo));
        });
        renderizarGradeAtivos();
      });
    });

    dom.gradeAtivos?.addEventListener("click", (evento) => {
      const botao = evento.target.closest("button[data-acao]");
      if (!botao) return;
      const { acao, ativoId } = botao.dataset;
      if (acao === "inspecionar") abrirDetalheAtivo(ativoId);
      if (acao === "abrir-os") abrirOsParaAtivo(ativoId);
    });

    dom.seletorAtivoDetalhe?.addEventListener("change", (evento) => {
      renderizarDetalheAtivo(evento.target.value);
    });

    dom.btnDetalheAbrirOs?.addEventListener("click", () => {
      abrirOsParaAtivo(estado.ativoSelecionadoId);
    });

    // Formulário de Ordem de Serviço (validação em tempo real + rascunho)
    dom.osEquipamento?.addEventListener("change", () => {
      validarCampoOs("equipamento");
      salvarRascunhoAutomatico();
    });

    dom.osPrioridade?.addEventListener("change", () => {
      validarCampoOs("prioridade");
      salvarRascunhoAutomatico();
    });

    dom.osNome?.addEventListener("input", () => {
      if (dom.osNome.getAttribute("aria-invalid") === "true") {
        validarCampoOs("nome");
      }
      salvarRascunhoAutomatico();
    });
    dom.osNome?.addEventListener("blur", () => validarCampoOs("nome"));

    dom.osEmail?.addEventListener("input", () => {
      if (dom.osEmail.getAttribute("aria-invalid") === "true") {
        validarCampoOs("email");
      }
      salvarRascunhoAutomatico();
    });
    dom.osEmail?.addEventListener("blur", () => validarCampoOs("email"));

    dom.osTelefone?.addEventListener("input", () => {
      dom.osTelefone.value = formatarTelefoneBr(dom.osTelefone.value);
      if (dom.osTelefone.getAttribute("aria-invalid") === "true") {
        validarCampoOs("telefone");
      }
      salvarRascunhoAutomatico();
    });
    dom.osTelefone?.addEventListener("blur", () => validarCampoOs("telefone"));

    dom.osDiagnostico?.addEventListener("input", () => {
      atualizarContadorDiagnostico();
      if (dom.osDiagnostico.getAttribute("aria-invalid") === "true") {
        validarCampoOs("diagnostico");
      }
      salvarRascunhoAutomatico();
    });
    dom.osDiagnostico?.addEventListener("blur", () =>
      validarCampoOs("diagnostico"),
    );

    dom.btnSalvarRascunho?.addEventListener("click", () => {
      if (salvarRascunhoAutomatico()) {
        if (dom.avisoRascunho) dom.avisoRascunho.hidden = false;
        exibirToast("Rascunho da OS salvo no navegador.");
      } else {
        exibirToast("Preencha ao menos um campo para salvar o rascunho.");
      }
    });

    dom.btnLimparOs?.addEventListener("click", () => {
      limparFormularioOs(false);
      exibirToast("Campos do formulário limpos.");
    });

    dom.btnDescartarRascunho?.addEventListener("click", () => {
      limparFormularioOs(true);
      exibirToast("Rascunho descartado do armazenamento local.");
    });

    dom.formOs?.addEventListener("submit", tratarEnvioOs);

    // Formulário de Comunicados
    dom.comTitulo?.addEventListener("input", () => {
      if (dom.comTitulo.getAttribute("aria-invalid") === "true") {
        validarCampoComunicado("titulo");
      }
    });
    dom.comTitulo?.addEventListener("blur", () =>
      validarCampoComunicado("titulo"),
    );

    dom.comCategoria?.addEventListener("change", () =>
      validarCampoComunicado("categoria"),
    );

    dom.comAutor?.addEventListener("input", () => {
      if (dom.comAutor.getAttribute("aria-invalid") === "true") {
        validarCampoComunicado("autor");
      }
    });
    dom.comAutor?.addEventListener("blur", () =>
      validarCampoComunicado("autor"),
    );

    dom.comMensagem?.addEventListener("input", () => {
      if (dom.comMensagem.getAttribute("aria-invalid") === "true") {
        validarCampoComunicado("mensagem");
      }
    });
    dom.comMensagem?.addEventListener("blur", () =>
      validarCampoComunicado("mensagem"),
    );

    dom.formComunicado?.addEventListener("submit", tratarEnvioComunicado);

    dom.chipsCategoria.forEach((chip) => {
      chip.addEventListener("click", () => {
        atualizarFiltroCategoria(chip.dataset.categoria || "todas");
      });
    });
  }

  /* =========================================================
     12. INICIALIZAÇÃO
     ========================================================= */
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

    popularSeletoresBase();
    iniciarRelogio();

    const perfilSalvo = Storage.ler(
      CHAVES_STORAGE.perfil,
      document.body.dataset.perfil || "tecnico",
      (v) => v === "tecnico" || v === "engenheiro",
    );
    aplicarPerfil(perfilSalvo, false);

    renderizarResumoPlanta();
    renderizarGradeAtivos();
    renderizarDetalheAtivo(estado.ativoSelecionadoId);
    recuperarRascunhoOs();
    renderizarListaOs();
    renderizarMuralComunicados();

    registrarEventos();
    navegarParaTela("monitoramento", { moverFoco: false });
    atualizarIconesLucide();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializar);
  } else {
    inicializar();
  }
})();
