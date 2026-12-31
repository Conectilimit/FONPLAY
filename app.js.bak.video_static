const http = require('http');
const fs = require('fs');
const path = require('path');
const { TikTokLiveConnection } = require('tiktok-live-connector');

const PORT = 3000;
const DIR = __dirname;
const PAINEL_PATH = path.join(DIR, 'painel.html');
const JOGO_PATH = path.join(DIR, 'index.html');
const QUIZ_PATH = path.join(DIR, 'quiz', 'quiz.html');
let modoJogoAtivo = 'desenho';

let conexao = null;
let reconnectTimer = null;
let reconnectTentativas = 0;
let desconexaoManual = false;
let usuarioAtivo = "";
const clientesStream = new Set();

let status = {
  state: 'disconnected',
  message: 'Desconectado',
  username: '',
  logs: []
};

function broadcastEvento(payload) {
  const linha = `data: ${JSON.stringify(payload)}\n\n`;
  for (const res of clientesStream) {
    try { res.write(linha); } catch {}
  }
}

function addLog(msg) {
  const time = new Date().toLocaleTimeString('pt-BR');
  status.logs.unshift(`[${time}] ${msg}`);
  if (status.logs.length > 80) status.logs.pop();
}

function pegarUsuario(data) {
  const bruto =
    data?.uniqueId ||
    data?.user?.uniqueId ||
    data?.sender?.uniqueId ||
    data?.nickname ||
    data?.user?.nickname ||
    'espectador';
  return String(bruto).trim().replace(/^@/, '') || 'espectador';
}

function pegarAvatar(data) {
  const candidatas = [
    data?.profilePictureUrl,
    data?.avatarUrl,
    data?.user?.profilePictureUrl,
    data?.user?.profilePicture?.url?.[0],
    data?.sender?.profilePictureUrl,
    data?.sender?.profilePicture?.url?.[0]
  ];
  for (const url of candidatas) {
    if (typeof url === 'string' && /^https?:\/\//i.test(url.trim())) {
      return url.trim();
    }
  }
  return '';
}

function pegarComentario(data) {
  const bruto =
    data?.comment ??
    data?.message ??
    data?.text ??
    data?.content ??
    data?.chatMessage?.content ??
    data?.payload?.comment ??
    '';
  return String(bruto).trim();
}

function pegarNumero(valor, fallback = 1) {
  const n = Number(valor);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function sendJson(res, code, data) {
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*'
  });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); }
      catch { resolve({}); }
    });
  });
}

function limparConexao() {
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  if (conexao) {
    try { conexao.removeAllListeners(); } catch {}
    try { conexao.disconnect(); } catch {}
    conexao = null;
  }
}


function agendarReconexao(username) {
  if (desconexaoManual || !username) return;
  if (reconnectTimer) clearTimeout(reconnectTimer);
  reconnectTentativas += 1;
  const delayMs = Math.min(30000, 3000 * Math.pow(1.6, Math.min(reconnectTentativas - 1, 6)));
  const seg = Math.round(delayMs / 1000);
  status.state = "connecting";
  status.message = "Reconectando em @" + username + " (" + seg + "s)...";
  addLog("Queda detectada. Reconectando em @" + username + " em " + seg + "s...");
  broadcastEvento({ type: "bridge", state: status.state, message: status.message });
  reconnectTimer = setTimeout(() => {
    iniciarConexaoTikTok(username, true);
  }, delayMs);
}

function iniciarConexaoTikTok(username, isReconnect = false) {
  limparConexao();
  usuarioAtivo = username;
  status.username = username;
  status.state = "connecting";
  status.message = isReconnect ? "Reconectando em @" + username + "..." : "Conectando em @" + username + "...";
  addLog(status.message);
  broadcastEvento({ type: "bridge", state: status.state, message: status.message });
  try {
    conexao = new TikTokLiveConnection(username);
    conexao.connect().then((state) => {
      reconnectTentativas = 0;
      status.state = "connected";
      status.message = "Conectado em @" + username + " (Room ID: " + state.roomId + ")";
      addLog("Conectado! Room ID: " + state.roomId);
      broadcastEvento({ type: "bridge", state: status.state, message: status.message });
    }).catch((err) => {
      status.state = "error";
      status.message = "Erro ao conectar em @" + username;
      addLog("Erro: " + (err.message || err));
      broadcastEvento({ type: "bridge", state: status.state, message: status.message });
      agendarReconexao(username);
    });
    conexao.on("chat", (data) => {
      const usuario = pegarUsuario(data);
      const avatarUrl = pegarAvatar(data);
      const comment = pegarComentario(data);
      addLog("Chat @" + usuario + ": " + comment);
      broadcastEvento({ type: "chat", uniqueId: usuario, avatarUrl, comment, message: comment, text: comment });
    });
    conexao.on("gift", (data) => {
      const usuario = pegarUsuario(data);
      const avatarUrl = pegarAvatar(data);
      const giftName = String(data?.giftName || data?.gift?.name || data?.name || "Presente");
      const repeatCount = pegarNumero(data?.repeatCount ?? data?.count, 1);
      const diamondCount = pegarNumero(data?.diamondCount ?? data?.gift?.diamondCount ?? data?.coins, 0);
      const repeatEnd = data?.repeatEnd ?? true;
      addLog("Presente @" + usuario + ": " + giftName + " x" + repeatCount);
      broadcastEvento({ type: "gift", uniqueId: usuario, avatarUrl, giftName, repeatCount, repeatEnd, diamondCount });
    });
    conexao.on("like", (data) => {
      const usuario = pegarUsuario(data);
      const avatarUrl = pegarAvatar(data);
      const likeCount = pegarNumero(data?.likeCount ?? data?.count ?? data?.totalLikeCount, 1);
      addLog("Curtida @" + usuario + ": +" + likeCount);
      broadcastEvento({ type: "like", uniqueId: usuario, avatarUrl, likeCount });
    });
    conexao.on("share", (data) => {
      const usuario = pegarUsuario(data);
      const avatarUrl = pegarAvatar(data);
      addLog("Compartilhou @" + usuario);
      broadcastEvento({ type: "share", uniqueId: usuario, avatarUrl });
    });
    conexao.on("follow", (data) => {
      const usuario = pegarUsuario(data);
      const avatarUrl = pegarAvatar(data);
      addLog("Seguiu @" + usuario);
      broadcastEvento({ type: "follow", uniqueId: usuario, avatarUrl });
    });
    conexao.on("disconnected", () => {
      status.state = "disconnected";
      status.message = "Desconectado";
      addLog("Conexão encerrada.");
      broadcastEvento({ type: "bridge", state: status.state, message: status.message });
      agendarReconexao(username);
    });
    conexao.on("error", (err) => {
      addLog("Socket erro: " + (err?.message || err));
    });
  } catch (err) {
    status.state = "error";
    status.message = "Erro: " + (err.message || err);
    addLog("Erro: " + (err.message || err));
    broadcastEvento({ type: "bridge", state: status.state, message: status.message });
    agendarReconexao(username);
  }
}

function mimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') return 'text/html; charset=utf-8';
  if (ext === '.js') return 'application/javascript; charset=utf-8';
  if (ext === '.css') return 'text/css; charset=utf-8';
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.svg') return 'image/svg+xml';
  if (ext === '.json') return 'application/json; charset=utf-8';
  return 'application/octet-stream';
}

function servirArquivo(res, filePath) {
  try {
    const data = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': mimeType(filePath) });
    return res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Arquivo não encontrado');
  }
}

const server = http.createServer(async (req, res) => {
  const urlLimpa = (req.url || '/').split('?')[0];
  if (urlLimpa === '/api/modo' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ modo: modoJogoAtivo }));
  }
  if (urlLimpa === '/api/modo' && req.method === 'POST') {
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 4096) req.destroy(); });
    req.on('end', () => {
      try {
        const body = JSON.parse(raw || '{}');
        const m = String(body.modo || '');
        if (['desenho', 'quiz', 'nenhum'].includes(m)) modoJogoAtivo = m;
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: true, modo: modoJogoAtivo }));
      } catch (_) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  if (req.method === 'GET' && urlLimpa === '/') {
    return servirArquivo(res, PAINEL_PATH);
  }

  if (req.method === 'GET' && (urlLimpa === '/jogo' || urlLimpa === '/jogo/')) {
    return servirArquivo(res, JOGO_PATH);
  }

  if (req.method === 'GET' && (urlLimpa === '/jogo/quiz' || urlLimpa === '/jogo/quiz/')) {
    return servirArquivo(res, QUIZ_PATH);
  }

  if (req.method === 'GET' && urlLimpa.startsWith('/quiz/')) {
    const rel = urlLimpa.slice('/quiz/'.length);
    if (!rel.includes('..')) {
      return servirArquivo(res, path.join(DIR, 'quiz', rel));
    }
  }

  if (req.method === 'GET' && (urlLimpa === '/desenhos.js' || urlLimpa === '/banner-divas-feras.png' || urlLimpa === '/index.html')) {
    return servirArquivo(res, path.join(DIR, path.basename(urlLimpa)));
  }

  if (req.method === 'GET' && urlLimpa === '/api/stream') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write(`data: ${JSON.stringify({ type: 'bridge', state: status.state, message: status.message })}\n\n`);
    clientesStream.add(res);
    req.on('close', () => clientesStream.delete(res));
    return;
  }

  if (req.method === 'GET' && urlLimpa === '/api/status') {
    return sendJson(res, 200, status);
  }

  if (req.method === 'POST' && urlLimpa === '/api/connect') {
    const body = await parseBody(req);
    const username = (body.username || '').trim().replace(/^@/, '');
    if (!username) return sendJson(res, 400, { error: 'Informe um @usuario' });

    desconexaoManual = false;
  reconnectTentativas = 0;
  iniciarConexaoTikTok(username, false);
  return sendJson(res, 200, status);
  }

  if (req.method === "POST" && urlLimpa === "/api/disconnect") {
  desconexaoManual = true;
  usuarioAtivo = "";
  limparConexao();
  status.state = "disconnected";
  status.message = "Desconectado";
  addLog("Desconectado manualmente.");
  broadcastEvento({ type: "bridge", state: status.state, message: status.message });
  return sendJson(res, 200, status);
}

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Não encontrado');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Painel rodando em http://localhost:${PORT}`);
  console.log(`Jogo rodando em http://localhost:${PORT}/jogo`);
});

