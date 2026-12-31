<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#000000" />
  <link rel="manifest" href="/manifest.fonplay.json" />
  <link rel="icon" type="image/png" href="/1798735805850.png" />
  <link rel="apple-touch-icon" href="/1798735805850.png" />
  <title>VEXA — Painel TikTok Live</title>
  <style>
    :root {
      --bg: #0c0f14;
      --card: #151a22;
      --border: #263041;
      --text: #eef2f7;
      --muted: #9aa6b8;
      --accent: #00f2fe;
      --accent2: #ff2e63;
      --ok: #22c55e;
      --warn: #f59e0b;
      --err: #ef4444;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--text);
      padding: 16px;
    }
    .wrap { max-width: 780px; margin: 0 auto; }
    header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 14px;
    }
    h1 { margin: 0; font-size: 1.2rem; }
    .tag {
      font-size: 0.8rem;
      color: var(--accent);
      border: 1px solid var(--border);
      padding: 4px 10px;
      border-radius: 999px;
      background: var(--card);
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px;
      margin-bottom: 12px;
    }
    .row { display: flex; gap: 8px; flex-wrap: wrap; }
    input {
      flex: 1 1 220px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #0d1117;
      color: var(--text);
      font-size: 1rem;
    }
    button {
      padding: 10px 14px;
      border-radius: 8px;
      border: 0;
      font-weight: 700;
      cursor: pointer;
      font-size: 0.95rem;
    }
    .btn-connect { background: var(--accent); color: #061018; }
    .btn-disconnect { background: var(--accent2); color: #fff; }
    .btn-clear { background: #263041; color: var(--text); }
    .status {
      margin-top: 10px;
      font-size: 0.92rem;
      color: var(--muted);
    }
    .status strong.connected { color: var(--ok); }
    .status strong.connecting { color: var(--warn); }
    .status strong.error { color: var(--err); }
    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }
    .stat {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px;
      text-align: center;
    }
    .stat .num { font-size: 1.3rem; font-weight: 800; }
    .stat .lbl { font-size: 0.78rem; color: var(--muted); }
    .logs {
      background: #0a0d12;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px;
      max-height: 420px;
      overflow-y: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.84rem;
      line-height: 1.45;
    }
    .log-line { padding: 3px 0; border-bottom: 1px solid #151b24; word-break: break-word; }
    .log-line:last-child { border-bottom: 0; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <h1>Fonseca — Painel da Live</h1>
      <span class="tag">VEXA • Vanguarda Extrema da Aliança</span>
    </header>

    <div class="card">
      <div class="row">
        <input id="username" type="text" placeholder="@usuario_da_live" autocomplete="off" value="robyfonsek" />
        <button class="btn-connect" id="btnConnect" type="button">Conectar</button>
        <a id="btn-abrir-jogo" href="/jogo" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:8px;text-decoration:none;font-weight:600;background:#2563eb;color:#fff;margin-left:8px;">Abrir jogo ↗</a>
        <button class="btn-disconnect" id="btnDisconnect" type="button">Desconectar</button>
        <button class="btn-clear" id="btnClear" type="button">Limpar tela</button>
      </div>
      <div class="status">
        Status: <strong id="stateText">Desconectado</strong> — <span id="msgText">Aguardando</span>
      </div>
    </div>

    <div class="stats">
      <div class="stat"><div class="num" id="cntChat">0</div><div class="lbl">Chats</div></div>
      <div class="stat"><div class="num" id="cntGift">0</div><div class="lbl">Presentes</div></div>
      <div class="stat"><div class="num" id="cntLike">0</div><div class="lbl">Curtidas</div></div>
    </div>

    <div class="card">
      <div class="logs" id="logsBox">Nenhum evento ainda.</div>
    </div>
  </div>

  <script>
    const elUser = document.getElementById('username');
    const elState = document.getElementById('stateText');
    const elMsg = document.getElementById('msgText');
    const elLogs = document.getElementById('logsBox');
    const elChat = document.getElementById('cntChat');
    const elGift = document.getElementById('cntGift');
    const elLike = document.getElementById('cntLike');

    let clearedCount = 0;
    let manualClearMessage = false;

    async function postJson(url, payload) {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload || {})
      });
      return res.json();
    }

    function renderStatus(data) {
      const state = data.state || 'disconnected';
      elState.className = state;
      elState.textContent = state.toUpperCase();
      elMsg.textContent = data.message || '';
      if (data.username && document.activeElement !== elUser && !elUser.value) {
        elUser.value = data.username;
      }

      const logs = Array.isArray(data.logs) ? data.logs : [];
      let chats = 0, gifts = 0, likes = 0;
      for (const line of logs) {
        if (line.includes('] Chat ')) chats++;
        else if (line.includes('] Presente ')) gifts++;
        else if (line.includes('] Curtida ')) likes++;
      }
      elChat.textContent = chats;
      elGift.textContent = gifts;
      elLike.textContent = likes;

      if (clearedCount > logs.length) clearedCount = 0;
      const visible = logs.slice(0, Math.max(0, logs.length - clearedCount));

      if (!logs.length) {
        manualClearMessage = false;
        elLogs.innerHTML = 'Nenhum evento ainda.';
        return;
      }
      if (!visible.length && manualClearMessage) {
        elLogs.innerHTML = 'Tela limpa (novos eventos continuam chegando).';
        return;
      }
      manualClearMessage = false;
      elLogs.innerHTML = visible.map((line) => {
        const div = document.createElement('div');
        div.className = 'log-line';
        div.textContent = line;
        return div.outerHTML;
      }).join('');
    }

    async function pollStatus() {
      try {
        const res = await fetch('/api/status', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        renderStatus(data);
      } catch {}
    }

    document.getElementById('btnConnect').addEventListener('click', async () => {
      const username = elUser.value.trim().replace(/^@/, '');
      if (!username) return alert('Digite o @usuario da live.');
      const data = await postJson('/api/connect', { username });
      renderStatus(data);
    });

    document.getElementById('btnDisconnect').addEventListener('click', async () => {
      const data = await postJson('/api/disconnect', {});
      renderStatus(data);
    });

    document.getElementById('btnClear').addEventListener('click', async () => {
      try {
        const res = await fetch('/api/status', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          clearedCount = Array.isArray(data.logs) ? data.logs.length : 0;
        }
      } catch {}
      manualClearMessage = true;
      elLogs.innerHTML = 'Tela limpa (novos eventos continuam chegando).';
    });

    pollStatus();
    setInterval(pollStatus, 1500);

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
      });
    }
  </script>
</body>
</html>
