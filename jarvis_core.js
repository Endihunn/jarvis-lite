(function attachJarvisCore(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.JarvisCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createJarvisCore() {
  'use strict';

  const COLLECTIONS = ['tasks', 'events', 'shopping', 'trips', 'savings', 'expenses'];

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function localDateKey(value) {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  }

  function taskDueStatus(task, nowValue) {
    if (!task || !task.dueDate || task.completed) return 'none';
    const today = localDateKey(nowValue || new Date());
    const tomorrow = new Date((nowValue || new Date()).getTime());
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowKey = localDateKey(tomorrow);
    if (task.dueDate < today) return 'overdue';
    if (task.dueDate === today) return 'today';
    if (task.dueDate === tomorrowKey) return 'tomorrow';
    return 'upcoming';
  }

  function currentWeatherLabel(codeValue, isDayValue, langValue) {
    const code = Number(codeValue);
    const en = langValue === 'en';
    const isNight = isDayValue === false || Number(isDayValue) === 0;
    const labels = {
      0:  { es: isNight ? 'Despejado' : 'Soleado', en: isNight ? 'Clear' : 'Sunny' },
      1:  { es: 'Mayormente despejado', en: 'Mainly clear' },
      2:  { es: 'Parcialmente nublado', en: 'Partly cloudy' },
      3:  { es: 'Nublado', en: 'Overcast' },
      45: { es: 'Neblina', en: 'Foggy' },
      48: { es: 'Niebla escarchada', en: 'Depositing rime fog' },
      51: { es: 'Llovizna ligera', en: 'Light drizzle' },
      53: { es: 'Llovizna moderada', en: 'Moderate drizzle' },
      55: { es: 'Llovizna densa', en: 'Dense drizzle' },
      56: { es: 'Llovizna helada ligera', en: 'Light freezing drizzle' },
      57: { es: 'Llovizna helada intensa', en: 'Dense freezing drizzle' },
      61: { es: 'Lluvia ligera', en: 'Light rain' },
      63: { es: 'Lluvia moderada', en: 'Moderate rain' },
      65: { es: 'Lluvia fuerte', en: 'Heavy rain' },
      66: { es: 'Lluvia helada ligera', en: 'Light freezing rain' },
      67: { es: 'Lluvia helada fuerte', en: 'Heavy freezing rain' },
      71: { es: 'Nieve ligera', en: 'Light snow' },
      73: { es: 'Nieve moderada', en: 'Moderate snow' },
      75: { es: 'Nieve fuerte', en: 'Heavy snow' },
      77: { es: 'Granizo fino', en: 'Snow grains' },
      80: { es: 'Chubascos ligeros', en: 'Slight rain showers' },
      81: { es: 'Chubascos moderados', en: 'Moderate rain showers' },
      82: { es: 'Chubascos violentos', en: 'Violent rain showers' },
      85: { es: 'Chubascos de nieve ligeros', en: 'Slight snow showers' },
      86: { es: 'Chubascos de nieve fuertes', en: 'Heavy snow showers' },
      95: { es: 'Tormenta eléctrica', en: 'Thunderstorm' },
      96: { es: 'Tormenta con granizo ligero', en: 'Thunderstorm with slight hail' },
      99: { es: 'Tormenta con granizo fuerte', en: 'Thunderstorm with heavy hail' }
    };
    const fallback = { es: 'Condición no disponible', en: 'Condition unavailable' };
    const value = labels[code] || fallback;
    return en ? value.en : value.es;
  }

  function relativeDueLabel(task, nowValue, lang) {
    const status = taskDueStatus(task, nowValue);
    const en = lang === 'en';
    if (status === 'overdue') return en ? 'Overdue' : 'Vencida';
    if (status === 'today') return en ? 'Today' : 'Hoy';
    if (status === 'tomorrow') return en ? 'Tomorrow' : 'Mañana';
    if (status === 'upcoming') {
      const date = new Date(task.dueDate + 'T00:00:00');
      return date.toLocaleDateString(en ? 'en-US' : 'es-MX', { day: 'numeric', month: 'short' });
    }
    return '';
  }

  function buildSearchIndex(state, lang) {
    const en = lang === 'en';
    const rows = [];
    const push = (row, extra) => rows.push({
      ...row,
      searchText: normalizeText([row.title, row.subtitle, extra].filter(Boolean).join(' '))
    });

    (state.tasks || []).forEach(item => push({
      type: 'task', id: item.id, view: 'todo', title: item.text,
      subtitle: `${en ? 'Task' : 'Tarea'} · ${item.category || ''}${item.dueDate ? ' · ' + relativeDueLabel(item, new Date(), lang) : ''}`,
      completed: !!item.completed
    }, `${item.priority || ''} ${item.dueDate || ''}`));

    (state.events || []).forEach(item => push({
      type: 'event', id: item.id, view: 'calendar', title: item.title,
      subtitle: `${en ? 'Event' : 'Evento'} · ${item.date || ''}${item.time ? ' · ' + item.time : ''}`
    }, `${item.description || ''} ${item.type || ''}`));

    (state.shopping || []).forEach(item => push({
      type: 'shopping', id: item.id, view: 'shopping', title: item.name,
      subtitle: `${en ? 'Shopping' : 'Compra'} · ${item.category || ''}`,
      completed: !!item.purchased
    }, item.price));

    (state.trips || []).forEach(item => push({
      type: 'trip', id: item.id, view: 'travel', title: item.dest,
      subtitle: `${en ? 'Trip' : 'Viaje'} · ${item.startDate || ''}`
    }, `${item.transport || ''} ${item.hotel || ''}`));

    (state.savings || []).forEach(item => push({
      type: 'savings', id: item.id, view: 'savings', title: item.name,
      subtitle: `${en ? 'Savings goal' : 'Meta de ahorro'} · ${Number(item.current) || 0}/${Number(item.target) || 0}`
    }, `${item.current || ''} ${item.target || ''}`));

    (state.expenses || []).forEach(item => push({
      type: 'expense', id: item.id, view: 'expenses', title: item.description,
      subtitle: `${en ? 'Expense' : 'Gasto'} · ${item.date || ''} · ${Number(item.amount) || 0}`
    }, `${item.category || ''} ${item.method || ''}`));

    return rows;
  }

  function searchState(state, query, options) {
    const opts = options || {};
    const q = normalizeText(query);
    if (!q) return [];
    return buildSearchIndex(state || {}, opts.lang)
      .map(item => {
        const title = normalizeText(item.title);
        const score = title === q ? 100 : title.startsWith(q) ? 70 : title.includes(q) ? 50 : item.searchText.includes(q) ? 20 : 0;
        return { ...item, score };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score || String(a.title).localeCompare(String(b.title)))
      .slice(0, opts.limit || 8);
  }

  function eventTime(event) {
    if (!event || !event.date) return Number.POSITIVE_INFINITY;
    const value = new Date(`${event.date}T${event.time || '23:59'}:00`).getTime();
    return Number.isFinite(value) ? value : Number.POSITIVE_INFINITY;
  }

  function agendaItem(item, kind, meta, tone) {
    return {
      id: item && item.id,
      kind,
      title: item ? (item.text || item.title || item.name) : '',
      meta,
      tone: tone || 'normal',
      view: kind === 'task' ? 'todo' : kind === 'event' ? 'calendar' : kind === 'shopping' ? 'shopping' : 'dashboard'
    };
  }

  function buildAgendaStrip(state, nowValue, lang) {
    const now = nowValue instanceof Date ? nowValue : new Date(nowValue || Date.now());
    const nowMs = now.getTime();
    const today = localDateKey(now);
    const en = lang === 'en';
    const pendingTasks = (state.tasks || []).filter(item => !item.completed);
    const priority = { high: 3, medium: 2, low: 1 };
    const sortTasks = (a, b) => {
      const dueA = a.dueDate || '9999-12-31';
      const dueB = b.dueDate || '9999-12-31';
      return dueA.localeCompare(dueB) || (priority[b.priority] || 0) - (priority[a.priority] || 0);
    };
    const overdue = pendingTasks.filter(item => item.dueDate && item.dueDate < today).sort(sortTasks);
    const dueToday = pendingTasks.filter(item => item.dueDate === today).sort(sortTasks);
    const highPriority = pendingTasks.filter(item => item.priority === 'high').sort(sortTasks);
    const futureEvents = (state.events || [])
      .filter(item => eventTime(item) >= nowMs - 60 * 60 * 1000)
      .sort((a, b) => eventTime(a) - eventTime(b));

    let nowItem;
    if (overdue[0]) nowItem = agendaItem(overdue[0], 'task', en ? 'Overdue task' : 'Tarea vencida', 'alert');
    else if (dueToday[0]) nowItem = agendaItem(dueToday[0], 'task', en ? 'Due today' : 'Vence hoy', 'signal');
    else if (futureEvents[0] && eventTime(futureEvents[0]) <= nowMs + 2 * 60 * 60 * 1000) {
      nowItem = agendaItem(futureEvents[0], 'event', futureEvents[0].time || (en ? 'Today' : 'Hoy'), 'signal');
    } else if (highPriority[0]) nowItem = agendaItem(highPriority[0], 'task', en ? 'High priority' : 'Alta prioridad');
    else nowItem = { kind: 'empty', title: en ? 'No urgent actions' : 'Sin urgencias', meta: en ? 'Your deck is clear' : 'Tu tablero está despejado', tone: 'quiet', view: 'dashboard' };

    const usedIds = new Set(nowItem.id ? [nowItem.id] : []);
    const nextEvent = futureEvents.find(item => !usedIds.has(item.id));
    let nextItem;
    if (nextEvent) {
      const formatted = new Date(nextEvent.date + 'T00:00:00').toLocaleDateString(en ? 'en-US' : 'es-MX', { day: 'numeric', month: 'short' });
      nextItem = agendaItem(nextEvent, 'event', `${formatted}${nextEvent.time ? ' · ' + nextEvent.time : ''}`);
      usedIds.add(nextEvent.id);
    } else {
      const nextTask = pendingTasks.sort(sortTasks).find(item => !usedIds.has(item.id));
      nextItem = nextTask
        ? agendaItem(nextTask, 'task', relativeDueLabel(nextTask, now, lang) || (en ? 'Pending' : 'Pendiente'))
        : { kind: 'empty', title: en ? 'Plan the next move' : 'Planea el siguiente paso', meta: en ? 'Press Ctrl+K' : 'Pulsa Ctrl+K', tone: 'quiet', view: 'todo' };
    }

    const laterEvent = futureEvents.find(item => !usedIds.has(item.id));
    let laterItem;
    if (laterEvent) {
      const formatted = new Date(laterEvent.date + 'T00:00:00').toLocaleDateString(en ? 'en-US' : 'es-MX', { day: 'numeric', month: 'short' });
      laterItem = agendaItem(laterEvent, 'event', `${formatted}${laterEvent.time ? ' · ' + laterEvent.time : ''}`);
    } else {
      const pendingShopping = (state.shopping || []).filter(item => !item.purchased);
      laterItem = pendingShopping.length
        ? { kind: 'shopping', title: en ? `${pendingShopping.length} shopping items` : `${pendingShopping.length} artículos por comprar`, meta: en ? 'Shopping list' : 'Lista de compras', tone: 'quiet', view: 'shopping' }
        : { kind: 'empty', title: en ? 'Open horizon' : 'Horizonte libre', meta: en ? 'Nothing else scheduled' : 'Nada más programado', tone: 'quiet', view: 'calendar' };
    }

    return [nowItem, nextItem, laterItem];
  }

  function sanitizeStateForBackup(state) {
    const safe = deepClone(state || {});
    safe.settings = safe.settings || {};
    delete safe.settings.apiKey;
    delete safe.settings.telegramToken;
    safe.googleAuth = safe.googleAuth && safe.googleAuth.email
      ? { email: safe.googleAuth.email, reconnectRequired: true }
      : {};
    delete safe.weatherCache;
    Object.keys(safe).filter(key => key.startsWith('_')).forEach(key => delete safe[key]);
    return safe;
  }

  function createBackup(state, exportedAt) {
    return {
      app: 'Jarvis Lite',
      schemaVersion: 2,
      exportedAt: exportedAt || new Date().toISOString(),
      state: sanitizeStateForBackup(state)
    };
  }

  function extractBackupState(payload) {
    const source = payload && payload.state ? payload.state : payload;
    if (!source || typeof source !== 'object') throw new Error('El archivo no contiene un estado válido.');
    const hasCollection = COLLECTIONS.some(key => Array.isArray(source[key]));
    if (!hasCollection) throw new Error('El archivo no contiene colecciones reconocibles de Jarvis Lite.');
    return sanitizeStateForBackup(source);
  }

  function mergeById(current, imported) {
    const base = Array.isArray(current) ? deepClone(current) : [];
    const seen = new Set(base.map(item => item && item.id).filter(Boolean));
    (Array.isArray(imported) ? imported : []).forEach(item => {
      if (!item || (item.id && seen.has(item.id))) return;
      base.push(deepClone(item));
      if (item.id) seen.add(item.id);
    });
    return base;
  }

  function mergeImportedState(current, imported) {
    const result = deepClone(current || {});
    COLLECTIONS.forEach(key => { result[key] = mergeById(result[key], imported && imported[key]); });
    result.settings = { ...((imported && imported.settings) || {}), ...(result.settings || {}) };
    delete result.settings.apiKey;
    delete result.settings.telegramToken;
    return result;
  }

  return {
    COLLECTIONS,
    normalizeText,
    localDateKey,
    taskDueStatus,
    currentWeatherLabel,
    relativeDueLabel,
    buildSearchIndex,
    searchState,
    buildAgendaStrip,
    createBackup,
    extractBackupState,
    mergeImportedState
  };
});
