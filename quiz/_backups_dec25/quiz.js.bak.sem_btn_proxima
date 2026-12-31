const ESTADOS = ['categoria', 'pergunta', 'votacao', 'bloqueado', 'resultado', 'escada'];
const PREMIOS = ['100', '200', '300', '500', '1K', '2K', '5K', '10K', '50K', '1M'];
const COOLDOWN_MS = 10000;

const state = {
  perguntas: [],
  idxPergunta: 0,
  degrauAtual: 0,
  estado: 'categoria',
  tempoRestante: 30,
  timerId: null,
  votos: { A: 0, B: 0, C: 0, D: 0 },
  votantes: new Map(),
  eliminadas: [],
  usou5050: false,
  usouPular: false,
  ultimoComandoMs: 0,
  encerrado: false,
  somAtivo: true,
  overlayTimer: null,
  eventoOverlay: null,
  ultimoResultadoMsg: ''
};

const el = {
  statusTopo: document.getElementById('status-topo'),
  catTxt: document.getElementById('cat-txt'),
  pergTxt: document.getElementById('perg-txt'),
  timerTxt: document.getElementById('timer-txt'),
  opcoesWrap: document.querySelector('.opcoes'),
  escada: document.getElementById('escada')
};

let audioCtx = null;
function tocarSfx(freq = 520, duracao = 0.09, tipo = 'sine') {
  if (!state.somAtivo || state.encerrado) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = tipo;
    osc.frequency.value = freq;
    gain.gain.value = 0.05;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duracao);
  } catch (_) {}
}

function pararTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function limparOverlayTimer() {
  if (state.overlayTimer) {
    clearTimeout(state.overlayTimer);
    state.overlayTimer = null;
  }
}

function garantirCamadasExtras() {
  const palco = document.querySelector('.palco');
  if (palco && !document.getElementById('premio-pill')) {
    const pill = document.createElement('div');
    pill.id = 'premio-pill';
    pill.className = 'premio-pill';
    palco.prepend(pill);
  }
  if (palco && !document.getElementById('categoria-tela')) {
    const catTela = document.createElement('div');
    catTela.id = 'categoria-tela';
    catTela.className = 'categoria-tela';
    catTela.innerHTML = `
      <div class="cat-icone">🧠</div>
      <div class="cat-label">PRÓXIMA CATEGORIA</div>
      <div class="cat-nome" id="cat-nome-overlay">Geral</div>
      <div class="cat-nivel">VEXA • AO VIVO</div>
    `;
    palco.appendChild(catTela);
  }
  if (palco && !document.getElementById('votantes-grid')) {
    const grid = document.createElement('div');
    grid.id = 'votantes-grid';
    grid.className = 'votantes-grid';
    palco.appendChild(grid);
  }
  if (!document.getElementById('evento-overlay')) {
    const ev = document.createElement('div');
    ev.id = 'evento-overlay';
    ev.className = 'evento-overlay';
    ev.innerHTML = `<div class="evento-card"><div class="evento-badge" id="evento-badge"></div><div class="evento-user" id="evento-user"></div><div class="evento-sub" id="evento-sub"></div></div>`;
    document.body.appendChild(ev);
  }
}

function mostrarEventoOverlay(badge, usuario, sub, duracao = 2200) {
  garantirCamadasExtras();
  montarMenuHamburguer();
  const box = document.getElementById('evento-overlay');
  if (!box) return;
  document.getElementById('evento-badge').textContent = badge;
  document.getElementById('evento-user').textContent = usuario;
  document.getElementById('evento-sub').textContent = sub;
  box.classList.add('visivel');
  clearTimeout(state.eventoOverlay);
  state.eventoOverlay = setTimeout(() => box.classList.remove('visivel'), duracao);
}

function esconderOverlayEscada() {
  limparOverlayTimer();
  if (el.escada) el.escada.classList.remove('overlay-visivel');
}

function mostrarOverlayEscada(subiu, motivo) {
  if (!el.escada) return;
  limparOverlayTimer();
  renderEscada();
  el.escada.dataset.statusEscada = motivo;
  el.escada.classList.add('overlay-visivel');
  if (subiu) tocarSfx(1040, 0.22, 'triangle');
  state.overlayTimer = setTimeout(() => {
    el.escada.classList.remove('overlay-visivel');
  }, 3400);
}

function desligarMidiaLocal() {
  const video = document.getElementById('cam-video');
  const box = document.getElementById('cam-box');
  
      const tracks = video.srcObject.getTracks ? video.srcObject.getTracks() : [];
      tracks.forEach((t) => {
        try { t.stop(); } catch (_) {}
      });
      video.srcObject = null;
    }
    try { video.load(); } catch (_) {}
  }
  if (box) box.classList.remove('ativa');
  if (btnCam) btnCam.textContent = 'Câmera';
}

function desligarModoQuizTotal() {
  if (state.encerrado) return;
  state.encerrado = true;
  pararTimer();
  esconderOverlayEscada();
  desligarMidiaLocal();
  state.votantes.clear();
  if (audioCtx && typeof audioCtx.close === 'function') {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
  if (navigator.sendBeacon) {
    try {
      navigator.sendBeacon('/api/modo', new Blob([JSON.stringify({ modo: 'nenhum' })], { type: 'application/json' }));
    } catch (_) {}
  }
}

async function registrarModoNoServidor(modo) {
  try {
    await fetch('/api/modo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modo })
    });
  } catch (_) {}
}

function iniciarTimer(segundos = 30) {
  pararTimer();
  state.tempoRestante = segundos;
  atualizarTimerUI();
  state.timerId = setInterval(() => {
    state.tempoRestante -= 1;
    if (state.tempoRestante <= 5 && state.tempoRestante > 0) {
      tocarSfx(740, 0.05, 'triangle');
    }
    if (state.tempoRestante <= 0) {
      state.tempoRestante = 0;
      pararTimer();
      tocarSfx(240, 0.18, 'sawtooth');
      irParaEstado('bloqueado');
      return;
    }
    atualizarTimerUI();
  }, 1000);
}

function atualizarTimerUI() {
  if (!el.timerTxt) return;
  const s = String(state.tempoRestante).padStart(2, '0');
  el.timerTxt.textContent = `00:${s}`;
}

function renderEscada() {
  if (!el.escada) return;
  const titulo = state.ultimoResultadoMsg || `ESCALA DE PRÊMIOS • ${PREMIOS[state.degrauAtual] || '100'}`;
  const degrausHtml = PREMIOS.map((valor, i) => {
    const cls = ['degrau'];
    if (i === state.degrauAtual) cls.push('atual');
    else if (i < state.degrauAtual) cls.push('conquistado');
    if (i === PREMIOS.length - 1) cls.push('topo');
    return `<div class="${cls.join(' ')}"><span>${valor}</span></div>`;
  }).reverse().join('');

  el.escada.innerHTML = `<div class="escada-header">${titulo}</div><div class="escada-lista">${degrausHtml}</div><div class="escada-rodape">VEXA • Maioria do chat define a subida</div>`;
}

function perguntaAtual() {
  if (!state.perguntas.length) return null;
  return state.perguntas[state.idxPergunta % state.perguntas.length];
}

function totalVotos() {
  return Object.values(state.votos).reduce((acc, n) => acc + n, 0);
}

function maioriaAcertou(p) {
  if (!p) return { venceu: false, motivo: 'Sem pergunta' };
  const total = totalVotos();
  if (total === 0) return { venceu: false, motivo: 'Sem votos — não subiu' };
  const correta = p.correta;
  const votosCorreta = state.votos[correta] || 0;
  const maiorVoto = Math.max(...Object.values(state.votos));
  const empatouNoTopo = Object.entries(state.votos).filter(([, v]) => v === maiorVoto).length > 1;
  if (votosCorreta === maiorVoto && !empatouNoTopo) {
    return { venceu: true, motivo: `MAIORIA ACERTOU (${correta}) • SUBIU!` };
  }
  return { venceu: false, motivo: `MAIORIA NÃO ACERTOU ${correta} • MANTEVE` };
}

function renderVotantes() {
  const grid = document.getElementById('votantes-grid');
  if (!grid) return;
  const entradas = Array.from(state.votantes.entries()).slice(-12);
  grid.innerHTML = entradas.map(([user, letra]) => {
    const inicial = String(user).replace(/^@/, '').slice(0, 1).toUpperCase() || 'V';
    return `<div class="votante-chip"><span class="avatar-mini">${inicial}</span><span>@${user}</span><b>${letra}</b></div>`;
  }).join('');
}

function renderOpcoes(p) {
  if (!el.opcoesWrap || !p) return;
  const total = totalVotos();
  const letras = ['A', 'B', 'C', 'D'];

  el.opcoesWrap.innerHTML = letras.map((letra) => {
    const texto = p.opcoes[letra] || '';
    const oculta = state.eliminadas.includes(letra);
    const qtd = state.votos[letra] || 0;
    const pct = total > 0 ? Math.round((qtd / total) * 100) : 0;

    const classes = ['opcao'];
    if (oculta) classes.push('eliminada');
    if (state.estado === 'resultado' && letra === p.correta) classes.push('correta');

    const dirInfo = (state.estado === 'bloqueado' || state.estado === 'resultado')
      ? `${pct}%`
      : (state.estado === 'votacao' ? `${qtd}` : '');

    return `<div class="${classes.join(' ')}" style="--pct:${pct}%"><span class="letra-badge">${letra}</span><span class="texto-op">${texto}</span><span class="pct-op">${dirInfo}</span></div>`;
  }).join('');
}

function render() {
if (!document.getElementById("vexa-hide-top-chips")) {
  const s = document.createElement("style");
  s.id = "vexa-hide-top-chips";
  s.textContent = ".palco > div:first-child button, .palco > div:first-child .chip, .palco > div:first-child .badge-ajuda { display: none !important; } .palco > div:first-child #timer-txt { display: inline-flex !important; }";
  document.head.appendChild(s);
}

  garantirCamadasExtras();
  const p = perguntaAtual();
  renderEscada();
  atualizarTimerUI();
  renderVotantes();

  const pill = document.getElementById('premio-pill');
  if (pill) pill.textContent = `🏅 ${PREMIOS[state.degrauAtual] || '100'}`;

  const catTela = document.getElementById('categoria-tela');
  if (!p) {
    if (el.statusTopo) el.statusTopo.textContent = 'Sem perguntas';
    return;
  }

  if (catTela) {
    const nomeEl = document.getElementById('cat-nome-overlay');
    if (nomeEl) nomeEl.textContent = p.categoria;
    if (!document.getElementById('btn-iniciar-rodada')) {
      const btn = document.createElement('button');
      btn.id = 'btn-iniciar-rodada';
      btn.type = 'button';
      btn.className = 'btn btn-iniciar-rodada';
      btn.textContent = 'Iniciar Rodada';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        irParaEstado('votacao');
      });
      catTela.appendChild(btn);
    }
    catTela.classList.toggle('ativa', state.estado === 'categoria');
  }

  if (el.catTxt) el.catTxt.textContent = `${p.categoria.toUpperCase()} • ${state.estado.toUpperCase()}`;
  if (el.statusTopo) el.statusTopo.textContent = state.estado === 'votacao' ? 'Votação' : 'Rodada';
  if (el.pergTxt) el.pergTxt.textContent = p.pergunta;

  renderOpcoes(p);
}

function irParaEstado(novoEstado) {
  if (!ESTADOS.includes(novoEstado)) return;
  state.estado = novoEstado;

  if (novoEstado === 'votacao') {
    esconderOverlayEscada();
    tocarSfx(620, 0.12, 'sine');
    iniciarTimer(30);
  } else if (novoEstado === 'bloqueado') {
    pararTimer();
    tocarSfx(320, 0.12, 'triangle');
  } else if (novoEstado === 'resultado') {
    pararTimer();
    const p = perguntaAtual();
    const avaliacao = maioriaAcertou(p);
    if (avaliacao.venceu && state.degrauAtual < PREMIOS.length - 1) {
      state.degrauAtual += 1;
    }
    state.ultimoResultadoMsg = avaliacao.motivo;
    tocarSfx(avaliacao.venceu ? 880 : 280, 0.16, 'sine');
    render();
    setTimeout(() => mostrarOverlayEscada(avaliacao.venceu, avaliacao.motivo), 950);
    return;
  } else if (novoEstado === 'escada') {
    state.ultimoResultadoMsg = `DEGRAU ATUAL • ${PREMIOS[state.degrauAtual] || '100'}`;
    mostrarOverlayEscada(false, state.ultimoResultadoMsg);
  } else {
    esconderOverlayEscada();
  }

  render();
}

function dentroDoCooldown() {
  const agora = Date.now();
  if (agora - state.ultimoComandoMs < COOLDOWN_MS) return true;
  state.ultimoComandoMs = agora;
  return false;
}

function aplicar5050(usuario = '@VEXA') {
  const p = perguntaAtual();
  if (!p || state.usou5050 || dentroDoCooldown()) return;
  const erradas = ['A', 'B', 'C', 'D'].filter((l) => l !== p.correta);
  state.eliminadas = erradas.slice(0, 2);
  state.usou5050 = true;
  tocarSfx(460, 0.1, 'triangle');
  mostrarEventoOverlay('50 / 50', usuario, 'Duas respostas erradas eliminadas!');
  render();
}

function pularPergunta(usuario = '@VEXA') {
  if (state.usouPular || !state.perguntas.length || dentroDoCooldown()) return;
  state.usouPular = true;
  tocarSfx(540, 0.1, 'sine');
  mostrarEventoOverlay('AJUDA • PULAR', usuario, 'Pergunta pulada!');
  proximaPergunta(false);
}

function proximaPergunta(avancarIndice = true) {
  pararTimer();
  esconderOverlayEscada();
  state.votos = { A: 0, B: 0, C: 0, D: 0 };
  state.votantes.clear();
  state.eliminadas = [];
  state.ultimoResultadoMsg = '';
  if (avancarIndice && state.perguntas.length) {
    state.idxPergunta = (state.idxPergunta + 1) % state.perguntas.length;
  }
  state.estado = 'categoria';
  render();
}

function registrarVoto(usuarioId, letra) {
  if (state.encerrado || state.estado !== 'votacao') return false;
  const k = String(letra || '').toUpperCase();
  const uid = String(usuarioId || '').trim();
  if (!['A', 'B', 'C', 'D'].includes(k)) return false;
  if (state.eliminadas.includes(k)) return false;
  if (uid && state.votantes.has(uid)) return false;
  if (uid) state.votantes.set(uid, k);
  state.votos[k] += 1;
  render();
  return true;
}

function simularVoto(letra) {
  const fakeUser = `viewer_${Math.floor(10 + Math.random() * 89)}`;
  registrarVoto(fakeUser, letra);
}

function montarControlesTeste() {
  const antigo = document.getElementById("quiz-controles-passo4");
  if (antigo && antigo.parentElement && antigo.parentElement.classList.contains("palco")) {
    antigo.remove();
  }
}

function mostrarChipDebug() {
  if (document.getElementById('quiz-chip-debug')) return;
  const chip = document.createElement('button');
  chip.id = 'quiz-chip-debug';
  chip.className = 'btn chip-debug';
  chip.type = 'button';
  chip.textContent = 'Debug';
  chip.addEventListener('click', () => {
    const box = document.getElementById('quiz-controles-passo4');
    if (box) box.classList.remove('escondido');
    chip.remove();
  });
  document.body.appendChild(chip);
}

window.addEventListener('pagehide', desligarModoQuizTotal);
window.addEventListener('beforeunload', desligarModoQuizTotal);


function montarMenuHamburguer() {
  if (document.getElementById("vexa-menu-wrap")) return;
  const wrap = document.createElement("div");
  wrap.id = "vexa-menu-wrap";
  wrap.className = "vexa-menu-wrap";
  wrap.innerHTML = `
    <button id="vexa-menu-btn" class="vexa-menu-btn" type="button" aria-label="Menu">☰</button>
    <div id="vexa-menu-drawer" class="vexa-menu-drawer">
      
      <a class="vexa-menu-item" href="/jogo" data-sair-modo="desenho">Desenho ↗</a>
      <a class="vexa-menu-item" href="/" data-sair-modo="nenhum">Painel ↗</a>
    </div>
  `;
  document.body.appendChild(wrap);
  const drawerDebug = document.getElementById("vexa-menu-drawer");
  if (drawerDebug && !document.getElementById("vexa-debug-no-drawer")) {
    const dbg = document.createElement("div");
    dbg.id = "vexa-debug-no-drawer";
    dbg.className = "vexa-menu-debug";
    dbg.innerHTML = `
      <button class="vexa-menu-item" type="button" data-acao="votacao">Abrir Voto</button>
      <button class="vexa-menu-item" type="button" data-acao="bloqueado">Travar</button>
      <button class="vexa-menu-item" type="button" data-acao="resultado">Revelar</button>
      <button class="vexa-menu-item" type="button" data-acao="escada">Escada</button>
      <button class="vexa-menu-item" type="button" data-acao="proxima">Próxima</button>
      <button class="vexa-menu-item" type="button" data-acao="5050">50/50</button>
      <button class="vexa-menu-item" type="button" data-acao="pular">Pular</button>
      <button class="vexa-menu-item" type="button" data-acao="votoA">+Voto A</button>
      <button class="vexa-menu-item" type="button" data-acao="votoB">+Voto B</button>
      <button class="vexa-menu-item" type="button" data-acao="som">SFX: ON</button>
    `;
    dbg.addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-acao]");
      if (!b) return;
      const a = b.dataset.acao;
      if (a === "votacao") irParaEstado("votacao");
      if (a === "bloqueado") irParaEstado("bloqueado");
      if (a === "resultado") irParaEstado("resultado");
      if (a === "escada") irParaEstado("escada");
      if (a === "proxima") proximaPergunta(true);
      if (a === "5050") aplicar5050();
      if (a === "pular") pularPergunta();
      if (a === "votoA") simularVoto("A");
      if (a === "votoB") simularVoto("B");
      if (a === "som") {
        state.somAtivo = !state.somAtivo;
        b.textContent = state.somAtivo ? "SFX: ON" : "SFX: OFF";
      }
    });
    drawerDebug.appendChild(dbg);
  }

  const btn = document.getElementById("vexa-menu-btn");
  const drawer = document.getElementById("vexa-menu-drawer");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    drawer.classList.toggle("aberto");
  });
  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) drawer.classList.remove("aberto");
  });

  
    const video = document.getElementById("cam-video");
    const box = document.getElementById("cam-box");
    if (video && video.srcObject) {
      desligarMidiaLocal();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      if (video) {
        video.srcObject = stream;
        await video.play().catch(() => {});
      }
      if (box) box.classList.add("ativa");
      btnCam.textContent = "Desligar Câmera";
    } catch (_) {}
  });

  wrap.querySelectorAll("a[data-sair-modo]").forEach((a) => {
    a.addEventListener("click", () => {
      desligarModoQuizTotal();
    });
  });
}


function montarCamadaVisualPresentesECam() { return;
  const palco = document.querySelector(".palco");

  if (palco && !document.getElementById("vexa-presentes-barra")) {
    const barra = document.createElement("div");
    barra.id = "vexa-presentes-barra";
    barra.className = "vexa-presentes-barra";
    barra.setAttribute("aria-label", "Presentes visuais");
    barra.innerHTML = `
      <div class="vexa-presente-pill"><span class="vexa-presente-emoji">🌴</span><span class="vexa-presente-acao">50/50</span><span class="vexa-presente-hint">Corta 2</span></div>
      <div class="vexa-presente-pill"><span class="vexa-presente-emoji">❤️</span><span class="vexa-presente-acao">Travar</span><span class="vexa-presente-hint">Timer</span></div>
      <div class="vexa-presente-pill"><span class="vexa-presente-emoji">🏆</span><span class="vexa-presente-acao">Revelar</span><span class="vexa-presente-hint">Escada</span></div>
      <div class="vexa-presente-pill"><span class="vexa-presente-emoji">🧸</span><span class="vexa-presente-acao">Pular</span><span class="vexa-presente-hint">Troca</span></div>
    `;
    const debugBox = document.getElementById("quiz-controles-passo4");
    if (debugBox) palco.insertBefore(barra, debugBox);
    else palco.appendChild(barra);
  }

  if (!document.getElementById("vexa-feedback-canto")) {
    const fb = document.createElement("div");
    fb.id = "vexa-feedback-canto";
    fb.className = "vexa-feedback-canto";
    fb.textContent = "🌴❤️🏆🧸 Em breve";
    document.body.appendChild(fb);
  }
}

async function iniciarQuiz() {
  state.encerrado = false;
  garantirCamadasExtras();
  montarControlesTeste();
  montarCamadaVisualPresentesECam();
  await registrarModoNoServidor('quiz');
  try {
    const resp = await fetch('/quiz/perguntas.json');
    if (resp.ok) {
      state.perguntas = await resp.json();
    }
  } catch (_) {}

  if (!state.perguntas.length) {
    state.perguntas = [{
      categoria: 'Geral',
      pergunta: 'Pergunta de fallback carregada.',
      opcoes: { A: 'Opção A', B: 'Opção B', C: 'Opção C', D: 'Opção D' },
      correta: 'A'
    }];
  }

  render();
}

window.VexaQuiz = {
  state,
  irParaEstado,
  registrarVoto,
  simularVoto,
  aplicar5050,
  pularPergunta,
  proximaPergunta,
  mostrarEventoOverlay,
  desligarModoQuizTotal
};
iniciarQuiz();

if (document.readyState !== "loading") { try { montarMenuHamburguer(); } catch (_) {} } else { document.addEventListener("DOMContentLoaded", () => { try { montarMenuHamburguer(); } catch (_) {} }); }
