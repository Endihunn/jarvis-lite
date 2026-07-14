const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const uuid = () => crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15);

function getOpenClawConfig() {
  const userProfile = process.env.USERPROFILE || process.env.HOME || '';
  const configPath = path.join(userProfile, '.openclaw', 'openclaw.json');
  try {
    if (fs.existsSync(configPath)) {
      const data = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      const port = data.gateway?.port || 18789;
      const token = data.gateway?.auth?.token || '';
      const model = data.agents?.defaults?.model?.primary || '';
      const fallbacks = data.agents?.defaults?.model?.fallbacks || [];
      return { port, token, model, fallbacks };
    }
  } catch (e) {
    console.error('[OpenClaw Client] Error reading openclaw config:', e.message);
  }
  return { port: 18789, token: '', model: '', fallbacks: [] };
}

// Lee el modelo EFECTIVO de una sesión desde el store de OpenClaw
// (~/.openclaw/agents/main/sessions/sessions.json). El usuario puede fijar un
// override por sesión (p.ej. MiniMax M2.7 Highspeed) distinto del default global
// del agente; el panel debe mostrar ESE, no el default.
function getSessionModel(sessionKey) {
  const userProfile = process.env.USERPROFILE || process.env.HOME || '';
  const p = path.join(userProfile, '.openclaw', 'agents', 'main', 'sessions', 'sessions.json');
  try {
    if (!fs.existsSync(p)) return null;
    const store = JSON.parse(fs.readFileSync(p, 'utf8'));
    const s = store[sessionKey];
    if (!s) return null;
    const id = s.modelOverride || s.model || null;
    if (!id) return null;
    return {
      id,
      provider: s.providerOverride || s.modelProvider || null,
      source: s.modelOverrideSource || (s.modelOverride ? 'user' : 'session')
    };
  } catch (e) {
    return null;
  }
}

// Resuelve el nombre amigable de un modelo (p.ej. "MiniMax M2.7 Highspeed")
// escaneando models.providers.<prov>.models[].{id,name} en openclaw.json.
function resolveModelName(data, provider, id) {
  if (!id) return null;
  const providers = (data && data.models && data.models.providers) || {};
  const findIn = (prov) => {
    const pc = providers[prov];
    if (pc && Array.isArray(pc.models)) {
      const m = pc.models.find(x => x && x.id === id);
      if (m) return m.name || m.id;
    }
    return null;
  };
  if (provider) { const r = findIn(provider); if (r) return r; }
  for (const prov of Object.keys(providers)) { const r = findIn(prov); if (r) return r; }
  return null;
}

// Resumen no-secreto para la UI: puerto, modelo EFECTIVO (override de sesión si
// existe, si no el default del agente), su id calificado y la fuente. Sin token.
function getOpenClawSummary(sessionKey) {
  const userProfile = process.env.USERPROFILE || process.env.HOME || '';
  const configPath = path.join(userProfile, '.openclaw', 'openclaw.json');
  let data = null;
  try {
    if (fs.existsSync(configPath)) data = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (e) {
    console.error('[OpenClaw Client] Error reading openclaw config:', e.message);
  }

  const port = data?.gateway?.port || 18789;
  const token = data?.gateway?.auth?.token || '';
  const defaultPrimary = data?.agents?.defaults?.model?.primary || '';
  const fallbacks = data?.agents?.defaults?.model?.fallbacks || [];

  // 1) Override por sesión (lo que el usuario eligió) tiene prioridad.
  let modelId = defaultPrimary;
  let modelName = null;
  let modelSource = 'default';

  const sess = sessionKey ? getSessionModel(sessionKey) : null;
  if (sess && sess.id) {
    modelId = sess.provider ? `${sess.provider}/${sess.id}` : sess.id;
    modelName = resolveModelName(data, sess.provider, sess.id);
    modelSource = sess.source || 'session';
  } else if (defaultPrimary) {
    const slash = defaultPrimary.indexOf('/');
    const prov = slash > 0 ? defaultPrimary.slice(0, slash) : null;
    const id = slash > 0 ? defaultPrimary.slice(slash + 1) : defaultPrimary;
    modelName = resolveModelName(data, prov, id);
  }

  return {
    port,
    hasToken: !!token,
    model: modelName || modelId || null, // etiqueta amigable preferida
    modelId: modelId || null,            // id calificado provider/id
    modelSource,                         // 'user' | 'session' | 'default'
    fallbacks
  };
}

// Ping ligero al gateway: abre WS, completa el handshake `connect` y cierra.
// NUNCA envía chat.send — solo confirma que el gateway está vivo y autentica.
// Un solo intento con timeout corto; el panel de estado no debe colgarse.
function pingGateway(cb) {
  const { port, token } = getOpenClawConfig();
  const wsUrl = `ws://127.0.0.1:${port}`;
  let settled = false;
  const connectReqId = uuid();

  const finish = (err) => {
    if (settled) return;
    settled = true;
    try { if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) ws.close(); } catch (e) {}
    clearTimeout(timer);
    cb(err || null, { connected: !err, port });
  };

  const ws = new WebSocket(wsUrl, {
    family: 4,
    headers: { 'Authorization': `Bearer ${token}` },
    handshakeTimeout: 4000
  });

  const timer = setTimeout(() => finish(new Error('ping timeout')), 5000);

  ws.on('message', (data) => {
    let msg;
    try { msg = JSON.parse(data); } catch (e) { return; }
    if (msg.event === 'connect.challenge') {
      ws.send(JSON.stringify({
        type: 'req',
        id: connectReqId,
        method: 'connect',
        params: {
          minProtocol: 4,
          maxProtocol: 4,
          client: { id: 'gateway-client', version: '1.0', platform: process.platform, mode: 'backend' },
          role: 'operator',
          scopes: ['operator.read'],
          auth: { token }
        }
      }));
    } else if (msg.type === 'res' && msg.id === connectReqId) {
      finish(msg.ok ? null : new Error('auth rejected'));
    }
  });
  ws.on('error', (err) => finish(err));
  ws.on('close', () => finish(new Error('closed before handshake')));
}

// Reintentos SOLO en fallos de conexión/handshake (antes de enviar el prompt).
// Esto absorbe la ventana de "pre-warm" del gateway tras reiniciarse (acepta el
// listener pero el event loop tarda ~20-40s en atender), que de otro modo da
// connect ETIMEDOUT en cada arranque. Nunca se reintenta una vez enviado el
// prompt, para no ejecutarlo dos veces.
const MAX_ATTEMPTS = 4;
const BACKOFF_MS = [1500, 3000, 6000];

function queryGhostAgent(prompt, options = {}, onDelta, onFinal) {
  const { port, token } = getOpenClawConfig();
  const wsUrl = `ws://127.0.0.1:${port}`;

  let sessionKey = options.sessionKey || `jarvis-lite-${Date.now()}`;
  // OpenClaw prefixes agent:main: to bare keys
  if (!sessionKey.startsWith('agent:main:')) {
    sessionKey = `agent:main:${sessionKey}`;
  }
  const runId = uuid(); // idempotencyKey estable entre reintentos

  function attempt(attemptNo) {
    const ws = new WebSocket(wsUrl, {
      family: 4,
      headers: { 'Authorization': `Bearer ${token}` },
      handshakeTimeout: 15000
    });

    const connectReqId = uuid();
    const chatReqId = uuid();
    let fullResponseText = '';
    let settled = false;
    let sentPrompt = false; // una vez true, jamás reintentamos (evita doble ejecución)

    function cleanup() {
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    }

    function settleError(err) {
      if (settled) return;
      settled = true;
      cleanup();
      // Reintentar solo si el prompt aún no se envió (fallo de conexión/handshake).
      if (!sentPrompt && attemptNo < MAX_ATTEMPTS) {
        const wait = BACKOFF_MS[Math.min(attemptNo - 1, BACKOFF_MS.length - 1)];
        console.log(`[OpenClaw Client] conexión falló (intento ${attemptNo}/${MAX_ATTEMPTS}): ${err.message} — reintento en ${wait}ms`);
        setTimeout(() => attempt(attemptNo + 1), wait);
        return;
      }
      if (onFinal) onFinal(err, fullResponseText);
    }

    function settleOk() {
      if (settled) return;
      settled = true;
      cleanup();
      if (onFinal) onFinal(null, fullResponseText);
    }

    ws.on('open', () => {
      console.log(`[OpenClaw Client] WebSocket abierto (intento ${attemptNo}), esperando challenge...`);
    });

    ws.on('message', (data) => {
      let msg;
      try {
        msg = JSON.parse(data);
      } catch (e) {
        return;
      }

      // 1. Challenge
      if (msg.event === 'connect.challenge') {
        const connectParams = {
          minProtocol: 4,
          maxProtocol: 4,
          client: {
            id: "gateway-client",
            version: "1.0",
            platform: process.platform,
            mode: "backend"
          },
          role: "operator",
          scopes: ["operator.read", "operator.write", "operator.admin"],
          auth: { token: token }
        };
        ws.send(JSON.stringify({
          type: "req",
          id: connectReqId,
          method: "connect",
          params: connectParams
        }));
      }

      // 2. Handshake ACK
      else if (msg.type === 'res' && msg.id === connectReqId) {
        if (!msg.ok) {
          // Auth rechazado: error de protocolo, no reintentable.
          settled = true;
          cleanup();
          if (onFinal) onFinal(new Error(`OpenClaw auth rejected: ${JSON.stringify(msg.error)}`), fullResponseText);
          return;
        }
        // A partir de aquí enviamos el prompt: marca para inhibir reintentos.
        sentPrompt = true;
        ws.send(JSON.stringify({
          type: "req",
          id: chatReqId,
          method: "chat.send",
          params: {
            sessionKey: sessionKey,
            message: prompt,
            idempotencyKey: runId
          }
        }));
      }

      // 3. Chat Send ACK
      else if (msg.type === 'res' && msg.id === chatReqId) {
        if (!msg.ok) {
          settleError(new Error(`OpenClaw chat send rejected: ${JSON.stringify(msg.error)}`));
        }
      }

      // 4. Chat Event Stream
      else if (msg.type === 'event' && msg.event === 'chat') {
        const ep = msg.payload || {};
        if (ep.sessionKey !== sessionKey) return;

        const state = ep.state || '';
        const messageData = ep.message || {};

        if ((state === 'delta' || state === 'final') && messageData.content) {
          for (const block of messageData.content) {
            if (block && block.type === 'text') {
              const fullText = block.text || '';
              if (ep.replace) {
                fullResponseText = fullText;
              } else {
                const receivedLength = fullResponseText.length;
                if (fullText.length > receivedLength) {
                  const delta = fullText.substring(receivedLength);
                  fullResponseText = fullText;
                  if (onDelta) onDelta(delta);
                }
              }
            }
          }
        }

        if (state === 'final') {
          settleOk();
        } else if (state === 'aborted' || state === 'error') {
          settleError(new Error(`Agent run failed with state: ${state}`));
        }
      }
    });

    ws.on('error', (err) => {
      console.error(`[OpenClaw Client] WebSocket error (intento ${attemptNo}): ${err.message}`);
      settleError(err);
    });

    ws.on('close', () => {
      settleError(new Error('Connection closed unexpectedly'));
    });
  }

  attempt(1);
}

module.exports = {
  queryGhostAgent,
  getOpenClawConfig,
  getOpenClawSummary,
  pingGateway
};
