"use strict";

/* ==========================================================================
   1. Dados Estáticos Client-Side (Modelo JSON dos 6 Ativos Industriais)
   ========================================================================== */
const ATIVOS_PLANTA = [
  {
    id: "R-01",
    nome: "Robô Solda Ponto KUKA KR-210",
    setor: "Solda Ponto",
    estado: "Falha",
    oee: 61.5,
    diagnostico: "Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático de segurança acionado.",
    telemetria: {
      temperatura: { valor: 94, unidade: "°C", limite: 85, faixa: "Nominal até 75°C • Crítico > 85°C" },
      corrente: { valor: 48.2, unidade: "A", limite: 45, faixa: "Nominal 32–42A • Limite 45A" },
      ciclos: { valor: 142890, unidade: "ciclos", limite: 150000, faixa: "Revisão preventiva a cada 150.000 ciclos" },
      vibracao: { valor: 4.2, unidade: "mm/s", limite: 4.5, faixa: "ISO 10816: Normal < 2.8 mm/s" }
    },
    fichaTecnica: {
      "Fabricante": "KUKA Robotics",
      "Modelo": "KR 210 R2700-2",
      "Alimentação": "380V Trifásico / 60Hz",
      "Potência Nominal": "24 kVA",
      "Capacidade de Carga": "210 kg",
      "Última Preventiva": "12/09/2026",
      "Firmware IoT": "v4.8.2-industrial"
    },
    historico: [
      { data: "Hoje, 21:42", nivel: "Falha", descricao: "Intertravamento térmico disparado: transformador atingiu 94°C." },
      { data: "Hoje, 20:15", nivel: "Atenção", descricao: "Fluxo de água gelada no circuito de resfriamento caiu 18%." },
      { data: "Ontem, 14:30", nivel: "Ok", descricao: "Calibração automática de força da pinça concluída sem desvios." }
    ]
  },
  {
    id: "R-02",
    nome: "Robô Solda MIG ABB IRB-2600",
    setor: "Solda MIG",
    estado: "Atenção",
    oee: 83.0,
    diagnostico: "Oscilação na vazão do gás de proteção (Ar/CO₂) e temperatura próxima ao limite de alerta (76°C).",
    telemetria: {
      temperatura: { valor: 76, unidade: "°C", limite: 80, faixa: "Nominal até 70°C • Crítico > 80°C" },
      corrente: { valor: 36.4, unidade: "A", limite: 40, faixa: "Nominal 28–38A • Limite 40A" },
      ciclos: { valor: 98420, unidade: "ciclos", limite: 120000, faixa: "Revisão preventiva a cada 120.000 ciclos" },
      vibracao: { valor: 3.1, unidade: "mm/s", limite: 4.5, faixa: "ISO 10816: Alerta entre 2.8 e 4.5 mm/s" }
    },
    fichaTecnica: {
      "Fabricante": "ABB Robotics",
      "Modelo": "IRB 2600ID-15/1.85",
      "Alimentação": "380V Trifásico / 60Hz",
      "Potência Nominal": "14.5 kVA",
      "Capacidade de Carga": "15 kg",
      "Última Preventiva": "03/10/2026",
      "Firmware IoT": "v3.11.0-abb"
    },
    historico: [
      { data: "Hoje, 21:10", nivel: "Atenção", descricao: "Sensor de vazão registrou queda intermitente na linha de gás." },
      { data: "Ontem, 18:05", nivel: "Ok", descricao: "Troca de bico de contato e limpeza da tocha realizados." }
    ]
  },
  {
    id: "P-04",
    nome: "Prensa Hidráulica Schuler 800T",
    setor: "Estamparia",
    estado: "Falha",
    oee: 54.0,
    diagnostico: "Queda abrupta de pressão no circuito hidráulico principal acompanhada de vibração severa (6.8 mm/s).",
    telemetria: {
      temperatura: { valor: 88, unidade: "°C", limite: 80, faixa: "Óleo hidráulico: Nominal até 65°C • Crítico > 80°C" },
      corrente: { valor: 118.5, unidade: "A", limite: 110, faixa: "Motor principal: Nominal 80–105A" },
      ciclos: { valor: 64120, unidade: "ciclos", limite: 70000, faixa: "Inspeção de válvulas a cada 70.000 ciclos" },
      vibracao: { valor: 6.8, unidade: "mm/s", limite: 4.5, faixa: "ISO 10816: Crítico > 4.5 mm/s" }
    },
    fichaTecnica: {
      "Fabricante": "Schuler Presses",
      "Modelo": "HP-800 ServoHydraulik",
      "Alimentação": "440V Trifásico / 60Hz",
      "Potência Nominal": "75 kW",
      "Força Nominal": "800 Toneladas",
      "Última Preventiva": "21/08/2026",
      "Firmware IoT": "v2.9.4-plc"
    },
    historico: [
      { data: "Hoje, 21:28", nivel: "Falha", descricao: "Pressostato PT-04 acusou perda de 42 bar durante curso de descida." },
      { data: "Hoje, 19:50", nivel: "Atenção", descricao: "Vibração da bomba hidráulica ultrapassou 4.8 mm/s." },
      { data: "20/11/2026, 09:00", nivel: "Ok", descricao: "Cortina de luz NR-12 validada em inspeção diária." }
    ]
  },
  {
    id: "R-05",
    nome: "Robô Solda Ponto FANUC R-2000iC",
    setor: "Solda Ponto",
    estado: "Ok",
    oee: 94.8,
    diagnostico: "Operando dentro de todos os parâmetros nominais de corrente, refrigeração e repetibilidade.",
    telemetria: {
      temperatura: { valor: 58, unidade: "°C", limite: 85, faixa: "Nominal até 75°C • Crítico > 85°C" },
      corrente: { valor: 33.1, unidade: "A", limite: 45, faixa: "Nominal 30–40A • Limite 45A" },
      ciclos: { valor: 74310, unidade: "ciclos", limite: 150000, faixa: "Revisão preventiva a cada 150.000 ciclos" },
      vibracao: { valor: 1.4, unidade: "mm/s", limite: 4.5, faixa: "ISO 10816: Normal < 2.8 mm/s" }
    },
    fichaTecnica: {
      "Fabricante": "FANUC",
      "Modelo": "R-2000iC/210F",
      "Alimentação": "380V Trifásico / 60Hz",
      "Potência Nominal": "22 kVA",
      "Capacidade de Carga": "210 kg",
      "Última Preventiva": "05/11/2026",
      "Firmware IoT": "v5.2.1-fanuc"
    },
    historico: [
      { data: "Hoje, 18:00", nivel: "Ok", descricao: "Checklist de passagem de turno aprovado sem ocorrências." },
      { data: "05/11/2026, 11:20", nivel: "Ok", descricao: "Lubrificação dos 6 eixos concluída na manutenção preventiva." }
    ]
  },
  {
    id: "PT-02",
    nome: "Cabine Pintura Eletrostática Dürr",
    setor: "Pintura",
    estado: "Ok",
    oee: 91.5,
    diagnostico: "Pressão positiva de cabine, exaustão e atomização eletrostática estabilizadas.",
    telemetria: {
      temperatura: { valor: 26, unidade: "°C", limite: 38, faixa: "Ambiente controlado: 22–30°C" },
      corrente: { valor: 19.8, unidade: "A", limite: 28, faixa: "Exaustores e bombas: 16–24A" },
      ciclos: { valor: 41500, unidade: "ciclos", limite: 60000, faixa: "Troca de filtros a cada 60.000 ciclos" },
      vibracao: { valor: 0.9, unidade: "mm/s", limite: 3.5, faixa: "ISO 10816: Normal < 2.0 mm/s" }
    },
    fichaTecnica: {
      "Fabricante": "Dürr Systems",
      "Modelo": "EcoBell3 PaintCell",
      "Alimentação": "380V Trifásico / 60Hz",
      "Potência Nominal": "18 kW",
      "Vazão de Exaustão": "18.500 m³/h",
      "Última Preventiva": "10/11/2026",
      "Firmware IoT": "v4.1.0-durr"
    },
    historico: [
      { data: "Hoje, 16:40", nivel: "Ok", descricao: "Teste de aterramento eletrostático dentro da norma (< 1 MΩ)." },
      { data: "10/11/2026, 15:00", nivel: "Ok", descricao: "Substituição dos filtros absolutos do plenum superior." }
    ]
  },
  {
    id: "R-08",
    nome: "Robô Solda MIG Yaskawa Motoman",
    setor: "Solda MIG",
    estado: "Atenção",
    oee: 85.4,
    diagnostico: "Contador atingiu 98.6% da vida útil preventiva recomendada para o redutor do eixo 3.",
    telemetria: {
      temperatura: { valor: 71, unidade: "°C", limite: 80, faixa: "Nominal até 68°C • Crítico > 80°C" },
      corrente: { valor: 35.0, unidade: "A", limite: 40, faixa: "Nominal 26–36A • Limite 40A" },
      ciclos: { valor: 118320, unidade: "ciclos", limite: 120000, faixa: "Revisão preventiva a cada 120.000 ciclos" },
      vibracao: { valor: 2.7, unidade: "mm/s", limite: 4.5, faixa: "ISO 10816: Próximo do limite de atenção (2.8)" }
    },
    fichaTecnica: {
      "Fabricante": "Yaskawa Motoman",
      "Modelo": "AR2010",
      "Alimentação": "380V Trifásico / 60Hz",
      "Potência Nominal": "12 kVA",
      "Capacidade de Carga": "12 kg",
      "Última Preventiva": "18/08/2026",
      "Firmware IoT": "v3.7.9-yrc"
    },
    historico: [
      { data: "Hoje, 20:02", nivel: "Atenção", descricao: "Alerta preditivo: faltam 1.680 ciclos para revisão do eixo 3." },
      { data: "19/11/2026, 13:15", nivel: "Ok", descricao: "Reaperto de cabos de potência na fonte de solda." }
    ]
  }
];

const CHAVES_STORAGE = {
  tema: "ihm_metalurgica_tema",
  perfil: "ihm_metalurgica_perfil",
  rascunhoOs: "ihm_metalurgica_rascunho_os",
  listaOs: "ihm_metalurgica_ordens_servico",
  comunicados: "ihm_metalurgica_comunicados"
};

const OS_INICIAIS = [
  {
    protocolo: "OS-2026-014",
    equipamentoId: "R-01",
    equipamentoNome: "Robô Solda Ponto KUKA KR-210",
    prioridade: "Crítica",
    nome: "Marcos Vinícius Ferreira",
    email: "marcos.ferreira@metalurgica.ind.br",
    telefone: "(49) 99812-4410",
    diagnostico: "Transformador da célula R-01 atingiu 94°C com queda no retorno do chiller. Necessário purgar linha e testar válvula solenoide.",
    criadaEm: "24/11/2026 21:45"
  }
];

const COMUNICADOS_INICIAIS = [
  {
    id: "COM-03",
    titulo: "Bloqueio LOTO obrigatório na Prensa Hidráulica P-04",
    categoria: "Segurança NR-12",
    autor: "TST Rodrigo Almeida",
    mensagem: "Enquanto a falha de pressão hidráulica não for sanada, manter a chave geral cadeada e a barreira física sinalizada conforme procedimento NR-12.",
    data: "24/11/2026 21:35"
  },
  {
    id: "COM-02",
    titulo: "Prioridade de manutenção preventiva no eixo 3 do R-08",
    categoria: "Engenharia",
    autor: "Eng. Mariana Costa",
    mensagem: "Programar parada de 90 minutos na janela de almoço de amanhã para substituição de graxa e inspeção do redutor do robô R-08 antes de atingir 120 mil ciclos.",
    data: "24/11/2026 19:20"
  },
  {
    id: "COM-01",
    titulo: "Passagem de turno 01 para turno 02 — Linha Solda Ponto",
    categoria: "Passagem de Turno",
    autor: "Líder Thiago Mendes",
    mensagem: "Célula R-05 operando com 94.8% de OEE e lote de longarinas 70% concluído. Acompanhar temperatura do transformador da R-01.",
    data: "24/11/2026 17:55"
  }
];

/* ==========================================================================
   2. Estado da Aplicação e Referências do DOM
   ========================================================================== */
const estadoApp = {
  telaAtual: "monitoramento",
  filtroEstado: "todos",
  filtroCategoria: "todas",
  ativoSelecionadoId: ATIVOS_PLANTA[0].id,
  ordensServico: [],
  comunicados: []
};

const dom = {
  telas: {
    monitoramento: document.querySelector("#tela-monitoramento"),
    detalhe: document.querySelector("#tela-detalhe"),
    "ordem-servico": document.querySelector("#tela-ordem-servico"),
    comunicados: document.querySelector("#tela-comunicados")
  },
  botoesNav: [...document.querySelectorAll("[data-tela]")],
  linksTela: [...document.querySelectorAll("[data-ir-tela]")],
  conteudoPrincipal: document.querySelector("#conteudo-principal"),
  relogio: document.querySelector("#relogio-local"),
  toast: document.querySelector("#toast-aviso"),

  btnTecnico: document.querySelector("#btn-perfil-tecnico"),
  btnEngenheiro: document.querySelector("#btn-perfil-engenheiro"),
  btnTema: document.querySelector("#btn-alternar-tema"),
  iconeTema: document.querySelector("#icone-tema"),
  rotuloTema: document.querySelector("#rotulo-tema"),
  perfilIcone: document.querySelector("#perfil-icone"),
  perfilTitulo: document.querySelector("#perfil-titulo"),
  perfilDescricao: document.querySelector("#perfil-descricao"),

  navFalhas: document.querySelector("#nav-qtd-falhas"),
  navOs: document.querySelector("#nav-qtd-os"),
  navComunicados: document.querySelector("#nav-qtd-comunicados"),

  bannerCritico: document.querySelector("#banner-critico"),
  tituloAlertaCritico: document.querySelector("#titulo-alerta-critico"),
  textoQtdCriticos: document.querySelector("#texto-qtd-criticos"),
  ativoCriticoNome: document.querySelector("#ativo-critico-nome"),
  ativoCriticoResumo: document.querySelector("#ativo-critico-resumo"),
  btnInspecionarCritico: document.querySelector("#btn-inspecionar-critico"),
  btnOsCritico: document.querySelector("#btn-os-critico"),
  kpiOee: document.querySelector("#kpi-oee"),
  kpiOk: document.querySelector("#kpi-ok"),
  kpiTotal: document.querySelector("#kpi-total"),
  kpiAtencao: document.querySelector("#kpi-atencao"),
  kpiFalha: document.querySelector("#kpi-falha"),
  gradeOeeSetores: document.querySelector("#grade-oee-setores"),
  filtroBusca: document.querySelector("#filtro-busca"),
  filtroSetor: document.querySelector("#filtro-setor"),
  btnLimparFiltros: document.querySelector("#btn-limpar-filtros"),
  btnRedefinirVazio: document.querySelector("#btn-redefinir-vazio"),
  chipsEstado: [...document.querySelectorAll("[data-estado]")],
  anuncioResultados: document.querySelector("#anuncio-resultados"),
  gradeAtivos: document.querySelector("#grade-ativos"),
  estadoVazio: document.querySelector("#estado-vazio"),

  detalheCodigo: document.querySelector("#detalhe-codigo"),
  detalheBadge: document.querySelector("#detalhe-badge"),
  tituloDetalhe: document.querySelector("#titulo-detalhe"),
  detalheSubtitulo: document.querySelector("#detalhe-subtitulo"),
  seletorAtivoDetalhe: document.querySelector("#seletor-ativo-detalhe"),
  btnDetalheAbrirOs: document.querySelector("#btn-detalhe-abrir-os"),
  detalheDiagnostico: document.querySelector("#detalhe-diagnostico"),
  gradeTelemetria: document.querySelector("#grade-telemetria"),
  tabelaFichaTecnica: document.querySelector("#tabela-ficha-tecnica"),
  listaHistorico: document.querySelector("#lista-historico"),

  avisoRascunho: document.querySelector("#aviso-rascunho"),
  btnDescartarRascunho: document.querySelector("#btn-descartar-rascunho"),
  formOs: document.querySelector("#form-os"),
  osEquipamento: document.querySelector("#os-equipamento"),
  osPrioridade: document.querySelector("#os-prioridade"),
  osNome: document.querySelector("#os-nome"),
  osEmail: document.querySelector("#os-email"),
  osTelefone: document.querySelector("#os-telefone"),
  osDiagnostico: document.querySelector("#os-diagnostico"),
  contadorDiagnostico: document.querySelector("#contador-diagnostico"),
  btnSalvarRascunho: document.querySelector("#btn-salvar-rascunho"),
  btnLimparOs: document.querySelector("#btn-limpar-os"),
  listaOs: document.querySelector("#lista-os"),
  resumoQtdOs: document.querySelector("#resumo-qtd-os"),

  formComunicado: document.querySelector("#form-comunicado"),
  comTitulo: document.querySelector("#com-titulo"),
  comCategoria: document.querySelector("#com-categoria"),
  comAutor: document.querySelector("#com-autor"),
  comMensagem: document.querySelector("#com-mensagem"),
  chipsCategoria: [...document.querySelectorAll("[data-categoria]")],
  muralComunicados: document.querySelector("#mural-comunicados")
};

let temporizadorToast;

/* ==========================================================================
   3. Utilitários de Segurança (Anti-XSS), Storage e Criação de Nós DOM
   ========================================================================== */
function sanitizarTexto(valor) {
  return String(valor ?? "")
    .replace(/[<>]/g, "")
    .replace(/javascript:/gi, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim();
}

function criarNo(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function slugEstado(estado) {
  if (estado === "Ok") return "ok";
  if (estado === "Atenção") return "atencao";
  return "falha";
}

function lerStorage(chave, padrao) {
  try {
    const bruto = localStorage.getItem(chave);
    return bruto ? JSON.parse(bruto) : padrao;
  } catch {
    return padrao;
  }
}

function salvarStorage(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
}

function removerStorage(chave) {
  try {
    localStorage.removeItem(chave);
  } catch {
    // Silencioso caso o navegador bloqueie storage
  }
}

function formatarDataHoraAtual() {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
}

function exibirToast(mensagem) {
  dom.toast.textContent = mensagem;
  dom.toast.hidden = false;
  window.clearTimeout(temporizadorToast);
  temporizadorToast = window.setTimeout(() => {
    dom.toast.hidden = true;
  }, 4000);
}

/* ==========================================================================
   4. Navegação sem Rotas Cegas, Perfil e Tema
   ========================================================================== */
function navegarPara(nomeTela, opcoes = {}) {
  if (!dom.telas[nomeTela]) return;

  estadoApp.telaAtual = nomeTela;

  Object.entries(dom.telas).forEach(([chave, secao]) => {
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

  const titulos = {
    monitoramento: "Monitoramento | Metalúrgica Digital IHM",
    detalhe: "Detalhe do Ativo | Metalúrgica Digital IHM",
    "ordem-servico": "Ordem de Serviço | Metalúrgica Digital IHM",
    comunicados: "Comunicados e Decisões | Metalúrgica Digital IHM"
  };
  document.title = titulos[nomeTela];

  if (nomeTela === "detalhe") {
    if (opcoes.ativoId) {
      estadoApp.ativoSelecionadoId = opcoes.ativoId;
    }
    renderizarDetalheAtivo(estadoApp.ativoSelecionadoId);
  }

  if (nomeTela === "ordem-servico" && opcoes.ativoId) {
    dom.osEquipamento.value = opcoes.ativoId;
    if (opcoes.prioridade) {
      dom.osPrioridade.value = opcoes.prioridade;
    }
    validarCampoOs("equipamento");
    validarCampoOs("prioridade");
  }

  dom.conteudoPrincipal.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function aplicarPerfil(perfil) {
  const tecnico = perfil === "tecnico";
  document.body.dataset.perfil = tecnico ? "tecnico" : "engenheiro";

  dom.btnTecnico.classList.toggle("esta-ativo", tecnico);
  dom.btnEngenheiro.classList.toggle("esta-ativo", !tecnico);
  dom.btnTecnico.setAttribute("aria-pressed", String(tecnico));
  dom.btnEngenheiro.setAttribute("aria-pressed", String(!tecnico));

  dom.perfilIcone.textContent = tecnico ? "⚒" : "▥";
  dom.perfilTitulo.textContent = tecnico
    ? "Perfil: Técnico de Manutenção (Tablet Chão de Fábrica)"
    : "Perfil: Engenheiro de Produção (Sala de Controle • Desktop)";
  dom.perfilDescricao.textContent = tecnico
    ? "Alvos de toque ampliados (52px), alerta crítico reforçado e acesso imediato à abertura de Ordem de Serviço."
    : "Visão analítica com comparativo de OEE por setor, filtros combinados e registro de diretrizes operacionais.";

  salvarStorage(CHAVES_STORAGE.perfil, tecnico ? "tecnico" : "engenheiro");
}

function aplicarTema(tema) {
  const escuro = tema === "dark";
  document.body.dataset.tema = escuro ? "dark" : "claro";
  dom.btnTema.setAttribute("aria-pressed", String(escuro));
  dom.iconeTema.textContent = escuro ? "☀" : "☾";
  dom.rotuloTema.textContent = escuro ? "Ativar modo claro" : "Ativar modo escuro";

  const metaTema = document.querySelector('meta[name="theme-color"]');
  if (metaTema) {
    metaTema.setAttribute("content", escuro ? "#0f1720" : "#f4f6f8");
  }

  salvarStorage(CHAVES_STORAGE.tema, escuro ? "dark" : "claro");
}

/* ==========================================================================
   5. Tela 1 — Monitoramento, KPIs, Painel Analítico e Filtros Combinados
   ========================================================================== */
function popularSeletoresEquipamentos() {
  const setores = [...new Set(ATIVOS_PLANTA.map((a) => a.setor))];
  dom.filtroSetor.replaceChildren(criarNo("option", "", `Todos os setores (${setores.length})`));
  dom.filtroSetor.firstChild.value = "";

  setores.forEach((setor) => {
    const qtd = ATIVOS_PLANTA.filter((a) => a.setor === setor).length;
    const opt = criarNo("option", "", `${setor} (${qtd})`);
    opt.value = setor;
    dom.filtroSetor.append(opt);
  });

  dom.seletorAtivoDetalhe.replaceChildren();
  ATIVOS_PLANTA.forEach((ativo) => {
    const opt = criarNo("option", "", `${ativo.id} — ${ativo.nome}`);
    opt.value = ativo.id;
    dom.seletorAtivoDetalhe.append(opt);
  });

  const placeholder = criarNo("option", "", "Selecione o equipamento...");
  placeholder.value = "";
  dom.osEquipamento.replaceChildren(placeholder);

  ATIVOS_PLANTA.forEach((ativo) => {
    const opt = criarNo("option", "", `${ativo.id} — ${ativo.nome} (${ativo.estado})`);
    opt.value = ativo.id;
    dom.osEquipamento.append(opt);
  });
}

function atualizarIndicadoresMonitoramento() {
  const ok = ATIVOS_PLANTA.filter((a) => a.estado === "Ok");
  const atencao = ATIVOS_PLANTA.filter((a) => a.estado === "Atenção");
  const falhas = ATIVOS_PLANTA.filter((a) => a.estado === "Falha");
  const mediaOee = ATIVOS_PLANTA.reduce((acc, a) => acc + a.oee, 0) / ATIVOS_PLANTA.length;

  dom.kpiOee.textContent = `${mediaOee.toFixed(1)}%`;
  dom.kpiOk.textContent = String(ok.length);
  dom.kpiTotal.textContent = `de ${ATIVOS_PLANTA.length} ativos`;
  dom.kpiAtencao.textContent = String(atencao.length);
  dom.kpiFalha.textContent = String(falhas.length);
  dom.navFalhas.textContent = String(falhas.length);

  if (falhas.length > 0) {
    const principal = falhas[0];
    dom.bannerCritico.classList.remove("banner-critico--normal");
    dom.tituloAlertaCritico.textContent = "AÇÃO IMEDIATA NECESSÁRIA";
    dom.textoQtdCriticos.textContent = `${falhas.length} equipamento(s) em falha crítica`;
    dom.ativoCriticoNome.textContent = `${principal.nome} (${principal.id}) — ${principal.setor}`;
    dom.ativoCriticoResumo.textContent = principal.diagnostico;
    dom.btnInspecionarCritico.disabled = false;
    dom.btnOsCritico.disabled = false;
  } else {
    dom.bannerCritico.classList.add("banner-critico--normal");
    dom.tituloAlertaCritico.textContent = "OPERAÇÃO ESTÁVEL";
    dom.textoQtdCriticos.textContent = "0 falhas críticas ativas";
    dom.ativoCriticoNome.textContent = "Todos os equipamentos operando sem bloqueio crítico";
    dom.ativoCriticoResumo.textContent = "Continue monitorando alertas preditivos na grade abaixo.";
    dom.btnInspecionarCritico.disabled = true;
    dom.btnOsCritico.disabled = true;
  }

  renderizarAnaliticoSetores();
}

function renderizarAnaliticoSetores() {
  const setores = [...new Set(ATIVOS_PLANTA.map((a) => a.setor))];
  dom.gradeOeeSetores.replaceChildren();

  setores.forEach((setor) => {
    const ativosSetor = ATIVOS_PLANTA.filter((a) => a.setor === setor);
    const media = ativosSetor.reduce((acc, item) => acc + item.oee, 0) / ativosSetor.length;
    const classeCor = media >= 85 ? "ok" : media >= 70 ? "atencao" : "falha";

    const bloco = criarNo("div", "barra-setor");
    const topo = criarNo("div", "barra-setor__topo");
    topo.append(criarNo("span", "", setor), criarNo("span", "", `${media.toFixed(1)}%`));

    const trilha = criarNo("div", "trilha-progresso");
    const preenchimento = criarNo("div", `trilha-progresso__preenchimento trilha-progresso__preenchimento--${classeCor}`);
    preenchimento.style.width = `${Math.min(100, media)}%`;
    trilha.append(preenchimento);

    bloco.append(topo, trilha);
    dom.gradeOeeSetores.append(bloco);
  });
}

function obterAtivosFiltrados() {
  const busca = dom.filtroBusca.value.trim().toLocaleLowerCase("pt-BR");
  const setor = dom.filtroSetor.value;

  return ATIVOS_PLANTA.filter((ativo) => {
    const bateTexto = !busca || [ativo.id, ativo.nome, ativo.setor].some((campo) =>
      campo.toLocaleLowerCase("pt-BR").includes(busca)
    );
    const bateSetor = !setor || ativo.setor === setor;
    const bateEstado = estadoApp.filtroEstado === "todos" || ativo.estado === estadoApp.filtroEstado;
    return bateTexto && bateSetor && bateEstado;
  });
}

function criarCartaoAtivo(ativo) {
  const slug = slugEstado(ativo.estado);
  const cartao = criarNo("article", `cartao-ativo cartao-ativo--${slug}`);

  const topo = criarNo("div", "cartao-ativo__topo");
  topo.append(
    criarNo("span", "codigo-ativo", ativo.id),
    criarNo("span", `badge-estado badge-estado--${slug}`, ativo.estado)
  );

  const titulo = criarNo("h3", "", ativo.nome);
  const setor = criarNo("p", "cartao-ativo__setor", `Setor: ${ativo.setor}`);
  const resumo = criarNo("p", "cartao-ativo__resumo", ativo.diagnostico);

  const metricas = criarNo("div", "cartao-ativo__metricas");
  [
    ["Temp.", `${ativo.telemetria.temperatura.valor}${ativo.telemetria.temperatura.unidade}`],
    ["OEE", `${ativo.oee.toFixed(1)}%`],
    ["Vibração", `${ativo.telemetria.vibracao.valor} ${ativo.telemetria.vibracao.unidade}`]
  ].forEach(([rotulo, valor]) => {
    const item = criarNo("div", "mini-metrica");
    item.append(criarNo("span", "", rotulo), criarNo("strong", "", valor));
    metricas.append(item);
  });

  const acoes = criarNo("div", "cartao-ativo__acoes");
  const btnDetalhes = criarNo("button", "btn btn--secundario btn--compacto", "Ver Detalhes");
  btnDetalhes.type = "button";
  btnDetalhes.dataset.acaoAtivo = "detalhe";
  btnDetalhes.dataset.ativoId = ativo.id;

  const classeOs = ativo.estado === "Falha" ? "btn btn--perigo btn--compacto" : "btn btn--primario btn--compacto";
  const btnOs = criarNo("button", classeOs, "Abrir OS");
  btnOs.type = "button";
  btnOs.dataset.acaoAtivo = "os";
  btnOs.dataset.ativoId = ativo.id;

  acoes.append(btnDetalhes, btnOs);
  cartao.append(topo, titulo, setor, resumo, metricas, acoes);
  return cartao;
}

function renderizarGradeAtivos() {
  const filtrados = obterAtivosFiltrados();
  dom.gradeAtivos.replaceChildren(...filtrados.map(criarCartaoAtivo));

  const vazio = filtrados.length === 0;
  dom.gradeAtivos.hidden = vazio;
  dom.estadoVazio.hidden = !vazio;
  dom.anuncioResultados.textContent = vazio
    ? "Nenhum ativo encontrado para os filtros aplicados."
    : `Exibindo ${filtrados.length} de ${ATIVOS_PLANTA.length} ativos monitorados.`;
}

function redefinirFiltros() {
  dom.filtroBusca.value = "";
  dom.filtroSetor.value = "";
  estadoApp.filtroEstado = "todos";
  dom.chipsEstado.forEach((chip) => {
    const ativo = chip.dataset.estado === "todos";
    chip.classList.toggle("esta-ativo", ativo);
    chip.setAttribute("aria-pressed", String(ativo));
  });
  renderizarGradeAtivos();
  dom.filtroBusca.focus();
}

/* ==========================================================================
   6. Tela 2 — Detalhe do Robô / Ativo
   ========================================================================== */
function renderizarDetalheAtivo(ativoId) {
  const ativo = ATIVOS_PLANTA.find((item) => item.id === ativoId) || ATIVOS_PLANTA[0];
  estadoApp.ativoSelecionadoId = ativo.id;
  const slug = slugEstado(ativo.estado);

  dom.seletorAtivoDetalhe.value = ativo.id;
  dom.detalheCodigo.textContent = ativo.id;
  dom.detalheBadge.textContent = ativo.estado;
  dom.detalheBadge.className = `badge-estado badge-estado--${slug}`;
  dom.tituloDetalhe.textContent = ativo.nome;
  dom.detalheSubtitulo.textContent = `Setor: ${ativo.setor} • OEE atual: ${ativo.oee.toFixed(1)}%`;

  dom.detalheDiagnostico.textContent = `Diagnóstico atual: ${ativo.diagnostico}`;
  dom.detalheDiagnostico.className = `alerta-diagnostico alerta-diagnostico--${slug}`;

  const sensores = [
    { chave: "temperatura", titulo: "Temperatura" },
    { chave: "corrente", titulo: "Corrente Elétrica" },
    { chave: "ciclos", titulo: "Contador de Ciclos" },
    { chave: "vibracao", titulo: "Vibração Mecânica" }
  ];

  dom.gradeTelemetria.replaceChildren();
  sensores.forEach(({ chave, titulo }) => {
    const leitura = ativo.telemetria[chave];
    const percentual = Math.min(100, Math.round((leitura.valor / leitura.limite) * 100));
    const cor = percentual >= 95 ? "falha" : percentual >= 80 ? "atencao" : "ok";

    const card = criarNo("article", "cartao-sensor");
    const topo = criarNo("div", "cartao-sensor__rotulo");
    topo.append(criarNo("span", "", titulo), criarNo("span", "", `${percentual}% lim.`));

    const valorFormatado = chave === "ciclos"
      ? `${leitura.valor.toLocaleString("pt-BR")}`
      : `${leitura.valor} ${leitura.unidade}`;

    const valor = criarNo("strong", "cartao-sensor__valor", valorFormatado);

    const trilha = criarNo("div", "trilha-progresso");
    const barra = criarNo("div", `trilha-progresso__preenchimento trilha-progresso__preenchimento--${cor}`);
    barra.style.width = `${percentual}%`;
    trilha.append(barra);

    const faixa = criarNo("p", "cartao-sensor__faixa", leitura.faixa);
    card.append(topo, valor, trilha, faixa);
    dom.gradeTelemetria.append(card);
  });

  dom.tabelaFichaTecnica.replaceChildren();
  Object.entries(ativo.fichaTecnica).forEach(([parametro, especificacao]) => {
    const linha = document.createElement("tr");
    const th = criarNo("th", "", parametro);
    th.scope = "row";
    const td = criarNo("td", "", especificacao);
    linha.append(th, td);
    dom.tabelaFichaTecnica.append(linha);
  });

  dom.listaHistorico.replaceChildren();
  ativo.historico.forEach((evento) => {
    const slugEvento = slugEstado(evento.nivel);
    const li = criarNo("li", `evento-item evento-item--${slugEvento}`);
    const topo = criarNo("div", "evento-item__topo");
    topo.append(criarNo("span", "", evento.data), criarNo("strong", "", evento.nivel.toUpperCase()));
    li.append(topo, criarNo("p", "", evento.descricao));
    dom.listaHistorico.append(li);
  });
}

/* ==========================================================================
   7. Tela 3 — Ordem de Serviço (Validação em Tempo Real + Rascunho + Lista)
   ========================================================================== */
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function definirErroCampo(inputEl, idErro, mensagem) {
  const elErro = document.querySelector(`#${idErro}`);
  if (elErro) elErro.textContent = mensagem;
  inputEl.setAttribute("aria-invalid", mensagem ? "true" : "false");
  return !mensagem;
}

function atualizarContadorDiagnostico() {
  const tamanho = sanitizarTexto(dom.osDiagnostico.value).length;
  dom.contadorDiagnostico.textContent = `${tamanho} / 15 caracteres mínimos`;
  dom.contadorDiagnostico.classList.toggle("contador-caracteres--valido", tamanho >= 15);
}

function validarCampoOs(nomeCampo) {
  switch (nomeCampo) {
    case "equipamento":
      return definirErroCampo(
        dom.osEquipamento,
        "erro-os-equipamento",
        dom.osEquipamento.value ? "" : "Selecione o equipamento afetado."
      );
    case "prioridade":
      return definirErroCampo(
        dom.osPrioridade,
        "erro-os-prioridade",
        dom.osPrioridade.value ? "" : "Informe a prioridade da intervenção."
      );
    case "nome": {
      const valor = sanitizarTexto(dom.osNome.value);
      return definirErroCampo(
        dom.osNome,
        "erro-os-nome",
        valor.length >= 3 ? "" : "Informe o nome completo do solicitante."
      );
    }
    case "email": {
      const valor = sanitizarTexto(dom.osEmail.value);
      return definirErroCampo(
        dom.osEmail,
        "erro-os-email",
        REGEX_EMAIL.test(valor) ? "" : "Digite um e-mail válido (ex: nome@empresa.com)."
      );
    }
    case "telefone": {
      const apenasDigitos = dom.osTelefone.value.replace(/\D/g, "");
      return definirErroCampo(
        dom.osTelefone,
        "erro-os-telefone",
        apenasDigitos.length >= 10 ? "" : "O telefone deve conter pelo menos 10 dígitos numéricos."
      );
    }
    case "diagnostico": {
      const valor = sanitizarTexto(dom.osDiagnostico.value);
      return definirErroCampo(
        dom.osDiagnostico,
        "erro-os-diagnostico",
        valor.length >= 15 ? "" : "O diagnóstico técnico deve ter no mínimo 15 caracteres."
      );
    }
    default:
      return true;
  }
}

function validarFormularioOs() {
  const campos = ["equipamento", "prioridade", "nome", "email", "telefone", "diagnostico"];
  const resultados = campos.map((campo) => validarCampoOs(campo));
  return resultados.every(Boolean);
}

function salvarRascunhoOs() {
  const rascunho = {
    equipamento: dom.osEquipamento.value,
    prioridade: dom.osPrioridade.value,
    nome: sanitizarTexto(dom.osNome.value),
    email: sanitizarTexto(dom.osEmail.value),
    telefone: sanitizarTexto(dom.osTelefone.value),
    diagnostico: sanitizarTexto(dom.osDiagnostico.value)
  };

  if (salvarStorage(CHAVES_STORAGE.rascunhoOs, rascunho)) {
    dom.avisoRascunho.hidden = false;
    exibirToast("Rascunho da Ordem de Serviço salvo no navegador.");
  } else {
    exibirToast("Não foi possível gravar o rascunho no localStorage.");
  }
}

function restaurarRascunhoOs() {
  const rascunho = lerStorage(CHAVES_STORAGE.rascunhoOs, null);
  if (!rascunho) return;

  dom.osEquipamento.value = rascunho.equipamento || "";
  dom.osPrioridade.value = rascunho.prioridade || "";
  dom.osNome.value = rascunho.nome || "";
  dom.osEmail.value = rascunho.email || "";
  dom.osTelefone.value = rascunho.telefone || "";
  dom.osDiagnostico.value = rascunho.diagnostico || "";
  atualizarContadorDiagnostico();
  dom.avisoRascunho.hidden = false;
}

function limparFormularioOs(removerRascunho = false) {
  dom.formOs.reset();
  ["erro-os-equipamento", "erro-os-prioridade", "erro-os-nome", "erro-os-email", "erro-os-telefone", "erro-os-diagnostico"]
    .forEach((id) => {
      document.querySelector(`#${id}`).textContent = "";
    });
  [dom.osEquipamento, dom.osPrioridade, dom.osNome, dom.osEmail, dom.osTelefone, dom.osDiagnostico]
    .forEach((el) => el.setAttribute("aria-invalid", "false"));
  atualizarContadorDiagnostico();

  if (removerRascunho) {
    removerStorage(CHAVES_STORAGE.rascunhoOs);
    dom.avisoRascunho.hidden = true;
  }
}

function renderizarListaOs() {
  dom.navOs.textContent = String(estadoApp.ordensServico.length);
  dom.resumoQtdOs.textContent = `${estadoApp.ordensServico.length} registro(s)`;
  dom.listaOs.replaceChildren();

  if (estadoApp.ordensServico.length === 0) {
    dom.listaOs.append(criarNo("p", "subtitulo-tela", "Nenhuma Ordem de Serviço emitida até o momento."));
    return;
  }

  estadoApp.ordensServico.forEach((os) => {
    const classePrioridade = os.prioridade === "Crítica"
      ? "falha"
      : os.prioridade === "Alta" || os.prioridade === "Média"
        ? "atencao"
        : "ok";

    const card = criarNo("article", "cartao-os");
    const topo = criarNo("div", "cartao-os__topo");
    topo.append(
      criarNo("span", "codigo-ativo", `${os.protocolo} • ${os.equipamentoId}`),
      criarNo("span", `pilula pilula--${classePrioridade}`, `Prioridade: ${os.prioridade}`)
    );

    const titulo = criarNo("h3", "", os.equipamentoNome);
    const texto = criarNo("p", "", os.diagnostico);

    const meta = criarNo("div", "cartao-os__meta");
    meta.append(
      criarNo("span", "", `Solicitante: ${os.nome}`),
      criarNo("span", "", `Contato: ${os.telefone}`),
      criarNo("span", "", `E-mail: ${os.email}`),
      criarNo("span", "", `Emitida em: ${os.criadaEm}`)
    );

    card.append(topo, titulo, texto, meta);
    dom.listaOs.append(card);
  });
}

function tratarEnvioOs(evento) {
  evento.preventDefault();

  if (!validarFormularioOs()) {
    const primeiroInvalido = dom.formOs.querySelector('[aria-invalid="true"]');
    if (primeiroInvalido) primeiroInvalido.focus();
    exibirToast("Corrija os campos destacados antes de emitir a OS.");
    return;
  }

  const ativo = ATIVOS_PLANTA.find((a) => a.id === dom.osEquipamento.value);
  const numero = String(estadoApp.ordensServico.length + 14).padStart(3, "0");

  const novaOs = {
    protocolo: `OS-2026-${numero}`,
    equipamentoId: ativo ? ativo.id : sanitizarTexto(dom.osEquipamento.value),
    equipamentoNome: ativo ? ativo.nome : "Equipamento Industrial",
    prioridade: sanitizarTexto(dom.osPrioridade.value),
    nome: sanitizarTexto(dom.osNome.value),
    email: sanitizarTexto(dom.osEmail.value),
    telefone: sanitizarTexto(dom.osTelefone.value),
    diagnostico: sanitizarTexto(dom.osDiagnostico.value),
    criadaEm: formatarDataHoraAtual()
  };

  estadoApp.ordensServico.unshift(novaOs);
  salvarStorage(CHAVES_STORAGE.listaOs, estadoApp.ordensServico);
  limparFormularioOs(true);
  renderizarListaOs();
  exibirToast(`Ordem de Serviço ${novaOs.protocolo} emitida com sucesso.`);
}

/* ==========================================================================
   8. Tela 4 — Comunicados & Decisões Operacionais
   ========================================================================== */
function validarFormularioComunicado() {
  const tituloOk = definirErroCampo(
    dom.comTitulo,
    "erro-com-titulo",
    sanitizarTexto(dom.comTitulo.value).length >= 5 ? "" : "Informe um título com pelo menos 5 caracteres."
  );
  const categoriaOk = definirErroCampo(
    dom.comCategoria,
    "erro-com-categoria",
    dom.comCategoria.value ? "" : "Selecione a categoria do comunicado."
  );
  const autorOk = definirErroCampo(
    dom.comAutor,
    "erro-com-autor",
    sanitizarTexto(dom.comAutor.value).length >= 3 ? "" : "Informe o responsável pela publicação."
  );
  const mensagemOk = definirErroCampo(
    dom.comMensagem,
    "erro-com-mensagem",
    sanitizarTexto(dom.comMensagem.value).length >= 10 ? "" : "Escreva uma diretriz com pelo menos 10 caracteres."
  );

  return tituloOk && categoriaOk && autorOk && mensagemOk;
}

function renderizarComunicados() {
  dom.navComunicados.textContent = String(estadoApp.comunicados.length);
  dom.muralComunicados.replaceChildren();

  const filtrados = estadoApp.comunicados.filter((item) =>
    estadoApp.filtroCategoria === "todas" || item.categoria === estadoApp.filtroCategoria
  );

  if (filtrados.length === 0) {
    dom.muralComunicados.append(criarNo("p", "subtitulo-tela", "Nenhum comunicado publicado nesta categoria."));
    return;
  }

  filtrados.forEach((com) => {
    const classeCategoria = com.categoria === "Segurança NR-12"
      ? "falha"
      : com.categoria === "Passagem de Turno"
        ? "atencao"
        : "info";

    const card = criarNo("article", "cartao-comunicado");
    const topo = criarNo("div", "cartao-comunicado__topo");
    topo.append(
      criarNo("span", `pilula pilula--${classeCategoria}`, com.categoria),
      criarNo("span", "codigo-ativo", com.data)
    );

    const titulo = criarNo("h3", "", com.titulo);
    const corpo = criarNo("p", "", com.mensagem);
    const meta = criarNo("div", "cartao-comunicado__meta");
    meta.append(criarNo("span", "", `Responsável: ${com.autor}`));

    card.append(topo, titulo, corpo, meta);
    dom.muralComunicados.append(card);
  });
}

function tratarEnvioComunicado(evento) {
  evento.preventDefault();
  if (!validarFormularioComunicado()) {
    const primeiroInvalido = dom.formComunicado.querySelector('[aria-invalid="true"]');
    if (primeiroInvalido) primeiroInvalido.focus();
    return;
  }

  const novoComunicado = {
    id: `COM-${Date.now()}`,
    titulo: sanitizarTexto(dom.comTitulo.value),
    categoria: sanitizarTexto(dom.comCategoria.value),
    autor: sanitizarTexto(dom.comAutor.value),
    mensagem: sanitizarTexto(dom.comMensagem.value),
    data: formatarDataHoraAtual()
  };

  estadoApp.comunicados.unshift(novoComunicado);
  salvarStorage(CHAVES_STORAGE.comunicados, estadoApp.comunicados);
  dom.formComunicado.reset();
  renderizarComunicados();
  exibirToast("Comunicado publicado no mural operacional.");
}

/* ==========================================================================
   9. Relógio, Eventos e Inicialização
   ========================================================================== */
function atualizarRelogio() {
  dom.relogio.textContent = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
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

  dom.btnTecnico.addEventListener("click", () => aplicarPerfil("tecnico"));
  dom.btnEngenheiro.addEventListener("click", () => aplicarPerfil("engenheiro"));
  dom.btnTema.addEventListener("click", () => {
    const proximo = document.body.dataset.tema === "dark" ? "claro" : "dark";
    aplicarTema(proximo);
  });

  dom.filtroBusca.addEventListener("input", renderizarGradeAtivos);
  dom.filtroSetor.addEventListener("change", renderizarGradeAtivos);
  dom.btnLimparFiltros.addEventListener("click", redefinirFiltros);
  dom.btnRedefinirVazio.addEventListener("click", redefinirFiltros);

  dom.chipsEstado.forEach((chip) => {
    chip.addEventListener("click", () => {
      estadoApp.filtroEstado = chip.dataset.estado;
      dom.chipsEstado.forEach((btn) => {
        const ativo = btn === chip;
        btn.classList.toggle("esta-ativo", ativo);
        btn.setAttribute("aria-pressed", String(ativo));
      });
      renderizarGradeAtivos();
    });
  });

  dom.btnInspecionarCritico.addEventListener("click", () => {
    const falha = ATIVOS_PLANTA.find((a) => a.estado === "Falha");
    if (!falha) return;
    navegarPara("detalhe", { ativoId: falha.id });
  });

  dom.btnOsCritico.addEventListener("click", () => {
    const falha = ATIVOS_PLANTA.find((a) => a.estado === "Falha");
    if (!falha) return;
    navegarPara("ordem-servico", { ativoId: falha.id, prioridade: "Crítica" });
  });

  dom.gradeAtivos.addEventListener("click", (evento) => {
    const btn = evento.target.closest("button[data-acao-ativo]");
    if (!btn) return;
    const ativo = ATIVOS_PLANTA.find((a) => a.id === btn.dataset.ativoId);
    if (!ativo) return;

    if (btn.dataset.acaoAtivo === "detalhe") {
      navegarPara("detalhe", { ativoId: ativo.id });
    } else if (btn.dataset.acaoAtivo === "os") {
      const prioridade = ativo.estado === "Falha" ? "Crítica" : ativo.estado === "Atenção" ? "Alta" : "Baixa";
      navegarPara("ordem-servico", { ativoId: ativo.id, prioridade });
    }
  });

  dom.seletorAtivoDetalhe.addEventListener("change", () => {
    renderizarDetalheAtivo(dom.seletorAtivoDetalhe.value);
  });

  dom.btnDetalheAbrirOs.addEventListener("click", () => {
    const ativo = ATIVOS_PLANTA.find((a) => a.id === estadoApp.ativoSelecionadoId);
    const prioridade = ativo && ativo.estado === "Falha" ? "Crítica" : "Alta";
    navegarPara("ordem-servico", { ativoId: estadoApp.ativoSelecionadoId, prioridade });
  });

  dom.osEquipamento.addEventListener("change", () => validarCampoOs("equipamento"));
  dom.osPrioridade.addEventListener("change", () => validarCampoOs("prioridade"));
  dom.osNome.addEventListener("input", () => validarCampoOs("nome"));
  dom.osEmail.addEventListener("input", () => validarCampoOs("email"));
  dom.osTelefone.addEventListener("input", () => validarCampoOs("telefone"));
  dom.osDiagnostico.addEventListener("input", () => {
    atualizarContadorDiagnostico();
    validarCampoOs("diagnostico");
  });

  dom.formOs.addEventListener("submit", tratarEnvioOs);
  dom.btnSalvarRascunho.addEventListener("click", salvarRascunhoOs);
  dom.btnLimparOs.addEventListener("click", () => limparFormularioOs(false));
  dom.btnDescartarRascunho.addEventListener("click", () => {
    limparFormularioOs(true);
    exibirToast("Rascunho removido.");
  });

  dom.formComunicado.addEventListener("submit", tratarEnvioComunicado);
  dom.chipsCategoria.forEach((chip) => {
    chip.addEventListener("click", () => {
      estadoApp.filtroCategoria = chip.dataset.categoria;
      dom.chipsCategoria.forEach((btn) => {
        const ativo = btn === chip;
        btn.classList.toggle("esta-ativo", ativo);
        btn.setAttribute("aria-pressed", String(ativo));
      });
      renderizarComunicados();
    });
  });
}

function inicializar() {
  estadoApp.ordensServico = lerStorage(CHAVES_STORAGE.listaOs, OS_INICIAIS);
  estadoApp.comunicados = lerStorage(CHAVES_STORAGE.comunicados, COMUNICADOS_INICIAIS);

  popularSeletoresEquipamentos();
  atualizarIndicadoresMonitoramento();
  renderizarGradeAtivos();
  renderizarDetalheAtivo(ATIVOS_PLANTA[0].id);
  renderizarListaOs();
  renderizarComunicados();
  restaurarRascunhoOs();

  aplicarTema(lerStorage(CHAVES_STORAGE.tema, "claro"));
  aplicarPerfil(lerStorage(CHAVES_STORAGE.perfil, "tecnico"));
  atualizarRelogio();
  window.setInterval(atualizarRelogio, 30000);

  registrarEventos();
}

inicializar();
