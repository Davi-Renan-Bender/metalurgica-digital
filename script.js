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
        imagem: "robo.svg",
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
        imagem: "robo.svg",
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
        imagem: "robo.svg",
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
        imagem: "robo.svg",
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
        imagem: "robo.svg",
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
        imagem: "robo.svg",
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
  const IMAGEM_PADRAO_ATIVO = "robo.svg";
  const MIN_DIAGNOSTICO = 15;

  const ATIVOS_POR_ID = new Map(ATIVOS_PLANTA.map((a) => [a.id, a]));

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

  function calcularSeveridadeSensor(chave, sensor) {
    const limite = Number(sensor.limite) || 1;
    const razao = Number(sensor.valor) / limite;
    if (razao >= 0.95) return "falha";
    if (chave === "vibracao" ? razao >= 0.6 : razao >= 0.78) return "atencao";
    return "ok";
  }

  function rotuloSeveridade(nivel) {
    if (nivel === "falha") return "Crítico";
    if (nivel === "atencao") return "Atenção";
    return "Normal";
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

  function configurarFallbackImagem(imgEl) {
    if (!imgEl || imgEl.dataset.fallbackConfigurado === "1") return;
    imgEl.dataset.fallbackConfigurado = "1";
    imgEl.addEventListener("error", () => {
      if (imgEl.dataset.tentouRaiz === "1") return;
      imgEl.dataset.tentouRaiz = "1";
      imgEl.src = "robo.svg";
    });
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
      id:
        sanitizarTexto(item.id) ||
        `COM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      titulo,
      categoria,
      autor: sanitizarTexto(item.autor) || "Equipe Operacional",
      mensagem,
      data: sanitizarTexto(item.data) || formatarDataHoraAtual(),
    };
  }

  function lerStorage(chave) {
    try {
      return window.localStorage.getItem(chave);
    } catch {
      return null;
    }
  }

  function salvarStorage(chave, valor) {
    try {
      const serializado =
        typeof valor === "string" ? valor : JSON.stringify(valor);
      window.localStorage.setItem(chave, serializado);
    } catch {
      // Armazenamento indisponível em navegação restrita
    }
  }

  function removerStorage(chave) {
    try {
      window.localStorage.removeItem(chave);
    } catch {
      // Ignora erro de storage indisponível
    }
  }

  /* Preserva lista vazia [] quando o usuário apaga intencionalmente todos os itens */
  function carregarListaPersistida(chave, padrao, sanitizador) {
    const bruto = lerStorage(chave);
    if (bruto === null) return clonar(padrao);

    try {
      const parsed = JSON.parse(bruto);
      if (!Array.isArray(parsed)) return clonar(padrao);
      return parsed.map(sanitizador).filter(Boolean);
    } catch {
      return clonar(padrao);
    }
  }

  /* =========================================================
     4. ESTADO DA APLICAÇÃO E REFERÊNCIAS DO DOM
     ========================================================= */
  const estado = {
    telaAtual: "monitoramento",
    perfil:
      lerStorage(CHAVES_STORAGE.perfil) === "engenheiro"
        ? "engenheiro"
        : "tecnico",
    ativoSelecionadoId:
      ATIVOS_PLANTA.find((a) => a.estado === "Falha")?.id ||
      ATIVOS_PLANTA[0].id,
    filtros: {
      busca: "",
      setor: "",
      estado: "todos",
    },
    categoriaComunicado: "todas",
    ordensServico: carregarListaPersistida(
      CHAVES_STORAGE.listaOs,
      OS_INICIAIS,
      sanitizarItemOs,
    ),
    comunicados: carregarListaPersistida(
      CHAVES_STORAGE.comunicados,
      COMUNICADOS_INICIAIS,
      sanitizarItemComunicado,
    ),
    timerToast: null,
  };

  const dom = {
    body: document.body,
    areaConteudo: document.getElementById("conteudo-principal"),
    relogioLocal: document.getElementById("relogio-local"),
    btnPerfilTecnico: document.getElementById("btn-perfil-tecnico"),
    btnPerfilEngenheiro: document.getElementById("btn-perfil-engenheiro"),
    perfilIcone: document.getElementById("perfil-icone"),
    perfilTitulo: document.getElementById("perfil-titulo"),
    perfilDescricao: document.getElementById("perfil-descricao"),
    heroRoboImagem: document.getElementById("hero-robo-imagem"),

    telas: {
      monitoramento: document.getElementById("tela-monitoramento"),
      detalhe: document.getElementById("tela-detalhe"),
      "ordem-servico": document.getElementById("tela-ordem-servico"),
      comunicados: document.getElementById("tela-comunicados"),
    },

    navItens: Array.from(document.querySelectorAll(".barra-inferior__item")),
    navQtdFalhas: document.getElementById("nav-qtd-falhas"),
    navQtdOs: document.getElementById("nav-qtd-os"),
    navQtdComunicados: document.getElementById("nav-qtd-comunicados"),

    // Tela 1 - Monitoramento
    bannerCritico: document.getElementById("banner-critico"),
    bannerCriticoSinal: document.getElementById("banner-critico-sinal"),
    tituloAlertaCritico: document.getElementById("titulo-alerta-critico"),
    textoQtdCriticos: document.getElementById("texto-qtd-criticos"),
    ativoCriticoNome: document.getElementById("ativo-critico-nome"),
    ativoCriticoResumo: document.getElementById("ativo-critico-resumo"),
    btnInspecionarCritico: document.getElementById("btn-inspecionar-critico"),
    btnOsCritico: document.getElementById("btn-os-critico"),

    kpiOee: document.getElementById("kpi-oee"),
    kpiOk: document.getElementById("kpi-ok"),
    kpiTotal: document.getElementById("kpi-total"),
    kpiAtencao: document.getElementById("kpi-atencao"),
    kpiFalha: document.getElementById("kpi-falha"),
    gradeOeeSetores: document.getElementById("grade-oee-setores"),

    filtroBusca: document.getElementById("filtro-busca"),
    filtroSetor: document.getElementById("filtro-setor"),
    btnLimparFiltros: document.getElementById("btn-limpar-filtros"),
    chipsEstado: Array.from(
      document.querySelectorAll(".filtros-estado .chip-estado"),
    ),
    anuncioResultados: document.getElementById("anuncio-resultados"),
    gradeAtivos: document.getElementById("grade-ativos"),
    estadoVazio: document.getElementById("estado-vazio"),
    btnRedefinirVazio: document.getElementById("btn-redefinir-vazio"),

    // Tela 2 - Detalhe
    detalheCodigo: document.getElementById("detalhe-codigo"),
    detalheBadge: document.getElementById("detalhe-badge"),
    tituloDetalhe: document.getElementById("titulo-detalhe"),
    detalheSubtitulo: document.getElementById("detalhe-subtitulo"),
    seletorAtivoDetalhe: document.getElementById("seletor-ativo-detalhe"),
    btnDetalheAbrirOs: document.getElementById("btn-detalhe-abrir-os"),
    detalheDiagnostico: document.getElementById("detalhe-diagnostico"),
    visualAtivoCodigo: document.getElementById("visual-ativo-codigo"),
    visualAtivoOee: document.getElementById("visual-ativo-oee"),
    visualAtivoImagem: document.getElementById("visual-ativo-imagem"),
    visualAtivoLegenda: document.getElementById("visual-ativo-legenda"),
    gradeTelemetria: document.getElementById("grade-telemetria"),
    tabelaFichaTecnica: document.getElementById("tabela-ficha-tecnica"),
    listaHistorico: document.getElementById("lista-historico"),

    // Tela 3 - OS
    avisoRascunho: document.getElementById("aviso-rascunho"),
    btnDescartarRascunho: document.getElementById("btn-descartar-rascunho"),
    formOs: document.getElementById("form-os"),
    osEquipamento: document.getElementById("os-equipamento"),
    osPrioridade: document.getElementById("os-prioridade"),
    osNome: document.getElementById("os-nome"),
    osEmail: document.getElementById("os-email"),
    osTelefone: document.getElementById("os-telefone"),
    osDiagnostico: document.getElementById("os-diagnostico"),
    contadorDiagnostico: document.getElementById("contador-diagnostico"),
    btnSalvarRascunho: document.getElementById("btn-salvar-rascunho"),
    btnLimparOs: document.getElementById("btn-limpar-os"),
    resumoQtdOs: document.getElementById("resumo-qtd-os"),
    listaOs: document.getElementById("lista-os"),

    // Tela 4 - Comunicados
    formComunicado: document.getElementById("form-comunicado"),
    comTitulo: document.getElementById("com-titulo"),
    comCategoria: document.getElementById("com-categoria"),
    comAutor: document.getElementById("com-autor"),
    comMensagem: document.getElementById("com-mensagem"),
    chipsCategoria: Array.from(
      document.querySelectorAll(".filtros-categoria .chip-estado"),
    ),
    muralComunicados: document.getElementById("mural-comunicados"),

    // Toast
    toastAviso: document.getElementById("toast-aviso"),
  };

  /* =========================================================
     5. TOAST COM SUPORTE A "DESFAZER"
     ========================================================= */
  function exibirToast(mensagem, acao = null) {
    if (!dom.toastAviso) return;
    if (estado.timerToast) {
      window.clearTimeout(estado.timerToast);
      estado.timerToast = null;
    }

    dom.toastAviso.replaceChildren(criarElemento("span", { texto: mensagem }));

    if (acao && typeof acao.aoClicar === "function") {
      const btnAcao = criarElemento("button", {
        classe: "toast-aviso__btn",
        tipo: "button",
        texto: acao.rotulo || "Desfazer",
      });
      btnAcao.addEventListener("click", () => {
        if (estado.timerToast) {
          window.clearTimeout(estado.timerToast);
          estado.timerToast = null;
        }
        dom.toastAviso.hidden = true;
        acao.aoClicar();
      });
      dom.toastAviso.append(btnAcao);
    }

    dom.toastAviso.hidden = false;
    estado.timerToast = window.setTimeout(
      () => {
        dom.toastAviso.hidden = true;
        estado.timerToast = null;
      },
      acao ? 6500 : 3800,
    );
  }

  /* =========================================================
     6. NAVEGAÇÃO, RELÓGIO E PERFIL DE OPERAÇÃO
     ========================================================= */
  function atualizarRelogio() {
    if (dom.relogioLocal) {
      dom.relogioLocal.textContent = formatarHoraAtual();
    }
  }

  function atualizarContadoresNavegacao() {
    const qtdFalhas = ATIVOS_PLANTA.filter((a) => a.estado === "Falha").length;

    if (dom.navQtdFalhas) {
      dom.navQtdFalhas.textContent = String(qtdFalhas);
      dom.navQtdFalhas.hidden = qtdFalhas === 0;
    }
    if (dom.navQtdOs) {
      dom.navQtdOs.textContent = String(estado.ordensServico.length);
    }
    if (dom.navQtdComunicados) {
      dom.navQtdComunicados.textContent = String(estado.comunicados.length);
    }
  }

  function aplicarPerfil(perfil) {
    const chavePerfil = perfil === "engenheiro" ? "engenheiro" : "tecnico";
    const info = PERFIS[chavePerfil];
    estado.perfil = chavePerfil;
    dom.body.dataset.perfil = chavePerfil;
    salvarStorage(CHAVES_STORAGE.perfil, chavePerfil);

    if (dom.btnPerfilTecnico && dom.btnPerfilEngenheiro) {
      const ehTecnico = chavePerfil === "tecnico";
      dom.btnPerfilTecnico.classList.toggle("esta-ativo", ehTecnico);
      dom.btnPerfilTecnico.setAttribute("aria-pressed", String(ehTecnico));
      dom.btnPerfilEngenheiro.classList.toggle("esta-ativo", !ehTecnico);
      dom.btnPerfilEngenheiro.setAttribute("aria-pressed", String(!ehTecnico));
    }

    if (dom.perfilIcone) {
      dom.perfilIcone.replaceChildren(criarIconeLucide(info.icone, "md"));
    }
    if (dom.perfilTitulo) dom.perfilTitulo.textContent = info.titulo;
    if (dom.perfilDescricao) dom.perfilDescricao.textContent = info.descricao;

    atualizarIconesLucide();
  }

  function navegarPara(nomeTela, opcoes = {}) {
    if (!dom.telas[nomeTela]) return;
    estado.telaAtual = nomeTela;

    Object.entries(dom.telas).forEach(([chave, secao]) => {
      if (secao) secao.hidden = chave !== nomeTela;
    });

    dom.navItens.forEach((btn) => {
      const ativo = btn.dataset.tela === nomeTela;
      btn.classList.toggle("esta-atual", ativo);
      if (ativo) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    document.title = TITULOS_TELAS[nomeTela] || TITULOS_TELAS.monitoramento;

    if (nomeTela === "detalhe") {
      renderizarDetalhe(estado.ativoSelecionadoId);
    } else if (nomeTela === "ordem-servico") {
      renderizarListaOs();
    } else if (nomeTela === "comunicados") {
      renderizarComunicados();
    }

    if (!opcoes.semRolagem) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (!opcoes.semFoco && dom.areaConteudo) {
      dom.areaConteudo.focus({ preventScroll: true });
    }
  }

  function abrirDetalheAtivo(ativoId) {
    if (ATIVOS_POR_ID.has(ativoId)) {
      estado.ativoSelecionadoId = ativoId;
    }
    navegarPara("detalhe");
  }

  function abrirOsParaAtivo(ativoId) {
    const ativo = ATIVOS_POR_ID.get(ativoId);
    navegarPara("ordem-servico");
    if (ativo && dom.osEquipamento && dom.osPrioridade) {
      dom.osEquipamento.value = ativo.id;
      dom.osPrioridade.value = obterPrioridadeSugerida(ativo.estado);
      validarCampoOs(dom.osEquipamento);
      validarCampoOs(dom.osPrioridade);
      salvarRascunhoOsSilencioso();
      dom.osNome?.focus();
    }
  }

  /* =========================================================
     7. TELA 1: MONITORAMENTO, KPIs, OEE POR SETOR E FILTROS
     ========================================================= */
  function popularSeletoresDeAtivosESetores() {
    const setores = [...new Set(ATIVOS_PLANTA.map((a) => a.setor))];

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
        ...ATIVOS_PLANTA.map((a) =>
          criarElemento("option", {
            valor: a.id,
            texto: `${a.id} — ${a.nome}`,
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
        ...ATIVOS_PLANTA.map((a) =>
          criarElemento("option", {
            valor: a.id,
            texto: `${a.id} — ${a.nome} (${a.estado})`,
          }),
        ),
      );
    }
  }

  function renderizarBannerEKpis() {
    const total = ATIVOS_PLANTA.length;
    const ativosOk = ATIVOS_PLANTA.filter((a) => a.estado === "Ok");
    const ativosAtencao = ATIVOS_PLANTA.filter((a) => a.estado === "Atenção");
    const ativosFalha = ATIVOS_PLANTA.filter((a) => a.estado === "Falha");

    const mediaOee =
      total > 0 ? ATIVOS_PLANTA.reduce((acc, a) => acc + a.oee, 0) / total : 0;

    if (dom.kpiOee)
      dom.kpiOee.textContent = `${FORMATADOR_DECIMAL.format(mediaOee)}%`;
    if (dom.kpiOk) dom.kpiOk.textContent = String(ativosOk.length);
    if (dom.kpiTotal) dom.kpiTotal.textContent = `de ${total} ativos`;
    if (dom.kpiAtencao)
      dom.kpiAtencao.textContent = String(ativosAtencao.length);
    if (dom.kpiFalha) dom.kpiFalha.textContent = String(ativosFalha.length);

    // Banner crítico
    const principalCritico =
      ativosFalha[0] || ativosAtencao[0] || ATIVOS_PLANTA[0];
    const haFalha = ativosFalha.length > 0;

    if (dom.bannerCritico) {
      dom.bannerCritico.classList.toggle("banner-critico--normal", !haFalha);
    }
    if (dom.bannerCriticoSinal) {
      dom.bannerCriticoSinal.replaceChildren(
        criarIconeLucide(haFalha ? "triangle-alert" : "circle-check", "lg"),
      );
    }
    if (dom.tituloAlertaCritico) {
      dom.tituloAlertaCritico.textContent = haFalha
        ? "ALERTA CRÍTICO ATIVO"
        : "PLANTA EM OPERAÇÃO CONTROLADA";
    }
    if (dom.textoQtdCriticos) {
      dom.textoQtdCriticos.textContent = `${ativosFalha.length} equipamento(s) em falha`;
    }
    if (dom.ativoCriticoNome && principalCritico) {
      dom.ativoCriticoNome.textContent = `${principalCritico.id} — ${principalCritico.nome}`;
    }
    if (dom.ativoCriticoResumo && principalCritico) {
      dom.ativoCriticoResumo.textContent = principalCritico.diagnostico;
    }
    if (dom.btnInspecionarCritico && principalCritico) {
      dom.btnInspecionarCritico.dataset.ativoId = principalCritico.id;
    }
    if (dom.btnOsCritico && principalCritico) {
      dom.btnOsCritico.dataset.ativoId = principalCritico.id;
    }
  }

  function renderizarPainelAnalitico() {
    if (!dom.gradeOeeSetores) return;
    const grupos = new Map();

    ATIVOS_PLANTA.forEach((ativo) => {
      if (!grupos.has(ativo.setor)) {
        grupos.set(ativo.setor, { soma: 0, qtd: 0, falhas: 0 });
      }
      const g = grupos.get(ativo.setor);
      g.soma += ativo.oee;
      g.qtd += 1;
      if (ativo.estado === "Falha") g.falhas += 1;
    });

    const cards = Array.from(grupos.entries()).map(([setor, dados]) => {
      const media = dados.soma / dados.qtd;
      const nivel = classeOee(media);

      const barraPreenchimento = criarElemento("div", {
        classe: `barra-progresso__preenchimento barra-progresso__preenchimento--${nivel}`,
      });
      barraPreenchimento.style.width = `${Math.min(100, Math.round(media))}%`;

      return criarElemento("article", {
        classe: "cartao-oee-setor",
        filhos: [
          criarElemento("div", {
            classe: "cartao-oee-setor__topo",
            filhos: [
              criarElemento("span", {
                classe: "cartao-oee-setor__nome",
                texto: setor,
              }),
              criarElemento("span", {
                classe: `pilula pilula--${nivel}`,
                texto: `${FORMATADOR_DECIMAL.format(media)}%`,
              }),
            ],
          }),
          criarElemento("div", {
            classe: "barra-progresso",
            filhos: [barraPreenchimento],
          }),
          criarElemento("span", {
            classe: "cartao-oee-setor__meta",
            texto: `${dados.qtd} ativo(s) • ${dados.falhas} em falha`,
          }),
        ],
      });
    });

    dom.gradeOeeSetores.replaceChildren(...cards);
  }

  function criarCartaoAtivo(ativo) {
    const slug = slugEstado(ativo.estado);
    const nivelOee = classeOee(ativo.oee);
    const nivelTemp = calcularSeveridadeSensor(
      "temperatura",
      ativo.telemetria.temperatura,
    );
    const nivelCorr = calcularSeveridadeSensor(
      "corrente",
      ativo.telemetria.corrente,
    );
    const nivelVib = calcularSeveridadeSensor(
      "vibracao",
      ativo.telemetria.vibracao,
    );

    const criarMetrica = (rotulo, valor, nivel) =>
      criarElemento("div", {
        classe: "metrica-mini",
        filhos: [
          criarElemento("span", {
            classe: "metrica-mini__rotulo",
            texto: rotulo,
          }),
          criarElemento("strong", {
            classe: `metrica-mini__valor metrica-mini__valor--${nivel}`,
            texto: valor,
          }),
        ],
      });

    const btnInspecionar = criarElemento("button", {
      classe: "btn btn--primario btn--compacto",
      tipo: "button",
      dataset: { inspecionarAtivo: ativo.id },
      filhos: [
        criarIconeLucide("activity", "xs"),
        criarElemento("span", { texto: "Detalhes" }),
      ],
    });

    const btnOs = criarElemento("button", {
      classe:
        ativo.estado === "Falha"
          ? "btn btn--perigo btn--compacto"
          : "btn btn--secundario btn--compacto",
      tipo: "button",
      dataset: { abrirOsAtivo: ativo.id },
      filhos: [
        criarIconeLucide("clipboard-list", "xs"),
        criarElemento("span", { texto: "Abrir OS" }),
      ],
    });

    return criarElemento("article", {
      classe: `cartao-ativo cartao-ativo--${slug}`,
      filhos: [
        criarElemento("div", {
          classe: "cartao-ativo__topo",
          filhos: [
            criarElemento("span", { classe: "codigo-ativo", texto: ativo.id }),
            criarElemento("span", {
              classe: `badge-estado badge-estado--${slug}`,
              filhos: [
                criarElemento("span", {
                  classe: `ponto-estado ponto-estado--${slug}`,
                  atributos: { "aria-hidden": "true" },
                }),
                criarElemento("span", { texto: ativo.estado }),
              ],
            }),
          ],
        }),
        criarElemento("div", {
          classe: "cartao-ativo__cabecalho",
          filhos: [
            criarElemento("h3", {
              classe: "cartao-ativo__titulo",
              texto: ativo.nome,
            }),
            criarElemento("p", {
              classe: "cartao-ativo__setor",
              texto: ativo.setor,
            }),
          ],
        }),
        criarElemento("p", {
          classe: "cartao-ativo__diagnostico",
          texto: ativo.diagnostico,
        }),
        criarElemento("div", {
          classe: "cartao-ativo__metricas",
          filhos: [
            criarMetrica(
              "OEE",
              `${FORMATADOR_DECIMAL.format(ativo.oee)}%`,
              nivelOee,
            ),
            criarMetrica(
              "Temperatura",
              formatarValorSensor(
                ativo.telemetria.temperatura.valor,
                ativo.telemetria.temperatura.unidade,
              ),
              nivelTemp,
            ),
            criarMetrica(
              "Corrente",
              formatarValorSensor(
                ativo.telemetria.corrente.valor,
                ativo.telemetria.corrente.unidade,
              ),
              nivelCorr,
            ),
            criarMetrica(
              "Vibração",
              formatarValorSensor(
                ativo.telemetria.vibracao.valor,
                ativo.telemetria.vibracao.unidade,
              ),
              nivelVib,
            ),
          ],
        }),
        criarElemento("div", {
          classe: "cartao-ativo__acoes",
          filhos: [btnInspecionar, btnOs],
        }),
      ],
    });
  }

  function renderizarGradeAtivos() {
    if (!dom.gradeAtivos) return;

    const termo = normalizarBusca(estado.filtros.busca);
    const setorFiltro = estado.filtros.setor;
    const estadoFiltro = estado.filtros.estado;

    const filtrados = ATIVOS_PLANTA.filter((ativo) => {
      const bateSetor = !setorFiltro || ativo.setor === setorFiltro;
      const bateEstado =
        estadoFiltro === "todos" || ativo.estado === estadoFiltro;
      const textoAlvo = normalizarBusca(
        `${ativo.id} ${ativo.nome} ${ativo.setor} ${ativo.diagnostico}`,
      );
      const bateTexto = !termo || textoAlvo.includes(termo);
      return bateSetor && bateEstado && bateTexto;
    });

    if (dom.anuncioResultados) {
      dom.anuncioResultados.textContent =
        filtrados.length === ATIVOS_PLANTA.length
          ? `Exibindo todos os ${filtrados.length} equipamentos monitorados.`
          : `Exibindo ${filtrados.length} de ${ATIVOS_PLANTA.length} equipamentos conforme filtros ativos.`;
    }

    const semResultados = filtrados.length === 0;
    dom.gradeAtivos.hidden = semResultados;
    if (dom.estadoVazio) dom.estadoVazio.hidden = !semResultados;

    if (!semResultados) {
      dom.gradeAtivos.replaceChildren(...filtrados.map(criarCartaoAtivo));
      atualizarIconesLucide();
    }
  }

  function redefinirFiltros() {
    estado.filtros = { busca: "", setor: "", estado: "todos" };
    if (dom.filtroBusca) dom.filtroBusca.value = "";
    if (dom.filtroSetor) dom.filtroSetor.value = "";

    dom.chipsEstado.forEach((chip) => {
      const ativo = chip.dataset.estado === "todos";
      chip.classList.toggle("esta-ativo", ativo);
      chip.setAttribute("aria-pressed", String(ativo));
    });

    renderizarGradeAtivos();
  }

  /* =========================================================
     8. TELA 2: DETALHE DO ATIVO E TELEMETRIA
     ========================================================= */
  function renderizarDetalhe(ativoId) {
    const ativo = ATIVOS_POR_ID.get(ativoId) || ATIVOS_PLANTA[0];
    if (!ativo) return;

    estado.ativoSelecionadoId = ativo.id;
    const slug = slugEstado(ativo.estado);
    const nivelOee = classeOee(ativo.oee);

    if (dom.detalheCodigo) dom.detalheCodigo.textContent = ativo.id;
    if (dom.detalheBadge) {
      dom.detalheBadge.className = `badge-estado badge-estado--${slug}`;
      dom.detalheBadge.replaceChildren(
        criarElemento("span", {
          classe: `ponto-estado ponto-estado--${slug}`,
          atributos: { "aria-hidden": "true" },
        }),
        criarElemento("span", { texto: ativo.estado }),
      );
    }
    if (dom.tituloDetalhe) dom.tituloDetalhe.textContent = ativo.nome;
    if (dom.detalheSubtitulo) {
      dom.detalheSubtitulo.textContent = `${ativo.setor} • OEE no turno: ${FORMATADOR_DECIMAL.format(ativo.oee)}%`;
    }
    if (dom.seletorAtivoDetalhe) dom.seletorAtivoDetalhe.value = ativo.id;
    if (dom.btnDetalheAbrirOs) dom.btnDetalheAbrirOs.dataset.ativoId = ativo.id;

    // Diagnóstico colorido
    if (dom.detalheDiagnostico) {
      const iconeDiag =
        slug === "falha"
          ? "octagon-alert"
          : slug === "atencao"
            ? "triangle-alert"
            : "circle-check";
      const rotuloDiag =
        slug === "falha"
          ? "Diagnóstico Crítico"
          : slug === "atencao"
            ? "Alerta Preditivo"
            : "Diagnóstico Nominal";

      dom.detalheDiagnostico.className = `alerta-diagnostico alerta-diagnostico--${slug}`;
      dom.detalheDiagnostico.replaceChildren(
        criarElemento("span", {
          classe: "alerta-diagnostico__icone",
          filhos: [criarIconeLucide(iconeDiag, "md")],
        }),
        criarElemento("div", {
          classe: "alerta-diagnostico__corpo",
          filhos: [
            criarElemento("strong", {
              classe: "alerta-diagnostico__titulo",
              texto: rotuloDiag,
            }),
            criarElemento("span", { texto: ativo.diagnostico }),
          ],
        }),
      );
    }

    // Painel visual do ativo
    if (dom.visualAtivoCodigo) dom.visualAtivoCodigo.textContent = ativo.id;
    if (dom.visualAtivoOee) {
      dom.visualAtivoOee.className = `pilula pilula--${nivelOee}`;
      dom.visualAtivoOee.textContent = `OEE ${FORMATADOR_DECIMAL.format(ativo.oee)}%`;
    }
    if (dom.visualAtivoImagem) {
      dom.visualAtivoImagem.dataset.tentouRaiz = "0";
      dom.visualAtivoImagem.src = ativo.imagem || IMAGEM_PADRAO_ATIVO;
      dom.visualAtivoImagem.alt = `Esquema técnico do equipamento ${ativo.nome}`;
    }
    if (dom.visualAtivoLegenda) {
      dom.visualAtivoLegenda.textContent = `${ativo.setor} • Telemetria IoT em tempo real`;
    }

    // Grade de Telemetria (4 sensores)
    if (dom.gradeTelemetria) {
      const cardsSensores = SENSORES_TELEMETRIA.map((meta) => {
        const sensor = ativo.telemetria[meta.chave];
        const severidade = calcularSeveridadeSensor(meta.chave, sensor);
        const percentualReal = Math.round((sensor.valor / sensor.limite) * 100);
        const larguraBarra = Math.min(100, Math.max(4, percentualReal));

        const barraFill = criarElemento("div", {
          classe: `barra-progresso__preenchimento barra-progresso__preenchimento--${severidade}`,
        });
        barraFill.style.width = `${larguraBarra}%`;

        return criarElemento("article", {
          classe: `cartao-telemetria cartao-telemetria--${severidade}`,
          filhos: [
            criarElemento("div", {
              classe: "cartao-telemetria__topo",
              filhos: [
                criarElemento("span", {
                  classe: "cartao-telemetria__titulo",
                  filhos: [
                    criarElemento("span", {
                      classe: "cartao-telemetria__icone",
                      filhos: [criarIconeLucide(meta.icone, "xs")],
                    }),
                    criarElemento("span", { texto: meta.titulo }),
                  ],
                }),
                criarElemento("span", {
                  classe: `pilula pilula--${severidade}`,
                  texto: rotuloSeveridade(severidade),
                }),
              ],
            }),
            criarElemento("div", {
              classe: "cartao-telemetria__leitura",
              filhos: [
                criarElemento("strong", {
                  classe: "cartao-telemetria__valor",
                  texto: formatarValorSensor(sensor.valor, sensor.unidade),
                }),
                criarElemento("span", {
                  classe: "cartao-telemetria__percentual",
                  texto: `${percentualReal}% do limite`,
                }),
              ],
            }),
            criarElemento("div", {
              classe: "barra-progresso",
              filhos: [barraFill],
            }),
            criarElemento("p", {
              classe: "cartao-telemetria__faixa",
              texto: sensor.faixa,
            }),
          ],
        });
      });

      dom.gradeTelemetria.replaceChildren(...cardsSensores);
    }

    // Tabela de especificações técnicas
    if (dom.tabelaFichaTecnica) {
      const linhas = Object.entries(ativo.fichaTecnica).map(
        ([parametro, valor]) =>
          criarElemento("tr", {
            filhos: [
              criarElemento("th", {
                atributos: { scope: "row" },
                texto: parametro,
              }),
              criarElemento("td", { texto: valor }),
            ],
          }),
      );
      dom.tabelaFichaTecnica.replaceChildren(...linhas);
    }

    // Histórico cronológico
    if (dom.listaHistorico) {
      const eventos = ativo.historico.map((ev) => {
        const nivel = slugEstado(ev.nivel);
        return criarElemento("li", {
          classe: `item-historico item-historico--${nivel}`,
          filhos: [
            criarElemento("div", {
              classe: "item-historico__topo",
              filhos: [
                criarElemento("span", {
                  classe: `pilula pilula--${nivel}`,
                  texto: ev.nivel,
                }),
                criarElemento("time", {
                  classe: "item-historico__data",
                  texto: ev.data,
                }),
              ],
            }),
            criarElemento("p", {
              classe: "item-historico__descricao",
              texto: ev.descricao,
            }),
          ],
        });
      });
      dom.listaHistorico.replaceChildren(...eventos);
    }

    atualizarIconesLucide();
  }

  /* =========================================================
     9. TELA 3: ORDEM DE SERVIÇO (VALIDAÇÃO, RASCUNHO E EXCLUSÃO)
     ========================================================= */
  function atualizarContadorDiagnostico() {
    if (!dom.osDiagnostico || !dom.contadorDiagnostico) return;
    const len = sanitizarTexto(dom.osDiagnostico.value).length;
    dom.contadorDiagnostico.textContent = `${len} / ${MIN_DIAGNOSTICO} caracteres mínimos`;
    dom.contadorDiagnostico.classList.toggle(
      "contador-caracteres--ok",
      len >= MIN_DIAGNOSTICO,
    );
  }

  function definirErroCampo(campoEl, idErro, mensagem) {
    const elErro = document.getElementById(idErro);
    if (elErro) elErro.textContent = mensagem;
    if (campoEl) {
      if (mensagem) {
        campoEl.setAttribute("aria-invalid", "true");
      } else {
        campoEl.removeAttribute("aria-invalid");
      }
    }
    return !mensagem;
  }

  function validarCampoOs(campo) {
    if (!campo) return true;
    const valor = sanitizarTexto(campo.value);

    switch (campo.id) {
      case "os-equipamento":
        return definirErroCampo(
          campo,
          "erro-os-equipamento",
          ATIVOS_POR_ID.has(valor) ? "" : "Selecione um equipamento válido.",
        );
      case "os-prioridade":
        return definirErroCampo(
          campo,
          "erro-os-prioridade",
          PRIORIDADES_VALIDAS.has(valor)
            ? ""
            : "Selecione o nível de prioridade.",
        );
      case "os-nome":
        return definirErroCampo(
          campo,
          "erro-os-nome",
          valor.length >= 3
            ? ""
            : "Informe o nome completo do solicitante (mín. 3 letras).",
        );
      case "os-email":
        return definirErroCampo(
          campo,
          "erro-os-email",
          REGEX_EMAIL.test(valor)
            ? ""
            : "Informe um e-mail corporativo válido.",
        );
      case "os-telefone": {
        const digitos = valor.replace(/\D/g, "");
        return definirErroCampo(
          campo,
          "erro-os-telefone",
          digitos.length >= 10
            ? ""
            : "Informe DDD e telefone com pelo menos 10 dígitos.",
        );
      }
      case "os-diagnostico":
        return definirErroCampo(
          campo,
          "erro-os-diagnostico",
          valor.length >= MIN_DIAGNOSTICO
            ? ""
            : `Descreva os sintomas com pelo menos ${MIN_DIAGNOSTICO} caracteres.`,
        );
      default:
        return true;
    }
  }

  function obterCamposOs() {
    return [
      dom.osEquipamento,
      dom.osPrioridade,
      dom.osNome,
      dom.osEmail,
      dom.osTelefone,
      dom.osDiagnostico,
    ].filter(Boolean);
  }

  function salvarRascunhoOsSilencioso() {
    const rascunho = {
      equipamento: dom.osEquipamento?.value || "",
      prioridade: dom.osPrioridade?.value || "",
      nome: dom.osNome?.value || "",
      email: dom.osEmail?.value || "",
      telefone: dom.osTelefone?.value || "",
      diagnostico: dom.osDiagnostico?.value || "",
    };
    const possuiConteudo = Object.values(rascunho).some(
      (v) => v.trim().length > 0,
    );
    if (possuiConteudo) {
      salvarStorage(CHAVES_STORAGE.rascunhoOs, rascunho);
    } else {
      removerStorage(CHAVES_STORAGE.rascunhoOs);
    }
  }

  function recuperarRascunhoOs() {
    const bruto = lerStorage(CHAVES_STORAGE.rascunhoOs);
    if (!bruto) return;

    try {
      const r = JSON.parse(bruto);
      if (!r || typeof r !== "object") return;
      if (dom.osEquipamento && r.equipamento)
        dom.osEquipamento.value = r.equipamento;
      if (dom.osPrioridade && r.prioridade)
        dom.osPrioridade.value = r.prioridade;
      if (dom.osNome && r.nome) dom.osNome.value = r.nome;
      if (dom.osEmail && r.email) dom.osEmail.value = r.email;
      if (dom.osTelefone && r.telefone) {
        dom.osTelefone.value = formatarTelefoneBr(r.telefone);
      }
      if (dom.osDiagnostico && r.diagnostico) {
        dom.osDiagnostico.value = r.diagnostico;
      }
      atualizarContadorDiagnostico();
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = false;
    } catch {
      removerStorage(CHAVES_STORAGE.rascunhoOs);
    }
  }

  function limparFormularioOs(descartarRascunho = false) {
    dom.formOs?.reset();
    obterCamposOs().forEach((campo) => {
      campo.removeAttribute("aria-invalid");
      const idErro = campo.getAttribute("aria-describedby");
      if (idErro) {
        const el = document.getElementById(idErro);
        if (el) el.textContent = "";
      }
    });
    atualizarContadorDiagnostico();
    if (descartarRascunho) {
      removerStorage(CHAVES_STORAGE.rascunhoOs);
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = true;
    }
  }

  function removerOrdemServico(protocolo) {
    const indice = estado.ordensServico.findIndex(
      (os) => os.protocolo === protocolo,
    );
    if (indice === -1) return;

    const [removida] = estado.ordensServico.splice(indice, 1);
    salvarStorage(CHAVES_STORAGE.listaOs, estado.ordensServico);
    renderizarListaOs();
    atualizarContadoresNavegacao();

    exibirToast(`Ordem ${removida.protocolo} removida.`, {
      rotulo: "Desfazer",
      aoClicar: () => {
        estado.ordensServico.splice(indice, 0, removida);
        salvarStorage(CHAVES_STORAGE.listaOs, estado.ordensServico);
        renderizarListaOs();
        atualizarContadoresNavegacao();
        exibirToast(`Ordem ${removida.protocolo} restaurada.`);
      },
    });
  }

  function renderizarListaOs() {
    if (!dom.listaOs) return;

    if (dom.resumoQtdOs) {
      const qtd = estado.ordensServico.length;
      dom.resumoQtdOs.textContent =
        qtd === 1 ? "1 registro" : `${qtd} registros`;
    }

    if (estado.ordensServico.length === 0) {
      dom.listaOs.replaceChildren(
        criarElemento("div", {
          classe: "mural-vazio",
          filhos: [
            criarElemento("p", {
              texto: "Nenhuma Ordem de Serviço registrada no momento.",
            }),
          ],
        }),
      );
      return;
    }

    const cards = estado.ordensServico.map((os) => {
      const nivel = classePrioridade(os.prioridade);
      const btnRemover = criarElemento("button", {
        classe: "btn--remover",
        tipo: "button",
        dataset: { removerOs: os.protocolo },
        atributos: {
          "aria-label": `Remover ordem de serviço ${os.protocolo}`,
        },
        filhos: [
          criarIconeLucide("trash-2", "xs"),
          criarElemento("span", { texto: "Remover" }),
        ],
      });

      return criarElemento("article", {
        classe: `cartao-os cartao-os--${nivel}`,
        filhos: [
          criarElemento("div", {
            classe: "cartao-registro__topo",
            filhos: [
              criarElemento("div", {
                classe: "cartao-registro__badges",
                filhos: [
                  criarElemento("span", {
                    classe: "codigo-ativo",
                    texto: os.protocolo,
                  }),
                  criarElemento("span", {
                    classe: `pilula pilula--${nivel}`,
                    texto: os.prioridade,
                  }),
                ],
              }),
              btnRemover,
            ],
          }),
          criarElemento("h3", {
            classe: "cartao-registro__titulo",
            texto: `${os.equipamentoId} — ${os.equipamentoNome}`,
          }),
          criarElemento("p", {
            classe: "cartao-registro__texto",
            texto: os.diagnostico,
          }),
          criarElemento("div", {
            classe: "cartao-registro__rodape",
            filhos: [
              criarElemento("div", {
                classe: "cartao-registro__meta",
                filhos: [
                  criarElemento("span", { texto: `Solicitante: ${os.nome}` }),
                  criarElemento("span", { texto: os.telefone }),
                ],
              }),
              criarElemento("time", { texto: os.criadaEm }),
            ],
          }),
        ],
      });
    });

    dom.listaOs.replaceChildren(...cards);
    atualizarIconesLucide();
  }

  /* =========================================================
     10. TELA 4: COMUNICADOS (PUBLICAR, FILTRAR, REMOVER E DESFAZER)
     ========================================================= */
  function validarCampoComunicado(campo) {
    if (!campo) return true;
    const valor = sanitizarTexto(campo.value);

    switch (campo.id) {
      case "com-titulo":
        return definirErroCampo(
          campo,
          "erro-com-titulo",
          valor.length >= 5
            ? ""
            : "Informe um título claro (mínimo 5 caracteres).",
        );
      case "com-categoria":
        return definirErroCampo(
          campo,
          "erro-com-categoria",
          CATEGORIAS_VALIDAS.has(valor) ? "" : "Selecione uma categoria.",
        );
      case "com-autor":
        return definirErroCampo(
          campo,
          "erro-com-autor",
          valor.length >= 3
            ? ""
            : "Informe o responsável ou setor (mín. 3 letras).",
        );
      case "com-mensagem":
        return definirErroCampo(
          campo,
          "erro-com-mensagem",
          valor.length >= 10
            ? ""
            : "Detalhe a diretriz com pelo menos 10 caracteres.",
        );
      default:
        return true;
    }
  }

  function removerComunicado(comunicadoId) {
    const indice = estado.comunicados.findIndex((c) => c.id === comunicadoId);
    if (indice === -1) return;

    const [removido] = estado.comunicados.splice(indice, 1);
    salvarStorage(CHAVES_STORAGE.comunicados, estado.comunicados);
    renderizarComunicados();
    atualizarContadoresNavegacao();

    exibirToast("Comunicado removido do mural.", {
      rotulo: "Desfazer",
      aoClicar: () => {
        estado.comunicados.splice(indice, 0, removido);
        salvarStorage(CHAVES_STORAGE.comunicados, estado.comunicados);
        renderizarComunicados();
        atualizarContadoresNavegacao();
        exibirToast("Comunicado restaurado no mural.");
      },
    });
  }

  function restaurarComunicadosPadrao() {
    estado.comunicados = clonar(COMUNICADOS_INICIAIS);
    estado.categoriaComunicado = "todas";
    dom.chipsCategoria.forEach((chip) => {
      const ativo = chip.dataset.categoria === "todas";
      chip.classList.toggle("esta-ativo", ativo);
      chip.setAttribute("aria-pressed", String(ativo));
    });
    salvarStorage(CHAVES_STORAGE.comunicados, estado.comunicados);
    renderizarComunicados();
    atualizarContadoresNavegacao();
    exibirToast("Comunicados padrão restaurados.");
  }

  function renderizarComunicados() {
    if (!dom.muralComunicados) return;

    const categoria = estado.categoriaComunicado;
    const filtrados = estado.comunicados.filter(
      (c) => categoria === "todas" || c.categoria === categoria,
    );

    if (filtrados.length === 0) {
      const estaTotalmenteVazio = estado.comunicados.length === 0;
      const botaoAcao = estaTotalmenteVazio
        ? criarElemento("button", {
            classe: "btn btn--secundario btn--compacto",
            tipo: "button",
            dataset: { restaurarComunicados: "1" },
            texto: "Restaurar comunicados padrão",
          })
        : criarElemento("button", {
            classe: "btn btn--secundario btn--compacto",
            tipo: "button",
            dataset: { limparFiltroCategoria: "1" },
            texto: "Ver todas as categorias",
          });

      dom.muralComunicados.replaceChildren(
        criarElemento("div", {
          classe: "mural-vazio",
          filhos: [
            criarElemento("p", {
              texto: estaTotalmenteVazio
                ? "Nenhum comunicado publicado no mural."
                : `Nenhum comunicado encontrado na categoria "${categoria}".`,
            }),
            botaoAcao,
          ],
        }),
      );
      return;
    }

    const cards = filtrados.map((com) => {
      const nivel = classeCategoria(com.categoria);
      const btnRemover = criarElemento("button", {
        classe: "btn--remover",
        tipo: "button",
        dataset: { removerComunicado: com.id },
        atributos: {
          "aria-label": `Remover comunicado: ${com.titulo}`,
        },
        filhos: [
          criarIconeLucide("trash-2", "xs"),
          criarElemento("span", { texto: "Remover" }),
        ],
      });

      return criarElemento("article", {
        classe: `cartao-comunicado cartao-comunicado--${nivel}`,
        filhos: [
          criarElemento("div", {
            classe: "cartao-registro__topo",
            filhos: [
              criarElemento("div", {
                classe: "cartao-registro__badges",
                filhos: [
                  criarElemento("span", {
                    classe: `pilula pilula--${nivel}`,
                    texto: com.categoria,
                  }),
                  criarElemento("span", {
                    classe: "codigo-ativo",
                    texto: com.id,
                  }),
                ],
              }),
              btnRemover,
            ],
          }),
          criarElemento("h3", {
            classe: "cartao-registro__titulo",
            texto: com.titulo,
          }),
          criarElemento("p", {
            classe: "cartao-registro__texto",
            texto: com.mensagem,
          }),
          criarElemento("div", {
            classe: "cartao-registro__rodape",
            filhos: [
              criarElemento("span", { texto: com.autor }),
              criarElemento("time", { texto: com.data }),
            ],
          }),
        ],
      });
    });

    dom.muralComunicados.replaceChildren(...cards);
    atualizarIconesLucide();
  }

  /* =========================================================
     11. EVENTOS E INICIALIZAÇÃO
     ========================================================= */
  function registrarEventos() {
    // Alternância de perfil
    dom.btnPerfilTecnico?.addEventListener("click", () =>
      aplicarPerfil("tecnico"),
    );
    dom.btnPerfilEngenheiro?.addEventListener("click", () =>
      aplicarPerfil("engenheiro"),
    );

    // Navegação inferior
    dom.navItens.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.tela) navegarPara(btn.dataset.tela);
      });
    });

    // Atalhos internos [data-ir-tela]
    document.addEventListener("click", (event) => {
      const gatilhoTela = event.target.closest("[data-ir-tela]");
      if (gatilhoTela) {
        event.preventDefault();
        navegarPara(gatilhoTela.dataset.irTela);
      }
    });

    // Banner crítico
    dom.btnInspecionarCritico?.addEventListener("click", () => {
      abrirDetalheAtivo(dom.btnInspecionarCritico.dataset.ativoId);
    });
    dom.btnOsCritico?.addEventListener("click", () => {
      abrirOsParaAtivo(dom.btnOsCritico.dataset.ativoId);
    });

    // Filtros de Monitoramento
    dom.filtroBusca?.addEventListener("input", (e) => {
      estado.filtros.busca = e.target.value;
      renderizarGradeAtivos();
    });

    dom.filtroSetor?.addEventListener("change", (e) => {
      estado.filtros.setor = e.target.value;
      renderizarGradeAtivos();
    });

    dom.chipsEstado.forEach((chip) => {
      chip.addEventListener("click", () => {
        estado.filtros.estado = chip.dataset.estado || "todos";
        dom.chipsEstado.forEach((c) => {
          const ativo = c === chip;
          c.classList.toggle("esta-ativo", ativo);
          c.setAttribute("aria-pressed", String(ativo));
        });
        renderizarGradeAtivos();
      });
    });

    dom.btnLimparFiltros?.addEventListener("click", redefinirFiltros);
    dom.btnRedefinirVazio?.addEventListener("click", redefinirFiltros);

    // Delegação nos cartões de ativos
    dom.gradeAtivos?.addEventListener("click", (event) => {
      const btnDetalhe = event.target.closest("[data-inspecionar-ativo]");
      if (btnDetalhe) {
        abrirDetalheAtivo(btnDetalhe.dataset.inspecionarAtivo);
        return;
      }
      const btnOs = event.target.closest("[data-abrir-os-ativo]");
      if (btnOs) {
        abrirOsParaAtivo(btnOs.dataset.abrirOsAtivo);
      }
    });

    // Controles da Tela 2 (Detalhe)
    dom.seletorAtivoDetalhe?.addEventListener("change", (e) => {
      renderizarDetalhe(e.target.value);
    });
    dom.btnDetalheAbrirOs?.addEventListener("click", () => {
      abrirOsParaAtivo(
        dom.btnDetalheAbrirOs.dataset.ativoId || estado.ativoSelecionadoId,
      );
    });

    // Tela 3 (Formulário e lista de OS)
    dom.osTelefone?.addEventListener("input", (e) => {
      e.target.value = formatarTelefoneBr(e.target.value);
    });

    obterCamposOs().forEach((campo) => {
      // Ativa a validação quando o usuário começa a interagir.
      campo.addEventListener("focus", () => {
        campo.dataset.validacaoAtiva = "true";
      });

      // Revalida enquanto o usuário digita.
      campo.addEventListener("input", () => {
        if (campo.id === "os-diagnostico") {
          atualizarContadorDiagnostico();
        }

        if (campo.dataset.validacaoAtiva === "true") {
          validarCampoOs(campo);
        }

        // Mantém o rascunho atualizado automaticamente.
        salvarRascunhoOsSilencioso();
      });

      // Também valida quando o usuário sai do campo.
      campo.addEventListener("blur", () => {
        campo.dataset.validacaoAtiva = "true";
        validarCampoOs(campo);
      });

      // Trata alterações em campos de seleção.
      campo.addEventListener("change", () => {
        campo.dataset.validacaoAtiva = "true";
        validarCampoOs(campo);
        salvarRascunhoOsSilencioso();
      });
    });

    dom.btnSalvarRascunho?.addEventListener("click", () => {
      salvarRascunhoOsSilencioso();
      if (dom.avisoRascunho) dom.avisoRascunho.hidden = false;
      exibirToast("Rascunho da OS salvo localmente.");
    });

    dom.btnDescartarRascunho?.addEventListener("click", () => {
      limparFormularioOs(true);
      exibirToast("Rascunho descartado.");
    });

    dom.btnLimparOs?.addEventListener("click", () => {
      limparFormularioOs(true);
      exibirToast("Campos da OS limpos.");
    });

    dom.formOs?.addEventListener("submit", (event) => {
      event.preventDefault();
      const campos = obterCamposOs();
      const primeiroInvalido = campos.find((c) => !validarCampoOs(c));
      if (primeiroInvalido) {
        primeiroInvalido.focus();
        exibirToast("Revise os campos obrigatórios destacados em vermelho.");
        return;
      }

      const equipamentoId = sanitizarTexto(dom.osEquipamento.value);
      const ativo = ATIVOS_POR_ID.get(equipamentoId);
      const numeroSeq = String(estado.ordensServico.length + 1).padStart(
        3,
        "0",
      );

      const novaOs = sanitizarItemOs({
        protocolo: `OS-${new Date().getFullYear()}-${numeroSeq}-${String(Date.now()).slice(-2)}`,
        equipamentoId,
        equipamentoNome: ativo?.nome || "Equipamento Industrial",
        prioridade: dom.osPrioridade.value,
        nome: dom.osNome.value,
        email: dom.osEmail.value,
        telefone: dom.osTelefone.value,
        diagnostico: dom.osDiagnostico.value,
        criadaEm: formatarDataHoraAtual(),
      });

      if (!novaOs) return;

      estado.ordensServico.unshift(novaOs);
      salvarStorage(CHAVES_STORAGE.listaOs, estado.ordensServico);
      limparFormularioOs(true);
      renderizarListaOs();
      atualizarContadoresNavegacao();
      exibirToast(`Ordem de Serviço ${novaOs.protocolo} emitida com sucesso.`);
    });

    dom.listaOs?.addEventListener("click", (event) => {
      const btnRemover = event.target.closest("[data-remover-os]");
      if (btnRemover) {
        removerOrdemServico(btnRemover.dataset.removerOs);
      }
    });

    // Tela 4 (Formulário, filtro e remoção de Comunicados)
    [dom.comTitulo, dom.comCategoria, dom.comAutor, dom.comMensagem]
      .filter(Boolean)
      .forEach((campo) => {
        campo.addEventListener("input", () => {
          if (campo.getAttribute("aria-invalid") === "true") {
            validarCampoComunicado(campo);
          }
        });
        campo.addEventListener("blur", () => validarCampoComunicado(campo));
      });

    dom.formComunicado?.addEventListener("submit", (event) => {
      event.preventDefault();
      const campos = [
        dom.comTitulo,
        dom.comCategoria,
        dom.comAutor,
        dom.comMensagem,
      ].filter(Boolean);

      const primeiroInvalido = campos.find((c) => !validarCampoComunicado(c));
      if (primeiroInvalido) {
        primeiroInvalido.focus();
        exibirToast(
          "Preencha todos os campos do comunicado antes de publicar.",
        );
        return;
      }

      const novoComunicado = sanitizarItemComunicado({
        id: `COM-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`,
        titulo: dom.comTitulo.value,
        categoria: dom.comCategoria.value,
        autor: dom.comAutor.value,
        mensagem: dom.comMensagem.value,
        data: formatarDataHoraAtual(),
      });

      if (!novoComunicado) return;

      estado.comunicados.unshift(novoComunicado);
      salvarStorage(CHAVES_STORAGE.comunicados, estado.comunicados);
      dom.formComunicado.reset();
      campos.forEach((c) => {
        c.removeAttribute("aria-invalid");
        const idErro = c.getAttribute("aria-describedby");
        if (idErro) {
          const el = document.getElementById(idErro);
          if (el) el.textContent = "";
        }
      });

      // Mostra "Todas" se a categoria filtrada esconderia o novo aviso
      if (
        estado.categoriaComunicado !== "todas" &&
        estado.categoriaComunicado !== novoComunicado.categoria
      ) {
        estado.categoriaComunicado = "todas";
        dom.chipsCategoria.forEach((chip) => {
          const ativo = chip.dataset.categoria === "todas";
          chip.classList.toggle("esta-ativo", ativo);
          chip.setAttribute("aria-pressed", String(ativo));
        });
      }

      renderizarComunicados();
      atualizarContadoresNavegacao();
      exibirToast("Comunicado publicado no mural.");
    });

    dom.chipsCategoria.forEach((chip) => {
      chip.addEventListener("click", () => {
        estado.categoriaComunicado = chip.dataset.categoria || "todas";
        dom.chipsCategoria.forEach((c) => {
          const ativo = c === chip;
          c.classList.toggle("esta-ativo", ativo);
          c.setAttribute("aria-pressed", String(ativo));
        });
        renderizarComunicados();
      });
    });

    dom.muralComunicados?.addEventListener("click", (event) => {
      const btnRemover = event.target.closest("[data-remover-comunicado]");
      if (btnRemover) {
        removerComunicado(btnRemover.dataset.removerComunicado);
        return;
      }
      if (event.target.closest("[data-restaurar-comunicados]")) {
        restaurarComunicadosPadrao();
        return;
      }
      if (event.target.closest("[data-limpar-filtro-categoria]")) {
        estado.categoriaComunicado = "todas";
        dom.chipsCategoria.forEach((chip) => {
          const ativo = chip.dataset.categoria === "todas";
          chip.classList.toggle("esta-ativo", ativo);
          chip.setAttribute("aria-pressed", String(ativo));
        });
        renderizarComunicados();
      }
    });
  }

  function inicializar() {
    configurarFallbackImagem(dom.heroRoboImagem);
    configurarFallbackImagem(dom.visualAtivoImagem);

    atualizarRelogio();
    window.setInterval(atualizarRelogio, 15000);

    popularSeletoresDeAtivosESetores();
    aplicarPerfil(estado.perfil);
    renderizarBannerEKpis();
    renderizarPainelAnalitico();
    renderizarGradeAtivos();
    renderizarDetalhe(estado.ativoSelecionadoId);
    recuperarRascunhoOs();
    renderizarListaOs();
    renderizarComunicados();
    atualizarContadoresNavegacao();
    registrarEventos();

    navegarPara("monitoramento", { semRolagem: true, semFoco: true });
    atualizarIconesLucide();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializar, { once: true });
  } else {
    inicializar();
  }

  window.addEventListener("load", atualizarIconesLucide, { once: true });
})();
