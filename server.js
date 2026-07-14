const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');
const WebSocket = require('ws');
const openClawClient = require('./openclaw_client');

const PORT = 8081;
const BIND_HOST = '127.0.0.1';

let GCAL_CLIENT_ID = '';
let GCAL_CLIENT_SECRET = '';
const GCAL_REDIRECT_URI = `http://localhost:${PORT}/`;

const ALLOWED_HOSTS = new Set([
  `localhost:${PORT}`,
  `127.0.0.1:${PORT}`,
  `[::1]:${PORT}`
]);

const PUBLIC_FILES = new Set([
  'index.html',
  'style.css',
  'visual-v3.css',
  'app.js',
  'jarvis_core.js',
  'app_icon.png',
  'favicon.ico'
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.ico': 'image/x-icon'
};

function ensureDir(dir) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    return true;
  } catch (e) {
    return false;
  }
}

function resolveJarvisDataDir() {
  const profile = process.env.USERPROFILE || process.env.HOME || '';
  const explicit = process.env.JARVIS_LITE_DATA_DIR;
  if (explicit && ensureDir(explicit)) return explicit;

  // Prefer real mounted Drive roots. Do not create look-alike cloud folders
  // when the corresponding mount/root is unavailable.
  const mountedCandidates = [
    { root: 'G:\\Mi unidad', dir: 'G:\\Mi unidad\\mis apps\\Jarvis Lite Data' },
    { root: 'G:\\My Drive', dir: 'G:\\My Drive\\mis apps\\Jarvis Lite Data' },
    { root: path.join(profile, 'Google Drive'), dir: path.join(profile, 'Google Drive', 'mis apps', 'Jarvis Lite Data') },
    { root: path.join(profile, 'Google Drive', 'My Drive'), dir: path.join(profile, 'Google Drive', 'My Drive', 'mis apps', 'Jarvis Lite Data') },
    { root: path.join(profile, 'My Drive'), dir: path.join(profile, 'My Drive', 'mis apps', 'Jarvis Lite Data') }
  ];

  for (const candidate of mountedCandidates) {
    if (fs.existsSync(candidate.root) && ensureDir(candidate.dir)) return candidate.dir;
  }

  const localFallback = path.join(process.env.LOCALAPPDATA || __dirname, 'JarvisLite', 'data');
  if (ensureDir(localFallback)) return localFallback;
  return __dirname;
}

const DATA_DIR = resolveJarvisDataDir();
const LOCAL_RUNTIME_DIR = path.join(process.env.LOCALAPPDATA || __dirname, 'JarvisLite');
ensureDir(LOCAL_RUNTIME_DIR);

const CONFIG_FILE = path.join(DATA_DIR, 'server_config.json');
const LOG_FILE = path.join(LOCAL_RUNTIME_DIR, 'server_activity.log');
const STATE_FILE = path.join(DATA_DIR, 'server_state.json');
const STATE_BACKUP_DIR = path.join(DATA_DIR, 'state_backups');
const MAX_LOG_SIZE = 1024 * 1024; // 1MB rotation threshold
const PID_FILE = path.join(LOCAL_RUNTIME_DIR, '.server.pid');
let lastStateBackupAt = 0;

// PID lock: prevent multiple server instances
try {
  if (fs.existsSync(PID_FILE)) {
    const stalePid = parseInt(fs.readFileSync(PID_FILE, 'utf8'));
    try {
      process.kill(stalePid, 0);
      console.error('Server already running (PID ' + stalePid + '). Exiting.');
      process.exit(1);
    } catch (e) {
      fs.unlinkSync(PID_FILE);
    }
  }
  fs.writeFileSync(PID_FILE, process.pid.toString(), 'utf8');
} catch (e) {
  console.error('PID lock warning:', e.message);
}

process.on('exit', () => {
  try { fs.unlinkSync(PID_FILE); } catch (e) {}
});
process.on('SIGINT', () => {
  try { fs.unlinkSync(PID_FILE); } catch (e) {}
  process.exit(0);
});
process.on('SIGTERM', () => {
  try { fs.unlinkSync(PID_FILE); } catch (e) {}
  process.exit(0);
});

const commandQueue = [];
const chatHistory = [];
const MAX_CHAT_HISTORY = 200;
function pushChatHistory(entry) {
  chatHistory.push(entry);
  if (chatHistory.length > MAX_CHAT_HISTORY) {
    chatHistory.splice(0, chatHistory.length - MAX_CHAT_HISTORY);
  }
}
// Sesión OpenClaw única para TODO el ecosistema (web, voz, Telegram, resúmenes).
// Apunta a la sesión principal del agente para que todo comparta el mismo
// contexto persistente. NO usar claves aisladas por canal (2026-06-12).
const UNIFIED_SESSION_KEY = 'main';
// El cliente OpenClaw antepone `agent:main:` a las claves simples. Reproducimos
// esa normalización para mostrar la clave efectiva en la UI de estado.
function getEffectiveSessionKey() {
  return UNIFIED_SESSION_KEY.startsWith('agent:main:')
    ? UNIFIED_SESSION_KEY
    : `agent:main:${UNIFIED_SESSION_KEY}`;
}
let currentTelegramToken = '';
let isPolling = false;
let telegramOffset = 0;
const chatHistories = {};
let pollingRequest = null;
let currentClientState = { events: [], tasks: [], shopping: [], trips: [], savings: [], expenses: [], monthlyBudget: 1000 };
let latestDailySummary = { date: '', text: '' };
let lastCronRunDate = '';

function logActivity(text) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${text}\n`;
  console.log(text);
  try {
    fs.appendFileSync(LOG_FILE, logMessage, 'utf8');
  } catch (err) {
    console.error('Failed to write to activity log file:', err.message);
  }
}

function loadGoogleOAuthFromConfig() {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const cfg = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
      if (cfg.googleOAuth && cfg.googleOAuth.clientId && cfg.googleOAuth.clientSecret) {
        GCAL_CLIENT_ID = cfg.googleOAuth.clientId;
        GCAL_CLIENT_SECRET = cfg.googleOAuth.clientSecret;
        return true;
      }
    }
  } catch (e) {
    logActivity('Failed to read googleOAuth from config: ' + e.message);
  }
  return false;
}

function isAllowedHost(hostHeader) {
  if (!hostHeader) return false;
  return ALLOWED_HOSTS.has(hostHeader.toLowerCase());
}

function isJsonContentType(req) {
  const ct = (req.headers['content-type'] || '').toLowerCase();
  return ct.startsWith('application/json');
}

function readStateFromDisk() {
  try {
    if (!fs.existsSync(STATE_FILE)) return null;
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch (e) {
    console.error('Failed to read persisted state:', e.message);
    return null;
  }
}

function buildPersistedState(savedAt) {
  return {
    events: currentClientState.events || [],
    tasks: currentClientState.tasks || [],
    shopping: currentClientState.shopping || [],
    trips: currentClientState.trips || [],
    savings: currentClientState.savings || [],
    expenses: currentClientState.expenses || [],
    monthlyBudget: currentClientState.monthlyBudget || 1000,
    savedAt: savedAt || new Date().toISOString()
  };
}

function applyPersistedState(state) {
  if (!state) return;
  if (state.events) currentClientState.events = state.events;
  if (state.tasks) currentClientState.tasks = state.tasks;
  if (state.shopping) currentClientState.shopping = state.shopping;
  if (state.trips) currentClientState.trips = state.trips;
  if (state.savings) currentClientState.savings = state.savings;
  if (state.expenses) currentClientState.expenses = state.expenses;
  if (state.monthlyBudget !== undefined) currentClientState.monthlyBudget = state.monthlyBudget;
}

function writeJsonAtomic(filePath, data) {
  const tmp = filePath + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, filePath);
}

function stateItemCount(state) {
  if (!state) return 0;
  return (state.events || []).length
    + (state.tasks || []).length
    + (state.shopping || []).length
    + (state.trips || []).length
    + (state.savings || []).length
    + (state.expenses || []).length;
}

function pruneStateBackups(maxBackups = 80) {
  try {
    const files = fs.readdirSync(STATE_BACKUP_DIR)
      .filter(name => /^server_state-\d{8}-\d{6}\.json$/.test(name))
      .map(name => ({
        name,
        path: path.join(STATE_BACKUP_DIR, name),
        mtime: fs.statSync(path.join(STATE_BACKUP_DIR, name)).mtimeMs
      }))
      .sort((a, b) => b.mtime - a.mtime);
    files.slice(maxBackups).forEach(file => {
      try { fs.unlinkSync(file.path); } catch (e) {}
    });
  } catch (e) {}
}

function backupExistingStateIfNeeded(nextState) {
  try {
    if (!fs.existsSync(STATE_FILE)) return;
    const previousState = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    const previousCount = stateItemCount(previousState);
    if (!previousCount) return;

    const nextCount = stateItemCount(nextState);
    const now = Date.now();
    const destructiveChange = nextCount < previousCount;
    const periodicBackup = now - lastStateBackupAt > 5 * 60 * 1000;
    if (!destructiveChange && !periodicBackup) return;

    ensureDir(STATE_BACKUP_DIR);
    const stamp = new Date().toISOString()
      .replace(/[-:]/g, '')
      .replace(/\..+$/, '')
      .replace('T', '-');
    writeJsonAtomic(path.join(STATE_BACKUP_DIR, `server_state-${stamp}.json`), previousState);
    lastStateBackupAt = now;
    pruneStateBackups();
  } catch (e) {
    logActivity('Failed to create state backup: ' + e.message);
  }
}

function saveStateToDisk(savedAt) {
  try {
    const state = buildPersistedState(savedAt);
    backupExistingStateIfNeeded(state);
    writeJsonAtomic(STATE_FILE, state);
    return state;
  } catch (e) {
    console.error('Failed to persist state:', e.message);
    return null;
  }
}

function loadStateFromDisk() {
  try {
    const state = readStateFromDisk();
    if (state) {
      applyPersistedState(state);
      logActivity('State restored from disk (' + state.savedAt + ')');
    }
  } catch (e) {
    console.error('Failed to load persisted state:', e.message);
  }
}

function incomingClientIsOlder(data, diskState) {
  if (!diskState || !diskState.savedAt) return false;
  if (data.cloudSavedAt && data.cloudSavedAt === diskState.savedAt) return false;
  if (!data.clientSavedAt) return true;
  return new Date(data.clientSavedAt).getTime() < new Date(diskState.savedAt).getTime();
}

function getAllowedTelegramChatId() {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const cfg = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
      return cfg.telegramChatId || null;
    }
  } catch (e) {}
  return null;
}

function startTelegramPolling(token, apiKey, model, apiUrl) {
  if (currentTelegramToken === token && isPolling) {
    return;
  }
  
  stopTelegramPolling();
  
  currentTelegramToken = token;
  isPolling = true;
  telegramOffset = 0;
  let telegramBackoff = 1000;
  const MAX_BACKOFF = 30000;
  loadStateFromDisk();
  logActivity('Starting Telegram bot polling service...');
  
  pollUpdates();
  
  function pollUpdates() {
    if (!isPolling || currentTelegramToken !== token) return;
    
    const urlStr = `https://api.telegram.org/bot${token}/getUpdates?offset=${telegramOffset}&timeout=20`;
    
    pollingRequest = https.get(urlStr, (res) => {
      let rawData = '';
      res.on('data', (chunk) => { rawData += chunk; });
      res.on('end', () => {
        try {
          if (res.statusCode === 200) {
            telegramBackoff = 1000; // Reset on success
            const data = JSON.parse(rawData);
            if (data.ok && data.result.length > 0) {
              handleTelegramUpdates(data.result, token, apiKey, model, apiUrl);
            }
          } else {
            logActivity(`Telegram bot API error status ${res.statusCode}: ${rawData}`);
          }
        } catch (e) {
          logActivity('Error parsing Telegram updates: ' + e.message);
        }
        // Poll again after a short delay
        setTimeout(pollUpdates, 1000);
      });
    });
    
    pollingRequest.on('error', (err) => {
      logActivity('Telegram polling error: ' + err.message);
      telegramBackoff = Math.min(telegramBackoff * 2, MAX_BACKOFF);
      setTimeout(pollUpdates, telegramBackoff);
    });
    
    pollingRequest.end();
  }
}

function stopTelegramPolling() {
  isPolling = false;
  currentTelegramToken = '';
  if (pollingRequest) {
    pollingRequest.destroy();
    pollingRequest = null;
  }
  logActivity('Stopped Telegram bot polling service.');
}

function handleTelegramUpdates(updates, token, apiKey, model, apiUrl) {
  const allowedChatId = getAllowedTelegramChatId();

  updates.forEach(update => {
    if (update.update_id >= telegramOffset) {
      telegramOffset = update.update_id + 1;
    }

    const message = update.message;
    if (!message || !message.text) return;

    const chatId = message.chat.id;
    const text = message.text;

    if (allowedChatId) {
      if (chatId !== allowedChatId) {
        logActivity(`Rejected Telegram message from unauthorized chat ${chatId} (allowed: ${allowedChatId}).`);
        return;
      }
    } else {
      // First-run claim: only persist if config has no owner yet.
      try {
        let currentConfig = {};
        if (fs.existsSync(CONFIG_FILE)) {
          currentConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
        }
        if (!currentConfig.telegramChatId) {
          currentConfig.telegramChatId = chatId;
          writeJsonAtomic(CONFIG_FILE, currentConfig);
          logActivity(`Claimed Telegram Chat ID ${chatId} as owner (was empty).`);
        } else if (currentConfig.telegramChatId !== chatId) {
          logActivity(`Rejected Telegram message from ${chatId}; owner is ${currentConfig.telegramChatId}.`);
          return;
        }
      } catch (e) {
        logActivity('Failed to read/write owner chat ID: ' + e.message);
        return;
      }
    }

    console.log(`Received Telegram message from chat ${chatId}: ${text}`);
    processUserMessageWithDeepSeek(chatId, text, token, apiKey, model, apiUrl);
  });
}

function buildGhostPrompt(userMessage) {
  // Ghost is the brain; Jarvis Lite just relays the message.
  return `${userMessage}`;
}


function processUserMessageWithDeepSeek(chatId, text, token, apiKey, model, apiUrl) {
  if (!chatHistories[chatId]) {
    chatHistories[chatId] = [];
  }
  
  const history = chatHistories[chatId];
  history.push({ role: 'user', content: text });
  if (history.length > 10) history.shift();
  
  pushChatHistory({ role: 'user', text: text });

  // La sesión unificada de OpenClaw ya conserva el contexto del lado del agente;
  // reenviar el transcript duplicaría el historial en cada turno.
  const fullPrompt = buildGhostPrompt(text);
  
  const opt = { sessionKey: UNIFIED_SESSION_KEY };
  
  openClawClient.queryGhostAgent(fullPrompt, opt, null, (err, responseText) => {
    if (err) {
      logActivity('Telegram OpenClaw error: ' + err.message);
      pushChatHistory({ role: 'bot', text: 'Error de conexión con el agente local.' });
      sendTelegramReply(chatId, 'Lo siento, hubo un problema al conectar con el agente Ghost local.', token);
      return;
    }
    
    const cleanedText = stripThinking(responseText);
    try {
      const cleaned = cleanJsonResponse(cleanedText);
      const parsed = JSON.parse(cleaned);
      
      const replyText = stripThinking(parsed.message || 'Listo.');
      pushChatHistory({ role: 'bot', text: replyText });
      sendTelegramReply(chatId, replyText, token);
      
      if (parsed.command) {
        commandQueue.push(parsed.command);
        logActivity('Command queued from Telegram: ' + JSON.stringify(parsed.command));
      }
      
      history.push({ role: 'assistant', content: cleanedText });
    } catch (e) {
      // Fallback
      logActivity('Telegram OpenClaw response is not JSON: ' + responseText);
      const replyText = stripThinking(responseText);
      pushChatHistory({ role: 'bot', text: replyText });
      sendTelegramReply(chatId, replyText, token);
      history.push({ role: 'assistant', content: cleanedText });
    }
  });
}

function isEnglish(text) {
  const englishStopwords = new Set([
    'the', 'to', 'is', 'a', 'of', 'and', 'in', 'that', 'it', 'he', 'was', 'for', 'on', 'are', 
    'as', 'with', 'his', 'they', 'i', 'at', 'be', 'this', 'have', 'from', 'or', 'one', 'had', 
    'by', 'word', 'but', 'not', 'what', 'all', 'were', 'we', 'when', 'your', 'can', 'said', 
    'there', 'use', 'an', 'each', 'which', 'she', 'do', 'how', 'their', 'if', 'will', 'up', 
    'other', 'about', 'out', 'many', 'then', 'them', 'these', 'so', 'some', 'her', 'would', 
    'make', 'like', 'him', 'into', 'time', 'has', 'look', 'two', 'more', 'write', 'go', 'see', 
    'number', 'no', 'way', 'could', 'people', 'my', 'than', 'first', 'been', 'call', 'who', 
    'its', 'now', 'find', 'should', 'would', 'could', 'about'
  ]);
  
  const spanishStopwords = new Set([
    'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'en', 'que', 'de', 'del', 
    'al', 'para', 'por', 'con', 'su', 'sus', 'se', 'lo', 'le', 'les', 'es', 'son', 'fue', 
    'eran', 'habia', 'había', 'tener', 'hacer', 'poder', 'decir', 'ver', 'ir', 'dar', 'saber', 
    'querer', 'pasar', 'deber', 'como', 'pero', 'mas', 'más', 'o', 'este', 'esta', 'estos', 
    'estas', 'todo', 'toda', 'todos', 'todas', 'yo', 'mi', 'mis', 'tu', 'tus', 'nosotros', 
    'ellos', 'ellas', 'usted', 'ustedes'
  ]);
  
  const words = text.toLowerCase().match(/[a-zñáéíóúü']+/g) || [];
  let englishCount = 0;
  let spanishCount = 0;
  
  for (const word of words) {
    if (englishStopwords.has(word)) englishCount++;
    if (spanishStopwords.has(word)) spanishCount++;
  }
  
  return englishCount > spanishCount;
}

function isReasoningParagraph(p) {
  const trimmed = p.trim();
  if (!trimmed) return true;
  
  let cleanP = trimmed.replace(/^[-*+\s]+/, '').replace(/^\d+[\s.)\-]+\s*/, '').trim();
  if (!cleanP) return true;
  
  if (/^(no_reply|no_response|waiting_for_user|no_reply\.?|no_response\.?)$/i.test(cleanP)) {
    return true;
  }
  
  const prefixes = [
    /^the user /i,
    /^this is /i,
    /^since /i,
    /^let me /i,
    /^actually/i,
    /^wait/i,
    /^key (things|facts|points|steps)/i,
    /^plan:/i,
    /^steps:/i,
    /^i'll /i,
    /^i should /i,
    /^i need /i,
    /^looking at /i,
    /^given the /i,
    /^first,/i,
    /^second,/i,
    /^third,/i,
    /^according to /i,
    /^we need /i,
    /^let's /i,
    /^i will /i,
    /^to solve this/i,
    /^my instinto/i,
    /^mi instinto/i,
    /^strategy:/i,
    // Solo aperturas claramente meta (sobre la conversación misma). Prefijos
    // como "Primero ", "Voy a ", "Esto es " o "Espera" abren respuestas
    // legítimas paso-a-paso en español y NO deben recortarse.
    /^el usuario /i,
    /^déjame /i,
    /^pensando/i,
    /^drawer /i,
    /^palace /i,
    /^mempalace /i,
    /^diary /i
  ];
  
  for (const regex of prefixes) {
    if (regex.test(cleanP)) {
      return true;
    }
  }
  
  if (isEnglish(cleanP)) {
    const metaKeywords = [
      'user', 'think', 'check', 'run', 'task', 'cron', 'gateway', 'state', 'memory',
      'palace', 'bridge', 'log', 'process', 'message', 'prompt', 'fix', 'error', 'fail',
      'test', 'save', 'note', 'logic', 'command', 'session', 'agent', 'client', 'respond',
      'reply', 'answer', 'code', 'file', 'script', 'endpoint', 'format', 'json', 'yaml',
      'xml', 'tag', 'markdown',
      // vocabulario visto en fugas reales de razonamiento del agente
      'spawn', 'subagent', 'subagents', 'sender', 'metadata', 'persona', 'greeting',
      'acknowledge', 'casual', 'decision'
    ];
    
    const words = cleanP.toLowerCase().match(/[a-zñáéíóúü']+/g) || [];
    for (const w of words) {
      if (metaKeywords.includes(w)) {
        return true;
      }
    }
  }

  return false;
}

function stripThinking(text) {
  if (typeof text !== 'string') return text;
  let cleaned = text;
  cleaned = cleaned.replace(/<think[\s\S]*?<\/think>/gi, '');
  cleaned = cleaned.replace(/<thinking[\s\S]*?<\/thinking>/gi, '');
  cleaned = cleaned.replace(/<reasoning[\s\S]*?<\/reasoning>/gi, '');
  
  const paragraphs = cleaned.split(/\n/);
  let startIndex = 0;
  let strippedAny = false;

  while (startIndex < paragraphs.length) {
    const p = paragraphs[startIndex];
    if (p.trim() === '') {
      startIndex++;
      continue;
    }

    // Una línea que empieza en minúscula o puntuación justo después de una
    // línea recortada es continuación de la misma frase de razonamiento
    // (el modelo parte frases largas en varias líneas).
    const continuesStripped = strippedAny && /^[a-záéíóúñü,;:.)\]]/.test(p.trim());
    if (continuesStripped || isReasoningParagraph(p)) {
      strippedAny = true;
      startIndex++;
    } else {
      break;
    }
  }
  
  if (startIndex > 0) {
    cleaned = paragraphs.slice(startIndex).join('\n');
  }

  let result = cleaned.trim();
  if (!result) {
    // Todo se clasificó como razonamiento: conservar la última línea con
    // contenido (la respuesta suele ir al final) antes que enmudecer.
    const lines = paragraphs.map(p => p.trim()).filter(Boolean);
    result = lines.length ? lines[lines.length - 1] : '';
  }
  return result;
}

function cleanJsonResponse(rawText) {
  let clean = rawText.trim();
  
  // Try to find markdown JSON code block first
  const codeBlockMatch = clean.match(/```json\s*([\s\S]*?)\s*```/);
  if (codeBlockMatch) {
    return codeBlockMatch[1].trim();
  }
  
  const codeBlockGeneric = clean.match(/```\s*([\s\S]*?)\s*```/);
  if (codeBlockGeneric) {
    const candidate = codeBlockGeneric[1].trim();
    if (candidate.startsWith('{') && candidate.endsWith('}')) {
      return candidate;
    }
  }

  // Otherwise, find the outermost JSON object
  const firstBrace = clean.indexOf('{');
  const lastBrace = clean.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return clean.substring(firstBrace, lastBrace + 1).trim();
  }
  
  return clean;
}

function sendTelegramReply(chatId, text, token) {
  const payload = JSON.stringify({
    chat_id: chatId,
    text: text
  });
  
  const reqOpts = {
    hostname: 'api.telegram.org',
    path: `/bot${token}/sendMessage`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  };
  
  const req = https.request(reqOpts, (res) => {
    res.on('data', () => {}); // Consume stream
  });
  
  req.on('error', (err) => {
    logActivity('Telegram reply transmission failed: ' + err.message);
  });
  
  req.write(payload);
  req.end();
}

function runDailySummaryJob() {
  logActivity('Starting daily morning summary generation...');
  
  let config = {};
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    }
  } catch (e) {
    logActivity('Error reading config file: ' + e.message);
  }
  
  const telegramToken = config.telegramToken;
  const telegramChatId = config.telegramChatId;
  
  const currentDate = new Date().toISOString().split('T')[0];
  
  // Format current browser state lists to inject into prompt
  const eventsListStr = (currentClientState.events || []).map(e => {
    return `- [${(e.type || '').toUpperCase()}] ${e.title} el ${e.date} a las ${e.time}${e.description ? ` (Agenda: ${e.description})` : ''}`;
  }).join('\n');

  const tasksListStr = (currentClientState.tasks || []).map(t => {
    return `- [${(t.priority || '').toUpperCase()}] ${t.text} (${t.completed ? 'Completada' : 'Pendiente'})`;
  }).join('\n');

  const shoppingListStr = (currentClientState.shopping || []).map(s => {
    return `- ${s.name} ($${s.price || 0}) (${s.purchased ? 'Comprado' : 'Pendiente'})`;
  }).join('\n');

  const currentMonthPrefix = currentDate.substring(0, 7);
  const currentMonthExpenses = (currentClientState.expenses || []).filter(e => e.date && e.date.startsWith(currentMonthPrefix));
  const monthlyBudget = currentClientState.monthlyBudget || 1000;
  const totalSpent = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = monthlyBudget - totalSpent;

  const systemPrompt = `You are Jarvis, a premium personal assistant.
Your task is to generate a beautiful, motivating daily morning summary (in Spanish) for the user "Darth".
The summary should be concise, professional, and structured into a few short paragraphs.

Current Date: ${currentDate}.

Current User Data:
- Calendar Events:
${eventsListStr || 'No events scheduled.'}

- Task List:
${tasksListStr || 'No tasks found.'}

- Shopping List:
${shoppingListStr || 'No items in shopping list.'}

- Expenses Tracker (Current Month: ${currentMonthPrefix}, Budget: $${monthlyBudget}, Spent: $${totalSpent}, Remaining: $${remainingBudget}):
Total spent this month is $${totalSpent} out of a budget limit of $${monthlyBudget}. You have $${remainingBudget} left.

Please write a warm, motivating morning greeting (e.g. ¡Buenos días, Darth!).
Analyze the current date and summarize today's calendar events (especially birthdays and important days), mention pending tasks (focusing on high and medium priority ones), and optionally remind them of pending shopping items if relevant. Provide a brief encouraging mention of their current monthly budget standing (e.g., how much remaining budget they have or if they are close to the limit).
End with an inspiring motivational quote or a short encouraging sentence.
Keep the entire text brief (2-3 short paragraphs, max 150-180 words) so it fits beautifully in the dashboard welcome banner and is readable on Telegram.
Do NOT use any markdown symbols like asterisks (*) or hashes (#) in the response text. Use only plain text and natural punctuation so that it can be read out loud smoothly by screen readers without pronouncing symbols.`;

  const opt = { sessionKey: UNIFIED_SESSION_KEY };

  openClawClient.queryGhostAgent(systemPrompt, opt, null, (err, responseText) => {
    if (err) {
      logActivity('OpenClaw error during daily summary: ' + err.message);
      return;
    }
    
    const cleanSummary = stripThinking(responseText).trim();
    // Cache locally
    latestDailySummary.date = currentDate;
    latestDailySummary.text = cleanSummary;
    logActivity('Daily morning summary generated successfully.');
    
    // Send to Telegram if chat ID is available
    if (telegramToken && telegramChatId) {
      sendTelegramReply(telegramChatId, cleanSummary, telegramToken);
      logActivity(`Daily morning summary sent to Telegram chat: ${telegramChatId}`);
    } else {
      logActivity('Telegram Token or Chat ID not configured. Summary not sent to Telegram.');
    }
  });
}

function checkCronJobs() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentDate = now.toISOString().split('T')[0];
  
  // Target time: 7:30 AM
  if (hours === 7 && minutes === 30) {
    if (lastCronRunDate !== currentDate) {
      lastCronRunDate = currentDate;
      logActivity(`Triggering scheduled daily morning summary job for ${currentDate} at 7:30 AM`);
      runDailySummaryJob();
    }
  }
}

// Check every 60 seconds
setInterval(checkCronJobs, 60000);

// Load configurations on startup
// Hidratar el estado durable de disco SIEMPRE (no solo cuando arranca Telegram),
// para que /api/config sirva monthlyBudget/listas reales en cualquier caso.
loadStateFromDisk();
try {
  if (fs.existsSync(CONFIG_FILE)) {
    const savedConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    if (savedConfig.telegramToken) {
      startTelegramPolling(savedConfig.telegramToken, savedConfig.apiKey, savedConfig.model, savedConfig.apiUrl);
    }
    if (savedConfig.googleAuth) {
      currentClientState.googleAuth = savedConfig.googleAuth;
    }
  }
} catch (err) {
  logActivity('Failed to auto-resume Telegram bot config: ' + err.message);
}

const server = http.createServer((req, res) => {
  // Host header guard — defeats DNS rebinding and stray LAN access.
  if (!isAllowedHost(req.headers.host)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Forbidden: host not allowed');
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  let cleanPath = parsedUrl.pathname;

  // GET /health
  if (cleanPath === '/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, status: 'live' }));
    return;
  }

  // GET /api/openclaw/status — ping en vivo al gateway de OpenClaw.
  // Confirma que el cerebro (Ghost) está accesible y reporta puerto/modelo/sesión.
  if (cleanPath === '/api/openclaw/status' && req.method === 'GET') {
    const summary = openClawClient.getOpenClawSummary(getEffectiveSessionKey());
    openClawClient.pingGateway((err, info) => {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({
        connected: !err,
        port: summary.port,
        hasToken: summary.hasToken,
        model: summary.model,
        modelId: summary.modelId,
        modelSource: summary.modelSource,
        fallbacks: summary.fallbacks,
        sessionKey: getEffectiveSessionKey(),
        error: err ? err.message : null
      }));
    });
    return;
  }

  // GET /api/config — preferencias durables NO secretas para hidratar el cliente
  // en el arranque. El servidor es la fuente de verdad de estos valores; el
  // dashboard adopta lo que aquí venga antes de empujar nada (evita que un
  // localStorage fresco pise la ciudad del clima o la sesión de Google).
  if (cleanPath === '/api/config' && req.method === 'GET') {
    let cfg = {};
    try {
      if (fs.existsSync(CONFIG_FILE)) cfg = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    } catch (e) {}
    const ga = currentClientState.googleAuth || cfg.googleAuth || {};
    const summary = openClawClient.getOpenClawSummary(getEffectiveSessionKey());
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      weatherCity: cfg.weatherCity || null,
      profileName: cfg.profileName || null,
      currency: cfg.currency || null,
      monthlyBudget: (currentClientState.monthlyBudget !== undefined ? currentClientState.monthlyBudget : cfg.monthlyBudget) || null,
      telegramActive: isPolling,
      googleConnected: !!(ga.refreshToken || ga.accessToken),
      googleEmail: ga.email || null,
      openclaw: {
        port: summary.port,
        model: summary.model,
        modelId: summary.modelId,
        modelSource: summary.modelSource,
        fallbacks: summary.fallbacks,
        sessionKey: getEffectiveSessionKey()
      },
      dataDir: DATA_DIR
    }));
    return;
  }

  // GET /api/state - cloud/local-disk state used to hydrate fresh installs
  // before the browser cache posts anything back.
  if (cleanPath === '/api/state' && req.method === 'GET') {
    const diskState = readStateFromDisk();
    if (diskState) {
      applyPersistedState(diskState);
    }
    const state = diskState || buildPersistedState(null);
    const publicState = {
      events: state.events || [],
      tasks: state.tasks || [],
      shopping: state.shopping || [],
      expenses: state.expenses || [],
      monthlyBudget: state.monthlyBudget || 1000,
      savedAt: state.savedAt || null,
      dataDir: DATA_DIR
    };
    // Legacy v1 state files never contained these modules. Omit them until the
    // v2 client uploads its local copies, so an empty fallback cannot erase
    // trips or savings that still live in the renderer's local storage.
    if (Array.isArray(state.trips)) publicState.trips = state.trips;
    if (Array.isArray(state.savings)) publicState.savings = state.savings;
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(publicState));
    return;
  }

  // For API POSTs, require explicit JSON content-type to block "simple" CSRF requests.
  if (req.method === 'POST' && cleanPath.startsWith('/api/') && !isJsonContentType(req)) {
    res.writeHead(415, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('415 Unsupported Media Type: expected application/json');
    return;
  }

  // POST /api/updates
  if (cleanPath === '/api/updates' && req.method === 'POST') {
    // Solo el dashboard puede sincronizar: esta ruta REEMPLAZA el estado y un
    // agente local curioseando con curl puede vaciarlo (visto 2026-06-12).
    if (req.headers['x-jarvis-sync'] !== 'dashboard') {
      logActivity('POST /api/updates rechazado: falta header X-Jarvis-Sync (los agentes deben usar /api/command)');
      res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Ruta exclusiva del dashboard. Para encolar acciones usa POST /api/command.' }));
      return;
    }
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const diskState = readStateFromDisk();
        if (incomingClientIsOlder(data, diskState)) {
          applyPersistedState(diskState);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({
            staleClient: true,
            telegramActive: isPolling,
            commands: [],
            dailySummary: latestDailySummary,
            googleAuth: currentClientState.googleAuth || null,
            chatHistory: chatHistory,
            cloudSavedAt: diskState.savedAt || null,
            state: {
              events: diskState.events || [],
              tasks: diskState.tasks || [],
              shopping: diskState.shopping || [],
              expenses: diskState.expenses || [],
              monthlyBudget: diskState.monthlyBudget || 1000,
              savedAt: diskState.savedAt || null,
              ...(Array.isArray(diskState.trips) ? { trips: diskState.trips } : {}),
              ...(Array.isArray(diskState.savings) ? { savings: diskState.savings } : {})
            }
          }));
          return;
        }

        if (data.events) currentClientState.events = data.events;
        if (data.tasks) currentClientState.tasks = data.tasks;
        if (data.shopping) currentClientState.shopping = data.shopping;
        if (data.trips) currentClientState.trips = data.trips;
        if (data.savings) currentClientState.savings = data.savings;
        if (data.expenses) currentClientState.expenses = data.expenses;
        if (data.monthlyBudget !== undefined) currentClientState.monthlyBudget = data.monthlyBudget;
        
        // Solo aceptar googleAuth si trae credenciales reales. Un cliente con
        // localStorage fresco manda un objeto VACÍO pero truthy {accessToken:'',
        // refreshToken:''...}; sin este guard sobrescribiría y BORRARÍA los
        // tokens persistidos en server_config.json (bug visto 2026-06-13).
        if (data.googleAuth && (data.googleAuth.accessToken || data.googleAuth.refreshToken)) {
          currentClientState.googleAuth = data.googleAuth;
          try {
            let mergedConfig = {};
            if (fs.existsSync(CONFIG_FILE)) {
              mergedConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
            }
            mergedConfig.googleAuth = data.googleAuth;
            writeJsonAtomic(CONFIG_FILE, mergedConfig);
          } catch (e) {}
        }
        
        const persistedState = saveStateToDisk();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        const responseData = {
          telegramActive: isPolling,
          commands: [...commandQueue],
          dailySummary: latestDailySummary,
          googleAuth: currentClientState.googleAuth || null,
          chatHistory: chatHistory,
          cloudSavedAt: persistedState ? persistedState.savedAt : null,
          state: persistedState || null
        };
        commandQueue.length = 0; // Clear queue
        res.end(JSON.stringify(responseData));
      } catch (err) {
        logActivity('Error parsing synchronized client updates: ' + err.message);
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Invalid JSON updates');
      }
    });
    return;
  }

  // POST /api/settings
  if (cleanPath === '/api/settings' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const { apiKey, apiUrl, model, telegramToken, weatherCity, profileName, currency, monthlyBudget } = data;
        
        // Merge with existing configuration to preserve properties like telegramChatId
        let mergedConfig = {};
        try {
          if (fs.existsSync(CONFIG_FILE)) {
            mergedConfig = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
          }
        } catch (e) {}
        
        if (apiUrl !== undefined) mergedConfig.apiUrl = apiUrl;
        if (model !== undefined) mergedConfig.model = model;
        // Secretos (apiKey, telegramToken): el dashboard NO los guarda en el
        // navegador, así que los manda en blanco en cada save. Preservar el
        // valor existente cuando llega vacío evita que el guardado del
        // dashboard borre el token y mate el polling (visto 2026-06-12).
        if (apiKey) mergedConfig.apiKey = apiKey;
        if (telegramToken) mergedConfig.telegramToken = telegramToken;
        // Solo sobrescribir la ciudad si llega un valor real. Un cliente recién
        // arrancado podría mandar '' y borrar la ciudad durable del usuario.
        if (typeof weatherCity === 'string' && weatherCity.trim()) {
          mergedConfig.weatherCity = weatherCity.trim();
        }
        if (typeof profileName === 'string' && profileName.trim()) {
          mergedConfig.profileName = profileName.trim().slice(0, 40);
        }
        if (['MXN', 'USD', 'EUR'].includes(currency)) mergedConfig.currency = currency;
        if (Number.isFinite(Number(monthlyBudget)) && Number(monthlyBudget) >= 0) {
          mergedConfig.monthlyBudget = Number(monthlyBudget);
          currentClientState.monthlyBudget = Number(monthlyBudget);
        }

        // Write to persistent file
        writeJsonAtomic(CONFIG_FILE, mergedConfig);

        // Decidir polling por el token EFECTIVO (ya fusionado), no por el del body.
        if (mergedConfig.telegramToken) {
          startTelegramPolling(mergedConfig.telegramToken, mergedConfig.apiKey, mergedConfig.model, mergedConfig.apiUrl);
        } else {
          stopTelegramPolling();
        }
        
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
          success: true,
          telegramActive: isPolling,
          // Return only renderer-safe preferences. Secrets stay server-side.
          config: {
            apiUrl: mergedConfig.apiUrl || '',
            model: mergedConfig.model || '',
            weatherCity: mergedConfig.weatherCity || '',
            profileName: mergedConfig.profileName || '',
            currency: mergedConfig.currency || 'MXN',
            monthlyBudget: mergedConfig.monthlyBudget || 0
          }
        }));
      } catch (err) {
        logActivity('Error updating settings endpoint: ' + err.message);
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Error de formato en settings');
      }
    });
    return;
  }

  // GET /api/debug-state
  if (cleanPath === '/api/debug-state' && req.method === 'GET') {
    // googleAuth lleva access/refresh tokens — no exponerlos en un GET sin auth.
    const { googleAuth, ...publicState } = currentClientState;
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(publicState, null, 2));
    return;
  }

  // POST /api/command — vía directa para agentes locales (Ghost): valida y
  // encola una acción de dashboard sin tocar el estado del server. El
  // dashboard la ejecuta al consumir la cola en su siguiente poll.
  if (cleanPath === '/api/command' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const VALID_ACTIONS = ['add_task', 'add_event', 'add_shopping', 'add_trip', 'add_savings', 'deposit_savings', 'add_expense'];
        if (!data || !VALID_ACTIONS.includes(data.action) || typeof data.data !== 'object' || data.data === null) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({
            error: 'Formato: {"action": <action>, "data": {...}}',
            validActions: VALID_ACTIONS
          }));
          return;
        }
        commandQueue.push({ action: data.action, data: data.data });
        logActivity('Command queued via /api/command: ' + JSON.stringify({ action: data.action, data: data.data }));
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
          queued: true,
          pending: commandQueue.length,
          note: 'Se ejecutará cuando el dashboard esté abierto (poll cada 4s).'
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Invalid JSON');
      }
    });
    return;
  }

  // POST /api/chat
  if (cleanPath === '/api/chat' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const { message: prompt } = data;
        
        if (!prompt) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Missing prompt message' }));
          return;
        }
        
        logActivity('Web Chat prompt: ' + prompt);
        pushChatHistory({ role: 'user', text: prompt });
        
        // Forward the raw user message directly to the agent
        const statePrompt = buildGhostPrompt(prompt);
        
        const opt = { sessionKey: UNIFIED_SESSION_KEY };
        
        let chatResponded = false;
        const chatTimeout = setTimeout(() => {
          if (chatResponded) return;
          chatResponded = true;
          logActivity('Web Chat timeout: Ghost did not respond in time');
          pushChatHistory({ role: 'bot', text: 'Ghost está tardando demasiado. Intenta de nuevo.' });
          res.writeHead(504, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ error: 'Gateway timeout', message: 'Ghost está tardando demasiado. Intenta de nuevo.' }));
        }, 120000); // 2 minute timeout

        openClawClient.queryGhostAgent(statePrompt, opt, null, (err, responseText) => {
          if (chatResponded) return;
          clearTimeout(chatTimeout);
          chatResponded = true;
          if (err) {
            logActivity('Error in queryGhostAgent: ' + err.message);
            pushChatHistory({ role: 'bot', text: 'Error de conexión con el agente local.' });
            res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ error: err.message }));
            return;
          }
          
          const cleanedText = stripThinking(responseText);
          try {
            const cleaned = cleanJsonResponse(cleanedText);
            const parsed = JSON.parse(cleaned);
            
            if (parsed.command) {
              commandQueue.push(parsed.command);
              logActivity('Command queued from Web Chat: ' + JSON.stringify(parsed.command));
            }
            
            const reply = stripThinking(parsed.message || 'Listo.');
            pushChatHistory({ role: 'bot', text: reply });

            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({
              message: reply,
              command: parsed.command || null
            }));
          } catch (e) {
            // Fallback to plain text response
            logActivity('OpenClaw response is not JSON or parsing failed, returning raw response: ' + responseText);
            const replyText = stripThinking(responseText);
            pushChatHistory({ role: 'bot', text: replyText });
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({
              message: replyText,
              command: null
            }));
          }
        });
      } catch (err) {
        logActivity('Error in POST /api/chat: ' + err.message);
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Invalid request format');
      }
    });
    return;
  }

  // GET /api/trigger-cron
  if (cleanPath === '/api/trigger-cron' && req.method === 'GET') {
    logActivity('Manual trigger of daily morning summary requested via API.');
    runDailySummaryJob();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ success: true, message: 'Daily summary job triggered. Check logs and Telegram.' }));
    return;
  }

  // POST /api/google/refresh
  if (cleanPath === '/api/google/refresh' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const refreshToken = data.refresh_token;
        if (!refreshToken) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Missing refresh token' }));
          return;
        }

        const postData = new URLSearchParams({
          client_id: GCAL_CLIENT_ID,
          client_secret: GCAL_CLIENT_SECRET,
          refresh_token: refreshToken,
          grant_type: 'refresh_token'
        }).toString();

        const requestOptions = {
          hostname: 'oauth2.googleapis.com',
          path: '/token',
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Content-Length': Buffer.byteLength(postData)
          }
        };

        const tokenRequest = https.request(requestOptions, (tokenResponse) => {
          let rawData = '';
          tokenResponse.on('data', (chunk) => { rawData += chunk; });
          tokenResponse.on('end', () => {
            try {
              const parsedData = JSON.parse(rawData);
              if (parsedData.access_token) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                  access_token: parsedData.access_token,
                  expires_in: parsedData.expires_in || 3600,
                  refresh_token: parsedData.refresh_token || null
                }));
              } else {
                console.error('Refresh token request failed:', parsedData);
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(parsedData));
              }
            } catch (e) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Failed parsing response' }));
            }
          });
        });

        tokenRequest.on('error', (e) => {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Network error to Google' }));
        });

        tokenRequest.write(postData);
        tokenRequest.end();

      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid payload' }));
      }
    });
    return;
  }

  // 1. Intercept OAuth Redirect Code Exchange (only on the redirect URI path).
  if (cleanPath === '/' && parsedUrl.query && parsedUrl.query.code) {
    if (!GCAL_CLIENT_ID || !GCAL_CLIENT_SECRET) {
      logActivity('OAuth callback hit but googleOAuth credentials are not configured.');
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Google OAuth no está configurado. Agrega googleOAuth.clientId y googleOAuth.clientSecret a server_config.json.');
      return;
    }
    const code = parsedUrl.query.code;
    
    // Prepare url-encoded parameters for Google Token API
    const postData = new URLSearchParams({
      code: code,
      client_id: GCAL_CLIENT_ID,
      client_secret: GCAL_CLIENT_SECRET,
      redirect_uri: GCAL_REDIRECT_URI,
      grant_type: 'authorization_code'
    }).toString();

    const requestOptions = {
      hostname: 'oauth2.googleapis.com',
      path: '/token',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const tokenRequest = https.request(requestOptions, (tokenResponse) => {
      let rawData = '';
      tokenResponse.on('data', (chunk) => { rawData += chunk; });
      tokenResponse.on('end', () => {
        try {
          const parsedData = JSON.parse(rawData);
          if (parsedData.access_token) {
            // Redirect back to main page, passing the tokens in URL Hash
            let hashRedirect = `/index.html#access_token=${parsedData.access_token}&expires_in=${parsedData.expires_in || 3600}`;
            if (parsedData.refresh_token) {
              hashRedirect += `&refresh_token=${parsedData.refresh_token}`;
            }
            res.writeHead(302, { 'Location': hashRedirect });
            res.end();
          } else {
            console.error('No access token returned from Google:', parsedData);
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Error: No se recibió token de acceso de Google. Revisa consola.');
          }
        } catch (e) {
          console.error('Error parsing token response:', e);
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Error al procesar la autenticación de Google');
        }
      });
    });

    tokenRequest.on('error', (e) => {
      console.error('Request to Google token endpoint failed:', e);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Error de red al conectar con Google Token API');
    });

    tokenRequest.write(postData);
    tokenRequest.end();
    return;
  }

  // 2. Standard Static File Serving
  if (cleanPath === '/' || cleanPath === '') {
    cleanPath = '/index.html';
  }

  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', 'Allow': 'GET, HEAD' });
    res.end('405 Method Not Allowed');
    return;
  }

  const filePath = path.resolve(path.join(__dirname, cleanPath));
  const rootDir = path.resolve(__dirname) + path.sep;

  // Security: prevent path traversal attacks (require trailing separator match).
  if (!filePath.startsWith(rootDir)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Forbidden: Acceso no autorizado');
    return;
  }

  // Strict allowlist: the web UI only needs these six assets. Everything else
  // (state, config, source server, logs, installers) remains private by default.
  const publicName = cleanPath.replace(/^\/+/, '').toLowerCase();
  if (!PUBLIC_FILES.has(publicName)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Forbidden: archivo restringido');
    return;
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found: El archivo no existe');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`500 Internal Error: ${error.code}`);
      }
    } else {
      res.writeHead(200, { 
        'Content-Type': contentType,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      });
      res.end(content, 'utf-8');
    }
  });
});

loadGoogleOAuthFromConfig();

function processChunkForStreamingMessage(chunk, state) {
  if (state.inThinking === undefined) state.inThinking = false;
  if (state.jsonStarted === undefined) state.jsonStarted = false;
  if (state.foundMessage === undefined) state.foundMessage = false;
  if (state.inMessageString === undefined) state.inMessageString = false;
  if (state.escaped === undefined) state.escaped = false;
  if (state.streamBuffer === undefined) state.streamBuffer = '';
  if (state.cleanBuffer === undefined) state.cleanBuffer = '';
  
  state.streamBuffer += chunk;
  
  while (state.streamBuffer.length > 0) {
    if (!state.inThinking) {
      const match = state.streamBuffer.match(/<(think|thinking|reasoning)(?:\s|>)/i);
      if (match) {
        state.cleanBuffer += state.streamBuffer.substring(0, match.index);
        state.inThinking = true;
        state.streamBuffer = state.streamBuffer.substring(match.index + match[0].length);
      } else {
        const lastLessThan = state.streamBuffer.lastIndexOf('<');
        if (lastLessThan !== -1 && lastLessThan >= state.streamBuffer.length - 12) {
          const partial = state.streamBuffer.substring(lastLessThan);
          if ('<think'.startsWith(partial) || '<thinking'.startsWith(partial) || '<reasoning'.startsWith(partial)) {
            state.cleanBuffer += state.streamBuffer.substring(0, lastLessThan);
            state.streamBuffer = state.streamBuffer.substring(lastLessThan);
            break;
          }
        }
        state.cleanBuffer += state.streamBuffer;
        state.streamBuffer = '';
      }
    } else {
      const match = state.streamBuffer.match(/<\/(think|thinking|reasoning)>/i);
      if (match) {
        state.inThinking = false;
        state.streamBuffer = state.streamBuffer.substring(match.index + match[0].length);
      } else {
        const lastLessThan = state.streamBuffer.lastIndexOf('<');
        if (lastLessThan !== -1 && lastLessThan >= state.streamBuffer.length - 13) {
          const partial = state.streamBuffer.substring(lastLessThan);
          if ('</think>'.startsWith(partial) || '</thinking>'.startsWith(partial) || '</reasoning>'.startsWith(partial)) {
            state.streamBuffer = state.streamBuffer.substring(lastLessThan);
            break;
          }
        }
        state.streamBuffer = '';
        break;
      }
    }
  }
  
  if (!state.jsonStarted) {
    const firstBrace = state.cleanBuffer.indexOf('{');
    if (firstBrace !== -1) {
      state.jsonStarted = true;
      state.cleanBuffer = state.cleanBuffer.substring(firstBrace);
    } else {
      if (state.cleanBuffer.length > 500) {
        state.cleanBuffer = '';
      }
      return '';
    }
  }
  
  if (state.jsonStarted && !state.foundMessage) {
    const match = state.cleanBuffer.match(/"message"\s*:\s*"/);
    if (match) {
      state.foundMessage = true;
      state.inMessageString = true;
      const startIndex = match.index + match[0].length;
      state.cleanBuffer = state.cleanBuffer.substring(startIndex);
    } else {
      if (state.cleanBuffer.length > 500) {
        state.cleanBuffer = '';
      }
      return '';
    }
  }
  
  if (state.inMessageString) {
    let result = '';
    let i = 0;
    for (; i < state.cleanBuffer.length; i++) {
      const char = state.cleanBuffer[i];
      if (state.escaped) {
        result += char;
        state.escaped = false;
      } else if (char === '\\') {
        state.escaped = true;
      } else if (char === '"') {
        state.inMessageString = false;
        break;
      } else {
        result += char;
      }
    }
    state.cleanBuffer = state.cleanBuffer.substring(i);
    return result;
  }
  
  return '';
}

const wss = new WebSocket.Server({ noServer: true });

server.on('upgrade', (request, socket, head) => {
  // Misma frontera de confianza que las rutas HTTP: Host local obligatorio y
  // sin Origins de navegador (los clientes nativos no mandan Origin; una
  // página web sí, y podría inyectar chat.send al agente).
  const origin = (request.headers.origin || '').replace(/^https?:\/\//i, '').toLowerCase();
  const originAllowed = !origin || ALLOWED_HOSTS.has(origin);
  if (!isAllowedHost(request.headers.host) || !originAllowed) {
    logActivity('WS upgrade rechazado (host=' + (request.headers.host || '?') + ', origin=' + (request.headers.origin || 'n/a') + ')');
    socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
    socket.destroy();
    return;
  }
  wss.handleUpgrade(request, socket, head, (ws) => {
    wss.emit('connection', ws, request);
  });
});

wss.on('connection', (ws, request) => {
  logActivity('Ghost Jarvis voice client connected to Jarvis Lite gateway!');
  let connectReqId = '';
  
  // Immediately send connect challenge
  ws.send(JSON.stringify({ event: 'connect.challenge', payload: { nonce: 'nonce-jarvis-lite' } }));
  
  ws.on('message', (messageText) => {
    let msg;
    try {
      msg = JSON.parse(messageText);
    } catch (e) {
      return;
    }
    
    if (msg.method === 'connect') {
      connectReqId = msg.id;
      ws.send(JSON.stringify({ type: 'res', id: connectReqId, ok: true }));
    } 
    
    else if (msg.method === 'chat.send') {
      ws.send(JSON.stringify({ type: 'res', id: msg.id, ok: true }));
      
      const prompt = msg.params.message;
      const sessionKey = msg.params.sessionKey;
      const idempotencyKey = msg.params.idempotencyKey || msg.id;
      
      logActivity('Voice prompt received: ' + prompt);
      pushChatHistory({ role: 'user', text: prompt });
      
      const statePrompt = buildGhostPrompt(prompt);
      const opt = { sessionKey: UNIFIED_SESSION_KEY };
      
      let state = {
        started: false,
        isJson: false,
        foundMessage: false,
        inMessageString: false,
        buffer: '',
        escaped: false
      };
      
      openClawClient.queryGhostAgent(statePrompt, opt, 
        (delta) => {
          const cleanSpeechDelta = processChunkForStreamingMessage(delta, state);
          if (cleanSpeechDelta) {
            ws.send(JSON.stringify({
              type: 'event',
              event: 'chat',
              payload: {
                sessionKey: sessionKey,
                state: 'delta',
                runId: idempotencyKey,
                message: {
                  content: [{ type: 'text', text: cleanSpeechDelta }]
                }
              }
            }));
          }
        },
        (err, finalRawText) => {
          if (err) {
            logActivity('Voice query OpenClaw error: ' + err.message);
            pushChatHistory({ role: 'bot', text: 'Error de conexión con el agente local.' });
            ws.send(JSON.stringify({
              type: 'event',
              event: 'chat',
              payload: {
                sessionKey: sessionKey,
                state: 'error',
                runId: idempotencyKey,
                error: err.message
              }
            }));
            return;
          }
          
          const cleanedText = stripThinking(finalRawText);
          try {
            const cleaned = cleanJsonResponse(cleanedText);
            const parsed = JSON.parse(cleaned);
            
            if (parsed.command) {
              commandQueue.push(parsed.command);
              logActivity('Command queued from Voice: ' + JSON.stringify(parsed.command));
            }
            
            const speechText = stripThinking(parsed.message || 'Listo.');
            pushChatHistory({ role: 'bot', text: speechText });

            ws.send(JSON.stringify({
              type: 'event',
              event: 'chat',
              payload: {
                sessionKey: sessionKey,
                state: 'final',
                runId: idempotencyKey,
                message: {
                  content: [{ type: 'text', text: speechText }]
                }
              }
            }));
          } catch (e) {
            // Fallback
            logActivity('Voice OpenClaw response not JSON, returning raw: ' + finalRawText);
            const speechText = stripThinking(finalRawText);
            pushChatHistory({ role: 'bot', text: speechText });
            ws.send(JSON.stringify({
              type: 'event',
              event: 'chat',
              payload: {
                sessionKey: sessionKey,
                state: 'final',
                runId: idempotencyKey,
                message: {
                  content: [{ type: 'text', text: speechText }]
                }
              }
            }));
          }
        }
      );
    }
  });
});

server.listen(PORT, BIND_HOST, () => {
  logActivity(`Server running at http://${BIND_HOST}:${PORT}/`);
  if (!GCAL_CLIENT_ID || !GCAL_CLIENT_SECRET) {
    logActivity('NOTE: googleOAuth credentials missing in server_config.json — Google Calendar sync will be disabled until set.');
  }
});
