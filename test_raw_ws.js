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
      return { port, token };
    }
  } catch (e) {
    console.error('Error reading openclaw config:', e.message);
  }
  return { port: 18789, token: '' };
}

const { port, token } = getOpenClawConfig();
const wsUrl = `ws://127.0.0.1:${port}`;
console.log(`Connecting to ${wsUrl}...`);

const ws = new WebSocket(wsUrl, {
  family: 4,
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

let connectReqId = uuid();
let chatReqId = uuid();
let runId = uuid();
let sessionKey = 'agent:main:test-session';

ws.on('open', () => {
  console.log('WebSocket opened, waiting for challenge...');
});

ws.on('message', (data) => {
  const msg = JSON.parse(data);
  console.log('--- RECEIVED ---');
  console.log(JSON.stringify(msg, null, 2));
  console.log('----------------');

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
  } else if (msg.type === 'res' && msg.id === connectReqId) {
    if (!msg.ok) {
      console.error('Auth rejected:', msg.error);
      process.exit(1);
    }
    console.log('Handshake successful, sending prompt...');
    ws.send(JSON.stringify({
      type: "req",
      id: chatReqId,
      method: "chat.send",
      params: {
        sessionKey: sessionKey,
        message: 'hello, chat test',
        idempotencyKey: runId
      }
    }));
  } else if (msg.type === 'event' && msg.event === 'chat') {
    const ep = msg.payload || {};
    if (ep.state === 'final') {
      console.log('Stream finished.');
      ws.close();
      process.exit(0);
    } else if (ep.state === 'aborted' || ep.state === 'error') {
      console.error('Stream failed:', ep.error);
      ws.close();
      process.exit(1);
    }
  }
});

ws.on('error', (err) => {
  console.error('WS Error:', err);
  process.exit(1);
});
