(() => {
  "use strict";

  /* ========================================================================
     1. DADOS ESTÁTICOS E CONFIGURAÇÕES
     ======================================================================== */
  const CHAVES_STORAGE = Object.freeze({
    tema: "ihm_metalurgica_tema",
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

  const SENSORES_TELEMETRIA = Object.freeze([
    { chave: "temperatura", titulo: "Temperatura" },
    { chave: "corrente", titulo: "Corrente Elétrica" },
    { chave: "ciclos", titulo: "Contador de Ciclos" },
    { chave: "vibracao", titulo: "Vibração Mecânica" },
  ]);

  const ATIVOS_PLANTA = Object.freeze([
    {
      id: "R-01",
      nome: "Robô Solda Ponto KUKA KR-210",
      setor: "Solda Ponto",
      estado: "Falha",
      oee: 61.5,
      diagnostico:
        "Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático de segurança acionado.",
      telemetria: {
        temperatura: {
          valor: 94,
          unidade: "°C",
          limite: 85,
          faixa: "Nominal até 75°C • Crítico > 85°C",
        },
        corrente: {
          valor: 48.2,
          unidade: "A",
          limite: 45,
          faixa: "Nominal 32–42A • Limite 45A",
        },
        ciclos: {
          valor: 142890,
          unidade: "ciclos",
          limite: 150000,
          faixa: "Revisão preventiva a cada 150.000 ciclos",
        },
        vibracao: {
          valor: 4.2,
          unidade: "mm/s",
          limite: 4.5,
          faixa: "ISO 10816: Normal < 2.8 mm/s",
        },
      },
      fichaTecnica: {
        Fabricante: "KUKA Robotics",
        Modelo: "KR 210 R2700-2",
        Alimentação: "380V Trifásico / 60Hz",
        "Potência Nominal": "24 kVA",
        "Capacidade de Carga": "210 kg",
        "Última Preventiva": "12/09/2026",
        "Firmware IoT": "v4.8.2-industrial",
      },
      historico: [
        {
          data: "Hoje, 21:42",
          nivel: "Falha",
          descricao:
            "Intertravamento térmico disparado: transformador atingiu 94°C.",
        },
        {
          data: "Hoje, 20:15",
          nivel: "Atenção",
          descricao:
            "Fluxo de água gelada no circuito de resfriamento caiu 18%.",
        },
        {
          data: "Ontem, 14:30",
          nivel: "Ok",
          descricao:
            "Calibração automática de força da pinça concluída sem desvios.",
        },
      ],
    },
    {
      id: "R-02",
      nome: "Robô Solda MIG ABB IRB-2600",
      setor: "Solda MIG",
      estado: "Atenção",
      oee: 83.0,
      diagnostico:
        "Oscilação na vazão do gás de proteção (Ar/CO₂) e temperatura próxima ao limite de alerta (76°C).",
      telemetria: {
        temperatura: {
          valor: 76,
          unidade: "°C",
          limite: 80,
          faixa: "Nominal até 70°C • Crítico > 80°C",
        },
        corrente: {
          valor: 36.4,
          unidade: "A",
          limite: 40,
          faixa: "Nominal 28–38A • Limite 40A",
        },
        ciclos: {
          valor: 98420,
          unidade: "ciclos",
          limite: 120000,
          faixa: "Revisão preventiva a cada 120.000 ciclos",
        },
        vibracao: {
          valor: 3.1,
          unidade: "mm/s",
          limite: 4.5,
          faixa: "ISO 10816: Alerta entre 2.8 e 4.5 mm/s",
        },
      },
      fichaTecnica: {
        Fabricante: "ABB Robotics",
        Modelo: "IRB 2600ID-15/1.85",
        Alimentação: "380V Trifásico / 60Hz",
        "Potência Nominal": "14.5 kVA",
        "Capacidade de Carga": "15 kg",
        "Última Preventiva": "03/10/2026",
        "Firmware IoT": "v3.11.0-abb",
      },
      historico: [
        {
          data: "Hoje, 21:10",
          nivel: "Atenção",
          descricao:
            "Sensor de vazão registrou queda intermitente na linha de gás.",
        },
        {
          data: "Ontem, 18:05",
          nivel: "Ok",
          descricao: "Troca de bico de contato e limpeza da tocha realizados.",
        },
      ],
    },
    {
      id: "P-04",
      nome: "Prensa Hidráulica Schuler 800T",
      setor: "Estamparia",
      estado: "Falha",
      oee: 54.0,
      diagnostico:
        "Queda abrupta de pressão no circuito hidráulico principal acompanhada de vibração severa (6.8 mm/s).",
      telemetria: {
        temperatura: {
          valor: 88,
          unidade: "°C",
          limite: 80,
          faixa: "Óleo hidráulico: Nominal até 65°C • Crítico > 80°C",
        },
        corrente: {
          valor: 118.5,
          unidade: "A",
          limite: 110,
          faixa: "Motor principal: Nominal 80–105A",
        },
        ciclos: {
          valor: 64120,
          unidade: "ciclos",
          limite: 70000,
          faixa: "Inspeção de válvulas a cada 70.000 ciclos",
        },
        vibracao: {
          valor: 6.8,
          unidade: "mm/s",
          limite: 4.5,
          faixa: "ISO 10816: Crítico > 4.5 mm/s",
        },
      },
      fichaTecnica: {
        Fabricante: "Schuler Presses",
        Modelo: "HP-800 ServoHydraulik",
        Alimentação: "440V Trifásico / 60Hz",
        "Potência Nominal": "75 kW",
        "Força Nominal": "800 Toneladas",
        "Última Preventiva": "21/08/2026",
        "Firmware IoT": "v2.9.4-plc",
      },
      historico: [
        {
          data: "Hoje, 21:28",
          nivel: "Falha",
          descricao:
            "Pressostato PT-04 acusou perda de 42 bar durante curso de descida.",
        },
        {
          data: "Hoje, 19:50",
          nivel: "Atenção",
          descricao: "Vibração da bomba hidráulica ultrapassou 4.8 mm/s.",
        },
        {
          data: "20/11/2026, 09:00",
          nivel: "Ok",
          descricao: "Cortina de luz NR-12 validada em inspeção diária.",
        },
      ],
    },
    {
      id: "R-05",
      nome: "Robô Solda Ponto FANUC R-2000iC",
      setor: "Solda Ponto",
      estado: "Ok",
      oee: 94.8,
      diagnostico:
        "Operando dentro de todos os parâmetros nominais de corrente, refrigeração e repetibilidade.",
      telemetria: {
        temperatura: {
          valor: 58,
          unidade: "°C",
          limite: 85,
          faixa: "Nominal até 75°C • Crítico > 85°C",
        },
        corrente: {
          valor: 33.1,
          unidade: "A",
          limite: 45,
          faixa: "Nominal 30–40A • Limite 45A",
        },
        ciclos: {
          valor: 74310,
          unidade: "ciclos",
          limite: 150000,
          faixa: "Revisão preventiva a cada 150.000 ciclos",
        },
        vibracao: {
          valor: 1.4,
          unidade: "mm/s",
          limite: 4.5,
          faixa: "ISO 10816: Normal < 2.8 mm/s",
        },
      },
      fichaTecnica: {
        Fabricante: "FANUC",
        Modelo: "R-2000iC/210F",
        Alimentação: "380V Trifásico / 60Hz",
        "Potência Nominal": "22 kVA",
        "Capacidade de Carga": "210 kg",
        "Última Preventiva": "05/11/2026",
        "Firmware IoT": "v5.2.1-fanuc",
      },
      historico: [
        {
          data: "Hoje, 18:00",
          nivel: "Ok",
          descricao: "Checklist de passagem de turno aprovado sem ocorrências.",
        },
        {
          data: "05/11/2026, 11:20",
          nivel: "Ok",
          descricao:
            "Lubrificação dos 6 eixos concluída na manutenção preventiva.",
        },
      ],
    },
    {
      id: "PT-02",
      nome: "Cabine Pintura Eletrostática Dürr",
      setor: "Pintura",
      estado: "Ok",
      oee: 91.5,
      diagnostico:
        "Pressão positiva de cabine, exaustão e atomização eletrostática estabilizadas.",
      telemetria: {
        temperatura: {
          valor: 26,
          unidade: "°C",
          limite: 38,
          faixa: "Ambiente controlado: 22–30°C",
        },
        corrente: {
          valor: 19.8,
          unidade: "A",
          limite: 28,
          faixa: "Exaustores e bombas: 16–24A",
        },
        ciclos: {
          valor: 41500,
          unidade: "ciclos",
          limite: 60000,
          faixa: "Troca de filtros a cada 60.000 ciclos",
        },
        vibracao: {
          valor: 0.9,
          unidade: "mm/s",
          limite: 3.5,
          faixa: "ISO 10816: Normal < 2.0 mm/s",
        },
      },
      fichaTecnica: {
        Fabricante: "Dürr Systems",
        Modelo: "EcoBell3 PaintCell",
        Alimentação: "380V Trifásico / 60Hz",
        "Potência Nominal": "18 kW",
        "Vazão de Exaustão": "18.500 m³/h",
        "Última Preventiva": "10/11/2026",
        "Firmware IoT": "v4.1.0-durr",
      },
      historico: [
        {
          data: "Hoje, 16:40",
          nivel: "Ok",
          descricao:
            "Teste de aterramento eletrostático dentro da norma (< 1 MΩ).",
        },
        {
          data: "10/11/2026, 15:00",
          nivel: "Ok",
          descricao: "Substituição dos filtros absolutos do plenum superior.",
        },
      ],
    },
    {
      id: "R-08",
      nome: "Robô Solda MIG Yaskawa Motoman",
      setor: "Solda MIG",
      estado: "Atenção",
      oee: 85.4,
      diagnostico:
        "Contador atingiu 98.6% da vida útil preventiva recomendada para o redutor do eixo 3.",
      telemetria: {
        temperatura: {
          valor: 71,
          unidade: "°C",
          limite: 80,
          faixa: "Nominal até 68°C • Crítico > 80°C",
        },
        corrente: {
          valor: 35.0,
          unidade: "A",
          limite: 40,
          faixa: "Nominal 26–36A • Limite 40A",
        },
        ciclos: {
          valor: 118320,
          unidade: "ciclos",
          limite: 120000,
          faixa: "Revisão preventiva a cada 120.000 ciclos",
        },
        vibracao: {
          valor: 2.7,
          unidade: "mm/s",
          limite: 4.5,
          faixa: "ISO 10816: Próximo do limite de atenção (2.8)",
        },
      },
      fichaTecnica: {
        Fabricante: "Yaskawa Motoman",
        Modelo: "AR2010",
        Alimentação: "380V Trifásico / 60Hz",
        "Potência Nominal": "12 kVA",
        "Capacidade de Carga": "12 kg",
        "Última Preventiva": "18/08/2026",
        "Firmware IoT": "v3.7.9-yrc",
      },
      historico: [
        {
          data: "Hoje, 20:02",
          nivel: "Atenção",
          descricao:
            "Alerta preditivo: faltam 1.680 ciclos para revisão do eixo 3.",
        },
        {
          data: "19/11/2026, 13:15",
          nivel: "Ok",
          descricao: "Reaperto de cabos de potência na fonte de solda.",
        },
      ],
    },
  ]);

  const OS_INICIAIS = Object.freeze([
    {
      protocolo: "OS-2026-014",
      equipamentoId: "R-01",
      equipamentoNome: "Robô Solda Ponto KUKA KR-210",
      prioridade: "Crítica",
      nome: "Marcos Vinícius Ferreira",
      email: "marcos.ferreira@metalurgica.ind.br",
      telefone: "(49) 99812-4410",
      diagnostico:
        "Transformador da célula R-01 atingiu 94°C com queda no retorno do chiller. Necessário purgar linha e testar válvula solenoide.",
      criadaEm: "24/11/2026 21:45",
    },
  ]);

  const COMUNICADOS_INICIAIS = Object.freeze([
    {
      id: "COM-03",
      titulo: "Bloqueio LOTO obrigatório na Prensa Hidráulica P-04",
      categoria: "Segurança NR-12",
      autor: "TST Rodrigo Almeida",
      mensagem:
        "Enquanto a falha de pressão hidráulica não for sanada, manter a chave geral cadeada e a barreira física sinalizada conforme procedimento NR-12.",
      data: "24/11/2026 21:35",
    },
    {
      id: "COM-02",
      titulo: "Prioridade de manutenção preventiva no eixo 3 do R-08",
      categoria: "Engenharia",
      autor: "Eng. Mariana Costa",
      mensagem:
        "Programar parada de 90 minutos na janela de almoço de amanhã para substituição de graxa e inspeção do redutor do robô R-08 antes de atingir 120 mil ciclos.",
      data: "24/11/2026 19:20",
    },
    {
      id: "COM-01",
      titulo: "Passagem de turno 01 para turno 02 — Linha Solda Ponto",
      categoria: "Passagem de Turno",
      autor: "Líder Thiago Mendes",
      mensagem:
        "Célula R-05 operando com 94.8% de OEE e lote de longarinas 70% concluído. Acompanhar temperatura do transformador da R-01.",
      data: "24/11/2026 17:55",
    },
  ]);

  const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Índice O(1) para consultas frequentes por ID do equipamento
  const ATIVOS_POR_ID = new Map(
    ATIVOS_PLANTA.map((ativo) => [ativo.id, ativo]),
  );

  /* ========================================================================
     2. UTILITÁRIOS PUROS (SEGURANÇA, FORMATAÇÃO, DOM E STORAGE)
     ======================================================================== */
  function clonar(dado) {
    if (typeof structuredClone === "function") {
      return structuredClone(dado);
    }
    return JSON.parse(JSON.stringify(dado));
  }

  // Sanitização defensiva; toda inserção no DOM também usa textContent (zero innerHTML)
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
    if (digitos.length <= 6)
      return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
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
      Object.entries(opcoes.atributos).forEach(([k, v]) =>
        el.setAttribute(k, v),
      );
    }
    if (opcoes.dataset) {
      Object.entries(opcoes.dataset).forEach(([k, v]) => {
        el.dataset[k] = v;
      });
    }
    if (opcoes.filhos) {
      el.append(...opcoes.filhos);
    }
    return el;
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

  /* ========================================================================
     3. ESTADO CENTRAL E REFERÊNCIAS DO DOM
     ======================================================================== */
  const estado = {
    telaAtual: "monitoramento",
    filtroEstado: "todos",
    filtroCategoria: "todas",
    ativoSelecionadoId: ATIVOS_PLANTA[0]?.id ?? "",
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
      btnTema: $("#btn-alternar-tema"),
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
    dom.toast.textContent = mensagem;
    dom.toast.hidden = false;
    window.clearTimeout(estado.toastTimerId);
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

  /* ========================================================================
     4. NAVEGAÇÃO, PERFIL OPERACIONAL E TEMA
     ======================================================================== */
  function navegarPara(nomeTela, opcoes = {}) {
    if (!dom.telas[nomeTela]) return;

    estado.telaAtual = nomeTela;

    Object.entries(dom.telas).forEach(([chave, secao]) => {
      if (secao) secao.hidden = chave !== nomeTela;
    });

    dom.botoesNav.forEach((btn) => {
      const ehAtual = btn.dataset.tela === nomeTela;
      btn.classList.toggle("esta-atual", ehAtual);
      if (ehAtual) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    document.title = TITULOS_TELAS[nomeTela] || document.title;

    if (nomeTela === "detalhe") {
      if (opcoes.ativoId && ATIVOS_POR_ID.has(opcoes.ativoId)) {
        estado.ativoSelecionadoId = opcoes.ativoId;
      }
      renderizarDetalheAtivo(estado.ativoSelecionadoId);
    }

    if (nomeTela === "ordem-servico" && opcoes.ativoId && dom.osEquipamento) {
      dom.osEquipamento.value = opcoes.ativoId;
      if (opcoes.prioridade && dom.osPrioridade) {
        dom.osPrioridade.value = opcoes.prioridade;
      }
      validarCampoOs("equipamento");
      validarCampoOs("prioridade");
    }

    if (dom.conteudoPrincipal) {
      dom.conteudoPrincipal.focus({ preventScroll: true });
    }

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

  function aplicarTema(tema, persistir = true) {
    const ehEscuro = tema === "dark";
    const temaNormalizado = ehEscuro ? "dark" : "claro";

    document.body.dataset.tema = temaNormalizado;
    if (dom.btnTema) dom.btnTema.setAttribute("aria-pressed", String(ehEscuro));
    definirTexto(dom.iconeTema, ehEscuro ? "☀" : "☾");
    definirTexto(
      dom.rotuloTema,
      ehEscuro ? "Ativar modo claro" : "Ativar modo escuro",
    );

    const metaTema = document.querySelector('meta[name="theme-color"]');
    if (metaTema) {
      metaTema.setAttribute("content", ehEscuro ? "#0f1720" : "#f4f6f8");
    }

    if (persistir) Storage.salvar(CHAVES_STORAGE.tema, temaNormalizado);
  }

  /* ========================================================================
     5. TELA 1 — MONITORAMENTO, KPIS, OEE POR SETOR E FILTROS
     ======================================================================== */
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
      const classeCor = media >= 85 ? "ok" : media >= 70 ? "atencao" : "falha";

      const preenchimento = criarElemento("div", {
        classe: `trilha-progresso__preenchimento trilha-progresso__preenchimento--${classeCor}`,
      });
      preenchimento.style.width = `${Math.max(0, Math.min(100, media))}%`;

      const bloco = criarElemento("div", {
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
            filhos: [preenchimento],
          }),
        ],
      });

      frag.append(bloco);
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
    if (dom.bannerCritico) {
      dom.bannerCritico.classList.toggle("banner-critico--normal", !haFalhas);
    }

    if (haFalhas) {
      const principal = falhas[0];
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

    if (dom.btnInspecionarCritico)
      dom.btnInspecionarCritico.disabled = !haFalhas;
    if (dom.btnOsCritico) dom.btnOsCritico.disabled = !haFalhas;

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
      return [ativo.id, ativo.nome, ativo.setor].some((campo) =>
        normalizarBusca(campo).includes(termo),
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

  /* ========================================================================
     6. TELA 2 — DETALHE DO ATIVO E TELEMETRIA
     ======================================================================== */
  function renderizarDetalheAtivo(ativoId) {
    const ativo = ATIVOS_POR_ID.get(ativoId) || ATIVOS_PLANTA[0];
    if (!ativo) return;

    estado.ativoSelecionadoId = ativo.id;
    const slug = slugEstado(ativo.estado);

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

    if (dom.detalheDiagnostico) {
      dom.detalheDiagnostico.textContent = `Diagnóstico atual: ${ativo.diagnostico}`;
      dom.detalheDiagnostico.className = `alerta-diagnostico alerta-diagnostico--${slug}`;
    }

    if (dom.gradeTelemetria) {
      const fragTelemetria = document.createDocumentFragment();
      SENSORES_TELEMETRIA.forEach(({ chave, titulo }) => {
        const leitura = ativo.telemetria[chave];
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
      Object.entries(ativo.fichaTecnica).forEach(
        ([parametro, especificacao]) => {
          fragFicha.append(
            criarElemento("tr", {
              filhos: [
                criarElemento("th", {
                  texto: parametro,
                  atributos: { scope: "row" },
                }),
                criarElemento("td", { texto: especificacao }),
              ],
            }),
          );
        },
      );
      dom.tabelaFichaTecnica.replaceChildren(fragFicha);
    }

    if (dom.listaHistorico) {
      const fragHistorico = document.createDocumentFragment();
      ativo.historico.forEach((evento) => {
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

  /* ========================================================================
     7. TELA 3 — ORDEM DE SERVIÇO (VALIDAÇÃO, RASCUNHO E PERSISTÊNCIA)
     ======================================================================== */
  function definirErroCampo(inputEl, idErro, mensagem) {
    if (!inputEl) return true;
    const elErro = document.getElementById(idErro);
    if (elErro) elErro.textContent = mensagem;
    inputEl.setAttribute("aria-invalid", mensagem ? "true" : "false");
    return !mensagem;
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
          dom.osEquipamento?.value ? "" : "Selecione o equipamento afetado.",
        );
      case "prioridade":
        return definirErroCampo(
          dom.osPrioridade,
          "erro-os-prioridade",
          dom.osPrioridade?.value ? "" : "Informe a prioridade da intervenção.",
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
          digitos.length >= 10 && digitos.length <= 15
            ? ""
            : "O telefone deve conter entre 10 e 15 dígitos numéricos.",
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
    const campos = [
      "equipamento",
      "prioridade",
      "nome",
      "email",
      "telefone",
      "diagnostico",
    ];
    return campos.map(validarCampoOs).every(Boolean);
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
      equipamento: dom.osEquipamento?.value || "",
      prioridade: dom.osPrioridade?.value || "",
      nome: sanitizarTexto(dom.osNome?.value),
      email: sanitizarTexto(dom.osEmail?.value),
      telefone: sanitizarTexto(dom.osTelefone?.value),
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

    if (dom.osEquipamento) dom.osEquipamento.value = rascunho.equipamento || "";
    if (dom.osPrioridade) dom.osPrioridade.value = rascunho.prioridade || "";
    if (dom.osNome) dom.osNome.value = rascunho.nome || "";
    if (dom.osEmail) dom.osEmail.value = rascunho.email || "";
    if (dom.osTelefone) dom.osTelefone.value = rascunho.telefone || "";
    if (dom.osDiagnostico) dom.osDiagnostico.value = rascunho.diagnostico || "";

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
    ].forEach(([el, idErro]) => definirErroCampo(el, idErro, ""));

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
      telefone: sanitizarTexto(dom.osTelefone.value),
      diagnostico: sanitizarTexto(dom.osDiagnostico.value),
      criadaEm: formatarDataHoraAtual(),
    };

    estado.ordensServico.unshift(novaOs);
    Storage.salvar(CHAVES_STORAGE.listaOs, estado.ordensServico);
    limparFormularioOs(true);
    renderizarListaOs();
    exibirToast(`Ordem de Serviço ${novaOs.protocolo} emitida com sucesso.`);
  }

  /* ========================================================================
     8. TELA 4 — COMUNICADOS E DECISÕES OPERACIONAIS
     ======================================================================== */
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
          dom.comCategoria?.value ? "" : "Selecione a categoria do comunicado.",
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
    ].forEach(([el, idErro]) => definirErroCampo(el, idErro, ""));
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
    limparFormularioComunicado();
    renderizarComunicados();
    exibirToast("Comunicado publicado no mural operacional.");
  }

  /* ========================================================================
     9. RELÓGIO SINCRONIZADO, EVENTOS E INICIALIZAÇÃO
     ======================================================================== */
  function agendarRelogio() {
    definirTexto(dom.relogio, formatarHoraAtual());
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
    dom.btnTema?.addEventListener("click", () => {
      const proximo = document.body.dataset.tema === "dark" ? "claro" : "dark";
      aplicarTema(proximo);
    });

    // Tela 1 — Filtros e ações rápidas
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
      const falha = ATIVOS_PLANTA.find((a) => a.estado === "Falha");
      if (falha) navegarPara("detalhe", { ativoId: falha.id });
    });

    dom.btnOsCritico?.addEventListener("click", () => {
      const falha = ATIVOS_PLANTA.find((a) => a.estado === "Falha");
      if (falha)
        navegarPara("ordem-servico", {
          ativoId: falha.id,
          prioridade: "Crítica",
        });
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
    dom.osEquipamento?.addEventListener("change", () =>
      validarCampoOs("equipamento"),
    );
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
    dom.btnLimparOs?.addEventListener("click", () => limparFormularioOs(false));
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

    // Sincronização entre abas e retorno de visibilidade
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) agendarRelogio();
    });

    window.addEventListener("storage", (evento) => {
      if (evento.key === CHAVES_STORAGE.tema) {
        aplicarTema(Storage.ler(CHAVES_STORAGE.tema, "claro"), false);
      } else if (evento.key === CHAVES_STORAGE.perfil) {
        aplicarPerfil(Storage.ler(CHAVES_STORAGE.perfil, "tecnico"), false);
      } else if (evento.key === CHAVES_STORAGE.listaOs) {
        estado.ordensServico = Storage.ler(
          CHAVES_STORAGE.listaOs,
          OS_INICIAIS,
          Array.isArray,
        );
        renderizarListaOs();
      } else if (evento.key === CHAVES_STORAGE.comunicados) {
        estado.comunicados = Storage.ler(
          CHAVES_STORAGE.comunicados,
          COMUNICADOS_INICIAIS,
          Array.isArray,
        );
        renderizarComunicados();
      } else if (evento.key === CHAVES_STORAGE.rascunhoOs) {
        restaurarRascunhoOs();
      }
    });
  }

  function inicializar() {
    dom = mapearDom();

    estado.ordensServico = Storage.ler(
      CHAVES_STORAGE.listaOs,
      OS_INICIAIS,
      Array.isArray,
    );
    estado.comunicados = Storage.ler(
      CHAVES_STORAGE.comunicados,
      COMUNICADOS_INICIAIS,
      Array.isArray,
    );

    popularSeletoresEquipamentos();
    atualizarIndicadoresMonitoramento();
    renderizarGradeAtivos();
    renderizarDetalheAtivo(estado.ativoSelecionadoId);
    renderizarListaOs();
    renderizarComunicados();
    restaurarRascunhoOs();
    atualizarContadorDiagnostico();

    aplicarTema(Storage.ler(CHAVES_STORAGE.tema, "claro"), false);
    aplicarPerfil(Storage.ler(CHAVES_STORAGE.perfil, "tecnico"), false);
    agendarRelogio();

    registrarEventos();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializar, { once: true });
  } else {
    inicializar();
  }
})();
