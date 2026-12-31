(function () {
  const banco =
    (typeof window !== 'undefined' && Array.isArray(window.BANCO_DESENHOS) && window.BANCO_DESENHOS) ||
    (typeof BANCO_DESENHOS !== 'undefined' && Array.isArray(BANCO_DESENHOS) && BANCO_DESENHOS) ||
    [];
  if (!banco.length) return;

  const temaEl = document.getElementById('tema-texto');
  const chatEl = document.getElementById('chat-lista');
  const quadro = document.getElementById('quadro');
  const ctx = quadro ? quadro.getContext('2d') : null;

  let indiceAtual = 0;
  let rodadaResolvida = false;
  let desenhandoMao = false;

  function normalizar(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function atualizarTema() {
    const item = banco[indiceAtual];
    if (!item || !temaEl) return;
    temaEl.textContent = item.dica
      ? `TEMA: ${item.dica.split('•')[0].trim().toUpperCase()}`
      : 'TEMA: DESENHO';
  }

  function limparQuadro() {
    if (!ctx || !quadro) return;
    ctx.clearRect(0, 0, quadro.width, quadro.height);
  }

  function proximaRodada(sortear = false) {
    rodadaResolvida = false;
    if (sortear && banco.length > 1) {
      let prox = Math.floor(Math.random() * banco.length);
      if (prox === indiceAtual) prox = (indiceAtual + 1) % banco.length;
      indiceAtual = prox;
    } else {
      indiceAtual = (indiceAtual + 1) % banco.length;
    }
    atualizarTema();
  }

  function anunciarAcerto(usuario, palavra) {
    if (!chatEl) return;
    const row = document.createElement('div');
    row.className = 'v2-msg';
    row.innerHTML = `<b style="color:#4ade80;">ACERTOU!</b> ${usuario} mandou "${palavra}"`;
    chatEl.appendChild(row);
    while (chatEl.children.length > 5) chatEl.removeChild(chatEl.firstChild);
  }

  function conferirPalpite(usuario, texto) {
    if (rodadaResolvida) return false;
    const item = banco[indiceAtual];
    if (!item || !item.nome) return false;

    const alvo = normalizar(item.nome);
    const palpite = normalizar(texto);
    if (!alvo || !palpite) return false;

    const acertou = palpite === alvo || new RegExp(`(^|\\s)${alvo}(\\s|$)`).test(palpite);
    if (!acertou) return false;

    rodadaResolvida = true;
    if (window.JogoV2 && typeof window.JogoV2.registrarVitoria === 'function') {
      window.JogoV2.registrarVitoria(usuario);
    }
    anunciarAcerto(usuario, item.nome);
    setTimeout(() => proximaRodada(true), 2500);
    return true;
  }

  if (quadro && ctx) {
    quadro.style.pointerEvents = 'auto';
    quadro.style.touchAction = 'none';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;

    function pos(e) {
      const r = quadro.getBoundingClientRect();
      const t = e.touches && e.touches[0];
      const clientX = t ? t.clientX : e.clientX;
      const clientY = t ? t.clientY : e.clientY;
      return {
        x: ((clientX - r.left) / r.width) * quadro.width,
        y: ((clientY - r.top) / r.height) * quadro.height
      };
    }

    quadro.addEventListener('pointerdown', (e) => {
      desenhandoMao = true;
      const p = pos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });
    quadro.addEventListener('pointermove', (e) => {
      if (!desenhandoMao) return;
      const p = pos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => {
      quadro.addEventListener(ev, () => { desenhandoMao = false; });
    });
  }

  window.JogoV2 = window.JogoV2 || { onEvent: function () {}, registrarVitoria: function () {} };
  window.JogoV2OnEvent = function (ev) {
    if (ev && ev.type === 'chat') {
      const rawUser = ev.uniqueId || ev.usuario || ev.user || 'espectador';
      const u = String(rawUser).startsWith('@') ? String(rawUser) : '@' + rawUser;
      const msg = ev.comment || ev.message || ev.text || '';
      conferirPalpite(u, msg);
    }
  };

  const footer = document.querySelector('.v2-footer > div:last-child');
  if (footer && !document.getElementById('btn-limpar-v2')) {
    const btnLimpar = document.createElement('button');
    btnLimpar.type = 'button';
    btnLimpar.className = 'v2-btn';
    btnLimpar.id = 'btn-limpar-v2';
    btnLimpar.textContent = '🧹 Limpar';
    btnLimpar.addEventListener('click', limparQuadro);

    const btnProx = document.createElement('button');
    btnProx.type = 'button';
    btnProx.className = 'v2-btn';
    btnProx.id = 'btn-prox-v2';
    btnProx.textContent = '🎲 Palavra';
    btnProx.addEventListener('click', () => proximaRodada(true));

    footer.prepend(btnProx);
    footer.prepend(btnLimpar);
  }

  atualizarTema();
  window.JogoV2Engine = {
    palavraAtual: () => (banco[indiceAtual] ? banco[indiceAtual].nome : ''),
    proximaRodada,
    limparQuadro,
    conferirPalpite
  };
})();
