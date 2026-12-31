(function () {
  const BASE = window.FONSECA_APP_HTTP_URL || window.location.origin;
  const STREAM_URL = `${BASE.replace(/\/$/, '')}/api/stream`;
  const statusEl = document.getElementById('bridge-status');
  const chatEl = document.getElementById('chat-lista');
  const moedasEl = {
    avatar: document.getElementById('moedas-avatar'),
    arroba: document.getElementById('moedas-arroba'),
    qtd: document.getElementById('moedas-qtd')
  };
  const top1El = document.getElementById('ranking-campeoes');
  const tapEl = document.getElementById('ranking-taps');

  const taps = {};
  const moedas = {};
  const vitorias = {};
  const avatares = {};
  let timerSeg = 45;

  function fmtUser(u) {
    const s = String(u || 'espectador').trim();
    return s.startsWith('@') ? s : '@' + s;
  }

  function addChat(u, msg) {
    if (!chatEl || !msg) return;
    const row = document.createElement('div');
    row.className = 'v2-msg';
    const b = document.createElement('b');
    b.textContent = fmtUser(u) + ': ';
    row.appendChild(b);
    row.appendChild(document.createTextNode(String(msg)));
    chatEl.appendChild(row);
    while (chatEl.children.length > 5) chatEl.removeChild(chatEl.firstChild);
  }

  function renderTop(target, map, suffix) {
    if (!target) return;
    const itens = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 3);
    if (!itens.length) {
      target.innerHTML = '<div class="v2-linha"><span>Aguardando...</span><span>0</span></div>';
      return;
    }
    target.innerHTML = itens.map(([u, n], i) =>
      `<div class="v2-linha"><span>${i + 1}º ${u}</span><span>${n}${suffix}</span></div>`
    ).join('');
  }

  function renderMoedas() {
    const top = Object.entries(moedas).sort((a, b) => b[1] - a[1])[0];
    if (!top) return;
    const [u, q] = top;
    if (moedasEl.arroba) moedasEl.arroba.textContent = u;
    if (moedasEl.qtd) moedasEl.qtd.textContent = String(q);
    if (moedasEl.avatar) {
      const url = avatares[u];
      moedasEl.avatar.innerHTML = url
        ? `<img src="${url}" alt="${u}" referrerpolicy="no-referrer">`
        : (u.replace(/^@/, '')[0] || '?').toUpperCase();
    }
  }

  function onEvent(ev) {
    if (!ev || typeof ev !== 'object') return;
    const u = fmtUser(ev.uniqueId || ev.usuario || ev.user);
    if (ev.avatarUrl) avatares[u] = ev.avatarUrl;

    if (typeof window.JogoV2OnEvent === 'function') { try { window.JogoV2OnEvent(ev); } catch (_) {} }
    if (ev.type === 'bridge') {
      if (statusEl) {
        statusEl.textContent = ev.message || ev.state || 'Bridge';
        statusEl.style.color = ev.state === 'connected' ? '#4ade80' : '#7dd3fc';
      }
      return;
    }
    if (ev.type === 'chat') addChat(u, ev.comment || ev.message || ev.text || '');
    if (ev.type === 'like') {
      taps[u] = (taps[u] || 0) + Math.max(1, Number(ev.likeCount || ev.count || 1) || 1);
      renderTop(tapEl, taps, '');
    }
    if (ev.type === 'gift' && (ev.repeatEnd ?? true)) {
      const dia = Number(ev.diamondCount || ev.coins || 0) || 0;
      const rep = Math.max(1, Number(ev.repeatCount || ev.count || 1) || 1);
      if (dia > 0) {
        moedas[u] = (moedas[u] || 0) + dia * rep;
        renderMoedas();
      }
    }
  }

  setInterval(() => {
    timerSeg = timerSeg > 0 ? timerSeg - 1 : 45;
    const tEl = document.getElementById('timer-texto');
    if (tEl) tEl.textContent = `00:${String(timerSeg).padStart(2, '0')}`;
  }, 1000);

  window.JogoV2 = { onEvent, registrarVitoria: (u) => { const k = fmtUser(u); vitorias[k] = (vitorias[k] || 0) + 1; renderTop(top1El, vitorias, 'x'); } };

  let es = null;
  function conectar() {
    try {
      if (es) es.close();
      es = new EventSource(STREAM_URL);
      es.onmessage = (m) => { try { onEvent(JSON.parse(m.data)); } catch (_) {} };
      es.onerror = () => {
        if (statusEl) { statusEl.textContent = 'Reconectando /api/stream...'; statusEl.style.color = '#fbbf24'; }
        setTimeout(conectar, 3500);
      };
    } catch (_) {
      setTimeout(conectar, 3500);
    }
  }
  conectar();
})();
