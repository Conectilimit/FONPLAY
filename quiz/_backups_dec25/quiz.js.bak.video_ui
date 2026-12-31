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
  votantes: new Set(),
  eliminadas: [],
  usou5050: false,
  usouPular: false,
  ultimoComandoMs: 0,
  encerrado: false,
  somAtivo: true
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

function desligarMidiaLocal() {
  const video = document.getElementById('cam-video');
  const box = document.getElementById('cam-box');
  const btnCam = document.getElementById('btn-cam');
  if (video) {
    try { video.pause(); } catch (_) {}
    if (video.srcObject) {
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
  el.escada.innerHTML = '';
  PREMIOS.forEach((valor, i) => {
    const div = document.createElement('div');
    div.className = 'degrau' + (i === state.degrauAtual ? ' atual' : '');
    div.textContent = valor;
    el.escada.appendChild(div);
  });
}

function perguntaAtual() {
  if (!state.perguntas.length) return null;
  return state.perguntas[state.idxPergunta % state.perguntas.length];
}

function totalVotos() {
  return Object.values(state.votos).reduce((acc, n) => acc + n, 0);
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

    let extraStyle = '';
    if (oculta) extraStyle = 'opacity:0.28;text-decoration:line-through;';
    if (state.estado === 'resultado' && letra === p.correta) {
      extraStyle = 'border-color:#22c55e;background:rgba(34,197,94,0.18);';
    }

    const dirInfo = (state.estado === 'bloqueado' || state.estado === 'resultado')
      ? `${pct}% (${qtd})`
      : (state.estado === 'votacao' ? `${qtd}v` : '');

    return `<div class="opcao" style="${extraStyle}"><span><b>${letra}</b> • ${texto}</span><span>${dirInfo}</span></div>`;
  }).join('');
}

function render() {
  const p = perguntaAtual();
  renderEscada();
  atualizarTimerUI();

  if (!p) {
    if (el.statusTopo) el.statusTopo.textContent = 'Sem perguntas';
    return;
  }

  if (el.catTxt) el.catTxt.textContent = `${p.categoria.toUpperCase()} • ${state.estado.toUpperCase()}`;

  if (state.estado === 'categoria') {
    if (el.statusTopo) el.statusTopo.textContent = 'Categoria';
    if (el.pergTxt) el.pergTxt.textContent = `Próxima categoria: ${p.categoria}`;
  } else if (state.estado === 'escada') {
    if (el.statusTopo) el.statusTopo.textContent = 'Escada';
    if (el.pergTxt) el.pergTxt.textContent = `Degrau atual: ${PREMIOS[state.degrauAtual] || '100'}`;
  } else {
    if (el.statusTopo) el.statusTopo.textContent = state.estado === 'votacao' ? 'Votação aberta' : 'Rodada';
    if (el.pergTxt) el.pergTxt.textContent = p.pergunta;
  }

  renderOpcoes(p);
}

function irParaEstado(novoEstado) {
  if (!ESTADOS.includes(novoEstado)) return;
  state.estado = novoEstado;

  if (novoEstado === 'votacao') {
    tocarSfx(620, 0.12, 'sine');
    iniciarTimer(30);
  } else if (novoEstado === 'bloqueado') {
    pararTimer();
    tocarSfx(320, 0.12, 'triangle');
  } else if (novoEstado === 'resultado') {
    pararTimer();
    tocarSfx(880, 0.16, 'sine');
    const p = perguntaAtual();
    if (p && state.degrauAtual < PREMIOS.length - 1) {
      state.degrauAtual += 1;
    }
  }

  render();
}

function dentroDoCooldown() {
  const agora = Date.now();
  if (agora - state.ultimoComandoMs < COOLDOWN_MS) return true;
  state.ultimoComandoMs = agora;
  return false;
}

function aplicar5050() {
  const p = perguntaAtual();
  if (!p || state.usou5050 || dentroDoCooldown()) return;
  const erradas = ['A', 'B', 'C', 'D'].filter((l) => l !== p.correta);
  state.eliminadas = erradas.slice(0, 2);
  state.usou5050 = true;
  tocarSfx(460, 0.1, 'triangle');
  render();
}

function pularPergunta() {
  if (state.usouPular || !state.perguntas.length || dentroDoCooldown()) return;
  state.usouPular = true;
  tocarSfx(540, 0.1, 'sine');
  proximaPergunta(false);
}

function proximaPergunta(avancarIndice = true) {
  pararTimer();
  state.votos = { A: 0, B: 0, C: 0, D: 0 };
  state.votantes.clear();
  state.eliminadas = [];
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
  if (uid) state.votantes.add(uid);
  state.votos[k] += 1;
  render();
  return true;
}

function simularVoto(letra) {
  const fakeUser = `teste_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  registrarVoto(fakeUser, letra);
}

function montarControlesTeste() {
  const palco = document.querySelector('.palco');
  if (!palco || document.getElementById('quiz-controles-passo4')) return;

  const box = document.createElement('div');
  box.id = 'quiz-controles-passo4';
  box.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;';
  box.innerHTML = `
    <button class="btn" type="button" data-acao="votacao">Abrir Voto</button>
    <button class="btn" type="button" data-acao="bloqueado">Travar</button>
    <button class="btn" type="button" data-acao="resultado">Revelar</button>
    <button class="btn" type="button" data-acao="escada">Escada</button>
    <button class="btn" type="button" data-acao="proxima">Próxima</button>
    <button class="btn" type="button" data-acao="5050">50/50</button>
    <button class="btn" type="button" data-acao="pular">Pular</button>
    <button class="btn" type="button" data-acao="votoA">+Voto A</button>
    <button class="btn" type="button" data-acao="som">SFX: ON</button>
  `;

  box.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-acao]');
    if (!btn) return;
    const acao = btn.dataset.acao;
    if (acao === 'votacao') irParaEstado('votacao');
    if (acao === 'bloqueado') irParaEstado('bloqueado');
    if (acao === 'resultado') irParaEstado('resultado');
    if (acao === 'escada') irParaEstado('escada');
    if (acao === 'proxima') proximaPergunta(true);
    if (acao === '5050') aplicar5050();
    if (acao === 'pular') pularPergunta();
    if (acao === 'votoA') simularVoto('A');
    if (acao === 'som') {
      state.somAtivo = !state.somAtivo;
      btn.textContent = state.somAtivo ? 'SFX: ON' : 'SFX: OFF';
    }
  });

  palco.appendChild(box);
}

window.addEventListener('pagehide', desligarModoQuizTotal);
window.addEventListener('beforeunload', desligarModoQuizTotal);

async function iniciarQuiz() {
  state.encerrado = false;
  montarControlesTeste();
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
  desligarModoQuizTotal
};
iniciarQuiz();
