const http = require('http');
const fs = require('fs');
const path = require('path');
const { TikTokLiveConnection } = require('tiktok-live-connector');

const PORT = 3000;
const HTML_PATH = path.join(__dirname, 'painel.html');
let conexao = null;

let status = {
  state: 'disconnected',
  message: 'Desconectado',
  username: '',
  logs: []
};

function addLog(msg) {
  const time = new Date().toLocaleTimeString('pt-BR');
  status.logs.unshift(`[${time}] ${msg}`);
  if (status.logs.length > 80) status.logs.pop();
}

function sendJson(res, code, data) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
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
  if (conexao) {
    try { conexao.disconnect(); } catch {}
    conexao = null;
  }
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    try {
      const html = fs.readFileSync(HTML_PATH, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    } catch {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Erro ao ler painel.html');
    }
  }

  if (req.method === 'GET' && req.url === '/api/status') {
    return sendJson(res, 200, status);
  }

  if (req.method === 'POST' && req.url === '/api/connect') {
    const body = await parseBody(req);
    const username = (body.username || '').trim().replace(/^@/, '');
    if (!username) return sendJson(res, 400, { error: 'Informe um @usuario' });

    limparConexao();
    status.username = username;
    status.state = 'connecting';
    status.message = `Conectando em @${username}...`;
    addLog(`Conectando em @${username}...`);

    try {
      conexao = new TikTokLiveConnection(username);

      conexao.connect().then((state) => {
        status.state = 'connected';
        status.message = `Conectado em @${username} (Room ID: ${state.roomId})`;
        addLog(`Conectado! Room ID: ${state.roomId}`);
      }).catch((err) => {
        status.state = 'error';
        status.message = `Erro ao conectar em @${username}`;
        addLog(`Erro: ${err.message || err}`);
      });

      conexao.on('chat', (data) => addLog(`Chat @${data.uniqueId}: ${data.comment}`));
      conexao.on('gift', (data) => addLog(`Presente @${data.uniqueId}: ${data.giftName} x${data.repeatCount}`));
      conexao.on('like', (data) => addLog(`Curtida @${data.uniqueId}: +${data.likeCount}`));
      conexao.on('disconnected', () => {
        status.state = 'disconnected';
        status.message = 'Desconectado';
        addLog('Conexão encerrada.');
      });
    } catch (err) {
      status.state = 'error';
      status.message = `Erro: ${err.message || err}`;
      addLog(`Erro: ${err.message || err}`);
    }
    return sendJson(res, 200, status);
  }

  if (req.method === 'POST' && req.url === '/api/disconnect') {
    limparConexao();
    status.state = 'disconnected';
    status.message = 'Desconectado';
    addLog('Desconectado manualmente.');
    return sendJson(res, 200, status);
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Não encontrado');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Painel rodando em http://localhost:${PORT}`);
});
