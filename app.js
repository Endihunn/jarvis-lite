/* ==========================================
   TRANSLATIONS DICTIONARY (i18n)
   ========================================== */
const TRANSLATIONS = {
  es: {
    nav_dashboard: "Dashboard",
    nav_tasks: "Tareas",
    nav_calendar: "Calendario",
    nav_shopping: "Compras",
    nav_travel: "Viajes",
    nav_savings: "Ahorros",
    nav_settings: "Configuración",
    
    dash_welcome_title: "Tu día, en una sola pasada",
    dash_welcome_desc: "Analizando tareas, agenda y presupuesto…",
    stat_tasks: "Tareas",
    stat_events: "Eventos",
    stat_savings: "Ahorros",
    widget_urgent_tasks: "Tareas Urgentes",
    widget_next_event: "Próximos Eventos",
    weather_header: "Monitoreo de Clima",
    
    todo_title: "Lista de Tareas",
    todo_subtitle: "Organiza tus actividades diarias y define prioridades",
    todo_placeholder: "Escribe una nueva tarea...",
    todo_prio_high: "Alta Prioridad",
    todo_prio_med: "Media Prioridad",
    todo_prio_low: "Baja Prioridad",
    cat_work: "💼 Trabajo",
    cat_personal: "👤 Personal",
    cat_shopping: "🛒 Compras",
    cat_travel: "✈️ Viajes",
    todo_btn_add: "Añadir",
    
    filter_all: "Todas",
    filter_pending: "Pendientes",
    filter_completed: "Completadas",
    filter_high: "Alta",
    filter_medium: "Media",
    filter_low: "Baja",
    
    cal_title: "Calendario y Eventos",
    cal_subtitle: "Visualiza tus compromisos, recordatorios y eventos planificados",
    cal_heading_new: "Nuevo Evento",
    cal_placeholder_name: "Nombre del evento...",
    cal_placeholder_desc: "Descripción / Agenda...",
    cal_type_event: "🎉 Evento",
    cal_type_travel: "✈️ Viaje",
    cal_type_reminder: "⏰ Recordatorio",
    cal_type_birthday: "🎂 Cumpleaños",
    cal_type_important: "⭐ Día Importante",
    cal_btn_save: "Guardar Evento",
    cal_heading_month: "Eventos de este Mes",
    
    shop_title: "Lista de Compras",
    shop_subtitle: "Lleva un registro de los artículos que necesitas comprar",
    shop_budget: "Presupuesto Estimado",
    shop_clear: "Limpiar Comprados",
    shop_placeholder_name: "¿Qué necesitas comprar?",
    shop_placeholder_price: "Precio est.",
    shop_cat_grocery: "🛒 Despensa",
    shop_cat_tech: "💻 Tecnología",
    shop_cat_clothes: "👕 Ropa",
    shop_cat_home: "🏠 Hogar",
    
    travel_title: "Recordatorio de Viajes",
    travel_subtitle: "Planifica tus aventuras, transportes y listas de equipaje",
    travel_heading_new: "Planificar Nuevo Viaje",
    travel_lbl_dest: "Destino",
    travel_lbl_start: "Fecha de Salida",
    travel_lbl_transport: "Transporte / Vuelo",
    travel_lbl_hotel: "Alojamiento",
    travel_btn_create: "Crear Viaje",
    
    savings_title: "Plan de Ahorros",
    savings_subtitle: "Define tus metas financieras y monitorea tu progreso constantemente",
    savings_heading_new: "Nueva Meta de Ahorro",
    savings_placeholder_name: "¿Para qué estás ahorrando? (ej. Laptop nueva, Europa)",
    savings_placeholder_target: "Monto objetivo ($)",
    savings_placeholder_initial: "Ahorro inicial ($)",
    savings_btn_create: "Establecer Meta",
    
    settings_title: "Configuración",
    settings_subtitle: "Personaliza tu consola, integraciones y protección de datos",
    settings_lang: "Idioma del Sistema",
    settings_lang_sub: "Elige el idioma global para etiquetas e inputs del asistente",
    settings_theme: "Tema Visual",
    settings_theme_sub: "Cambia el estilo visual, brillos y gradientes del fondo",
    settings_motion: "Movimiento visual",
    settings_motion_sub: "Controla la intensidad de fondos, clima y transiciones",
    motion_opt_cinematic: "Cinemático",
    motion_opt_subtle: "Sutil",
    motion_opt_system: "Seguir Windows",
    motion_opt_off: "Sin movimiento",
    settings_apikey: "DeepSeek API Key (legacy)",
    settings_apikey_sub: "Ya NO es necesaria: el asistente corre por OpenClaw/Ghost. Solo como fallback directo opcional",
    settings_model: "Modelo DeepSeek (legacy)",
    settings_model_sub: "Solo aplica al fallback directo a DeepSeek; el chat real usa el modelo del gateway OpenClaw",
    settings_url: "API URL Base (legacy)",
    settings_url_sub: "URL base del endpoint DeepSeek directo (legacy). El chat normal no la usa",
    settings_save_btn: "Guardar Cambios",
    settings_gcal: "Sincronizar Google Calendar",
    settings_gcal_sub: "Vincula tus actividades bidireccionalmente con tu cuenta primaria de Google Calendar",
    settings_gcal_connect_btn: "Conectar con Google",
    settings_gcal_sync_btn: "Sincronizar Ahora",
    settings_gcal_disconnect_btn: "Desconectar",
    settings_telegram: "Conectividad de Telegram",
    settings_telegram_sub: "Token de Telegram Bot para interactuar con Jarvis. Créalo en Telegram con @BotFather",
    
    theme_opt_stark: "Private Ops (J.A.R.V.I.S.)",
    theme_opt_default: "Glass Violeta",
    theme_opt_ocean: "Océano Profundo",
    theme_opt_matrix: "Consola Matrix",
    theme_opt_lava: "Lava Volcánica",
    theme_opt_peace: "Calma Verde (Paz)",
    
    ai_chat_title: "Asistente Jarvis AI",
    ai_chat_placeholder: "Pregúntame o dame una orden...",
    ai_chip_1: "Comprar café",
    ai_chip_2: "Reunión mañana",
    ai_chip_3: "Meta laptop",
    
    nav_expenses: "Gastos",
    settings_budget: "Límite de Presupuesto Mensual",
    settings_budget_sub: "Establece el límite de tus gastos para el control presupuestario mensual",
    exp_title: "Registro de Gastos",
    exp_subtitle: "Controla tus finanzas, clasifica tus gastos y mantén tu presupuesto a raya",
    exp_stat_total: "Total Gastado",
    exp_stat_budget: "Presupuesto Restante",
    exp_stat_largest: "Gasto Mayor",
    exp_heading_new: "Registrar Nuevo Gasto",
    exp_lbl_desc: "Concepto",
    exp_lbl_amount: "Monto ($)",
    exp_lbl_date: "Fecha",
    exp_lbl_category: "Categoría",
    exp_lbl_method: "Método de Pago",
    exp_btn_save: "Guardar Gasto",
    exp_cat_food: "🍕 Comida",
    exp_cat_transport: "🚗 Transporte",
    exp_cat_services: "🔌 Servicios",
    exp_cat_entertainment: "🍿 Entretenimiento",
    exp_cat_other: "📦 Otros",
    exp_method_cash: "Efectivo",
    exp_method_card: "Tarjeta",
    exp_method_transfer: "Transferencia",
    exp_heading_history: "Historial de Transacciones",
    exp_heading_categories: "Distribución por Categorías",
    settings_weather_city: "Ubicación del Clima",
    settings_weather_city_sub: "Escribe la ciudad de la que deseas ver el clima y pronóstico",
    settings_profile: "Perfil personal",
    settings_profile_sub: "Personaliza cómo te saluda Jarvis y cómo muestra tus importes",
    settings_data: "Bóveda de datos",
    settings_data_sub: "Exporta o fusiona una instantánea completa. Las credenciales nunca se incluyen.",
    weather_forecast_title: "Pronóstico de 3 Días",
    settings_engine: "Motor de IA · OpenClaw",
    settings_engine_sub: "El chat, la voz y Telegram corren por el gateway local de OpenClaw (Ghost). Este es el cerebro real del asistente.",
    oc_model: "Modelo",
    oc_port: "Puerto",
    oc_session: "Sesión",
    oc_test: "Probar conexión",
    settings_legacy: "Avanzado · Legacy (DeepSeek directo — el chat ya no lo usa)"
  },
  en: {
    nav_dashboard: "Dashboard",
    nav_tasks: "Tasks",
    nav_calendar: "Calendar",
    nav_shopping: "Shopping List",
    nav_travel: "Travel",
    nav_savings: "Savings",
    nav_settings: "Settings",
    
    dash_welcome_title: "Your day in one pass",
    dash_welcome_desc: "Reviewing tasks, schedule, and budget…",
    stat_tasks: "Tasks",
    stat_events: "Events",
    stat_savings: "Savings",
    widget_urgent_tasks: "Urgent Tasks",
    widget_next_event: "Upcoming Events",
    weather_header: "Weather Monitor",
    
    todo_title: "Task List",
    todo_subtitle: "Organize your daily activities and set priorities",
    todo_placeholder: "Type a new task...",
    todo_prio_high: "High Priority",
    todo_prio_med: "Medium Priority",
    todo_prio_low: "Low Priority",
    cat_work: "💼 Work",
    cat_personal: "👤 Personal",
    cat_shopping: "🛒 Shopping",
    cat_travel: "✈️ Travel",
    todo_btn_add: "Add",
    
    filter_all: "All",
    filter_pending: "Pending",
    filter_completed: "Completed",
    filter_high: "High",
    filter_medium: "Medium",
    filter_low: "Low",
    
    cal_title: "Calendar and Events",
    cal_subtitle: "Visualize your meetings, reminders and planned events",
    cal_heading_new: "New Event",
    cal_placeholder_name: "Event name...",
    cal_placeholder_desc: "Description / Agenda...",
    cal_type_event: "🎉 Event",
    cal_type_travel: "✈️ Travel",
    cal_type_reminder: "⏰ Reminder",
    cal_type_birthday: "🎂 Birthday",
    cal_type_important: "⭐ Important Day",
    cal_btn_save: "Save Event",
    cal_heading_month: "Events this Month",
    
    shop_title: "Shopping List",
    shop_subtitle: "Keep a record of items you need to buy",
    shop_budget: "Estimated Budget",
    shop_clear: "Clear Purchased",
    shop_placeholder_name: "What do you need to buy?",
    shop_placeholder_price: "Est. price",
    shop_cat_grocery: "🛒 Grocery",
    shop_cat_tech: "💻 Tech",
    shop_cat_clothes: "👕 Clothes",
    shop_cat_home: "🏠 Home",
    
    travel_title: "Travel Reminders",
    travel_subtitle: "Plan your adventures, transport, and packing checklists",
    travel_heading_new: "Plan New Trip",
    travel_lbl_dest: "Destination",
    travel_lbl_start: "Departure Date",
    travel_lbl_transport: "Transport / Flight",
    travel_lbl_hotel: "Accommodation",
    travel_btn_create: "Create Trip",
    
    savings_title: "Savings Plan",
    savings_subtitle: "Define your financial goals and monitor your progress constantly",
    savings_heading_new: "New Savings Goal",
    savings_placeholder_name: "What are you saving for? (e.g. New Laptop, Japan)",
    savings_placeholder_target: "Target amount ($)",
    savings_placeholder_initial: "Initial savings ($)",
    savings_btn_create: "Set Goal",
    
    settings_title: "Settings",
    settings_subtitle: "Customize your console, integrations, and data protection",
    settings_lang: "System Language",
    settings_lang_sub: "Choose the global language for labels and assistant inputs",
    settings_theme: "Visual Theme",
    settings_theme_sub: "Change visual styling, glows and background gradients",
    settings_motion: "Visual motion",
    settings_motion_sub: "Control the intensity of backgrounds, weather, and transitions",
    motion_opt_cinematic: "Cinematic",
    motion_opt_subtle: "Subtle",
    motion_opt_system: "Follow Windows",
    motion_opt_off: "No motion",
    settings_apikey: "DeepSeek API Key (legacy)",
    settings_apikey_sub: "No longer required: the assistant runs through OpenClaw/Ghost. Optional direct fallback only",
    settings_model: "DeepSeek Model (legacy)",
    settings_model_sub: "Only applies to the direct DeepSeek fallback; real chat uses the OpenClaw gateway model",
    settings_url: "API Base URL (legacy)",
    settings_url_sub: "Base URL for the direct DeepSeek endpoint (legacy). Normal chat doesn't use it",
    settings_save_btn: "Save Changes",
    settings_gcal: "Google Calendar Sync",
    settings_gcal_sub: "Synchronize your events bidirectionally with your primary Google Calendar account",
    settings_gcal_connect_btn: "Connect with Google",
    settings_gcal_sync_btn: "Sync Now",
    settings_gcal_disconnect_btn: "Disconnect",
    settings_telegram: "Telegram Bot Integration",
    settings_telegram_sub: "Telegram Bot Token to interact with Jarvis. Create it on Telegram via @BotFather",
    
    theme_opt_stark: "Private Ops (J.A.R.V.I.S.)",
    theme_opt_default: "Glass Violet",
    theme_opt_ocean: "Deep Ocean",
    theme_opt_matrix: "Matrix Console",
    theme_opt_lava: "Volcanic Lava",
    theme_opt_peace: "Green Calma (Peace)",
    
    ai_chat_title: "Jarvis AI Assistant",
    ai_chat_placeholder: "Ask me anything or give an order...",
    ai_chip_1: "Buy coffee",
    ai_chip_2: "Meeting tomorrow",
    ai_chip_3: "Goal laptop",
    
    nav_expenses: "Expenses",
    settings_budget: "Monthly Budget Limit",
    settings_budget_sub: "Set your spending limit for monthly budget control",
    exp_title: "Expenses Tracker",
    exp_subtitle: "Monitor your finances, categorize your spendings, and stay on budget",
    exp_stat_total: "Total Spent",
    exp_stat_budget: "Remaining Budget",
    exp_stat_largest: "Largest Expense",
    exp_heading_new: "Record New Expense",
    exp_lbl_desc: "Description",
    exp_lbl_amount: "Amount ($)",
    exp_lbl_date: "Date",
    exp_lbl_category: "Category",
    exp_lbl_method: "Payment Method",
    exp_btn_save: "Save Expense",
    exp_cat_food: "🍕 Food",
    exp_cat_transport: "🚗 Transport",
    exp_cat_services: "🔌 Services",
    exp_cat_entertainment: "🍿 Entertainment",
    exp_cat_other: "📦 Others",
    exp_method_cash: "Cash",
    exp_method_card: "Card",
    exp_method_transfer: "Transfer",
    exp_heading_history: "Transaction History",
    exp_heading_categories: "Category Distribution",
    settings_weather_city: "Weather Location",
    settings_weather_city_sub: "Type the city you want to see weather and forecast for",
    settings_profile: "Personal profile",
    settings_profile_sub: "Choose how Jarvis greets you and formats your amounts",
    settings_data: "Data vault",
    settings_data_sub: "Export or merge a complete snapshot. Credentials are never included.",
    weather_forecast_title: "3-Day Forecast",
    settings_engine: "AI Engine · OpenClaw",
    settings_engine_sub: "Chat, voice and Telegram run through the local OpenClaw gateway (Ghost). This is the assistant's real brain.",
    oc_model: "Model",
    oc_port: "Port",
    oc_session: "Session",
    oc_test: "Test connection",
    settings_legacy: "Advanced · Legacy (direct DeepSeek — chat no longer uses it)"
  }
};

/* ==========================================
   STATE MANAGEMENT & CONSTANTS
   ========================================== */
const STORAGE_KEY = 'jarvis_lite_state';

// Security Helper: Escape HTML to prevent XSS injection vulnerabilities
function escapeHtml(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Initial state to seed the app so it looks gorgeous immediately
const INITIAL_STATE = {
  tasks: [],
  events: [],
  shopping: [],
  trips: [],
  savings: [],
  expenses: [],
  settings: {
    lang: 'es',
    theme: 'stark',
    motion: 'cinematic',
    starkUpgrade: true,
    apiKey: '',
    model: 'deepseek-chat',
    apiUrl: 'https://api.deepseek.com/v1',
    telegramToken: '',
    monthlyBudget: 1000,
    weatherCity: 'Ciudad de México, México',
    profileName: 'Darth',
    currency: 'MXN'
  },
  googleAuth: {
    accessToken: '',
    refreshToken: '',
    expiresAt: 0,
    email: ''
  }
};

let stateRecoveredFromCorruption = false;
let state = loadState();
let renderedMessagesCount = 0;

function loadState() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
    return JSON.parse(JSON.stringify(INITIAL_STATE)); // Deep clone
  }

  let parsed;
  try {
    parsed = JSON.parse(data);
  } catch (error) {
    // Preserve the damaged payload for manual recovery instead of crashing the UI.
    try { localStorage.setItem(`${STORAGE_KEY}_corrupt_${Date.now()}`, data); } catch (e) {}
    stateRecoveredFromCorruption = true;
    parsed = JSON.parse(JSON.stringify(INITIAL_STATE));
  }

  if (!parsed || typeof parsed !== 'object') parsed = JSON.parse(JSON.stringify(INITIAL_STATE));
  ['tasks', 'events', 'shopping', 'trips', 'savings', 'expenses'].forEach(key => {
    if (!Array.isArray(parsed[key])) parsed[key] = [];
  });

  parsed.settings = { ...INITIAL_STATE.settings, ...(parsed.settings || {}) };
  parsed.settings.profileName = String(parsed.settings.profileName || 'Darth').trim() || 'Darth';
  parsed.settings.currency = ['MXN', 'USD', 'EUR'].includes(parsed.settings.currency)
    ? parsed.settings.currency
    : 'MXN';
  parsed.settings.motion = ['cinematic', 'subtle', 'system', 'off'].includes(parsed.settings.motion)
    ? parsed.settings.motion
    : 'cinematic';
  parsed.googleAuth = { ...INITIAL_STATE.googleAuth, ...(parsed.googleAuth || {}) };
  // Sanea montos que pudieron entrar como string (p.ej. comandos del agente con
  // amount en texto): rompían renderExpenses/renderSavings (.toFixed) y hacían
  // que los gastos nuevos "no se registraran". Los normaliza a número.
  if (Array.isArray(parsed.expenses)) {
    parsed.expenses.forEach(e => { if (e) e.amount = Number(e.amount) || 0; });
  }
  if (Array.isArray(parsed.shopping)) {
    parsed.shopping.forEach(s => { if (s && s.price !== undefined) s.price = Number(s.price) || 0; });
  }
  if (Array.isArray(parsed.savings)) {
    parsed.savings.forEach(g => { if (g) { g.target = Number(g.target) || 0; g.current = Number(g.current) || 0; } });
  }
  // One-time migration: promote existing installs to the J.A.R.V.I.S. theme.
  if (parsed.settings && !parsed.settings.starkUpgrade) {
    parsed.settings.theme = 'stark';
    parsed.settings.starkUpgrade = true;
  }
  parsed.schemaVersion = 2;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  return parsed;
}

function saveState(options = {}) {
  if (!options.preserveLocalSavedAt) {
    state._localSavedAt = new Date().toISOString();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateStatsAndWidgets();
  setSyncStatus(state.settings.lang === 'en' ? 'Saved locally' : 'Guardado localmente', 'pending');
}

function formatCurrency(value, options = {}) {
  const currency = (state.settings && state.settings.currency) || 'MXN';
  const locale = state.settings && state.settings.lang === 'en' ? 'en-US' : 'es-MX';
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: options.compact ? 0 : 2
    }).format(Number(value) || 0);
  } catch (e) {
    return `$${(Number(value) || 0).toFixed(options.compact ? 0 : 2)}`;
  }
}

function triggerGoogleCalendarSyncIfConnected() {
  if (state.googleAuth && (state.googleAuth.accessToken || state.googleAuth.refreshToken)) {
    syncGoogleCalendar(false);
  }
}

/* ==========================================
   NAVIGATION & ROUTING
   ========================================= */
const navItems = document.querySelectorAll('.nav-item');
const viewSections = document.querySelectorAll('.view-section');
const sidebar = document.getElementById('sidebar');
const mobileToggle = document.getElementById('mobile-toggle');

// Active view state
let currentView = 'dashboard';
let viewTransitionTimer = null;
let channelTransitionTimer = null;
const VIEW_CHANNELS = {
  dashboard: 'COMMAND DECK',
  todo: 'TASK GRID',
  calendar: 'TIME ARRAY',
  shopping: 'SUPPLY BAY',
  travel: 'NAVIGATION',
  savings: 'RESERVE',
  expenses: 'LEDGER',
  settings: 'SYSTEMS'
};

function updateViewChannel(viewName) {
  const channel = document.getElementById('view-channel-name');
  if (channel) channel.textContent = VIEW_CHANNELS[viewName] || String(viewName || '').toUpperCase();
  document.body.classList.remove('view-channel-pulse');
  requestAnimationFrame(() => document.body.classList.add('view-channel-pulse'));
  clearTimeout(channelTransitionTimer);
  channelTransitionTimer = setTimeout(() => document.body.classList.remove('view-channel-pulse'), 620);
}

// Setup navigation triggers
navItems.forEach(item => {
  item.addEventListener('click', () => {
    const targetView = item.getAttribute('data-view');
    switchView(targetView);
    if (window.innerWidth <= 768) {
      setMobileNavigation(false);
    }
  });
});

function setMobileNavigation(open) {
  if (!sidebar || !mobileToggle) return;
  sidebar.classList.toggle('active', open);
  mobileToggle.setAttribute('aria-expanded', String(open));
  mobileToggle.setAttribute('aria-label', open ? 'Cerrar navegación' : 'Abrir navegación');
}

// Toggle sidebar on mobile
if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    setMobileNavigation(!sidebar.classList.contains('active'));
  });
}

function switchView(viewName) {
  const previousView = currentView;
  currentView = viewName;
  document.body.dataset.view = viewName;
  updateViewChannel(viewName);

  // Cada módulo es un espacio de trabajo independiente. No heredar el scroll
  // de una vista larga (p. ej. Configuración) evita entradas visualmente
  // cortadas, sobre todo cuando la navegación cambia al modo móvil.
  if (previousView !== viewName) {
    const mainContent = document.getElementById('main-content');
    if (mainContent) mainContent.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }
  
  // Update nav UI active class
  navItems.forEach(item => {
    const button = item.querySelector('button');
    if (item.getAttribute('data-view') === viewName) {
      item.classList.add('active');
      if (button) button.setAttribute('aria-current', 'page');
    } else {
      item.classList.remove('active');
      if (button) button.removeAttribute('aria-current');
    }
  });

  // Update views visible
  let targetSection = null;
  viewSections.forEach(section => {
    if (section.id === `view-${viewName}`) {
      section.classList.add('active');
      targetSection = section;
    } else {
      section.classList.remove('active', 'is-entering');
    }
  });

  if (targetSection && previousView !== viewName && shouldAnimateAmbient()) {
    targetSection.classList.remove('is-entering');
    requestAnimationFrame(() => targetSection.classList.add('is-entering'));
    clearTimeout(viewTransitionTimer);
    viewTransitionTimer = setTimeout(() => targetSection.classList.remove('is-entering'), 680);
  }

  // Render specific view assets
  switch (viewName) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'todo':
      renderTodos();
      break;
    case 'calendar':
      renderCalendar();
      break;
    case 'shopping':
      renderShopping();
      break;
    case 'travel':
      renderTravel();
      break;
    case 'savings':
      renderSavings();
      break;
    case 'expenses':
      renderExpenses();
      break;
    case 'settings':
      renderSettingsView();
      fetchOpenClawStatus();
      break;
  }
}

/* ==========================================
   TRANSLATION ENGINE (i18n)
   ========================================= */
function translateDOM() {
  const lang = state.settings.lang || 'es';
  const dict = TRANSLATIONS[lang];
  
  // Elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      // Handle active button text keep SVGs
      const svg = el.querySelector('svg');
      if (svg) {
        el.innerHTML = '';
        el.appendChild(svg);
        const textNode = document.createTextNode(' ' + dict[key]);
        el.appendChild(textNode);
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // Placeholders with data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });
}

/* ==========================================
   THEME STYLING SELECTOR
   ========================================= */
const THEME_NAMES = ['stark', 'default', 'ocean', 'matrix', 'lava', 'peace'];
const MOTION_MODES = ['cinematic', 'subtle', 'system', 'off'];
let themeAnimationId = null;
let resumeThemeAnimation = null;
let themeResizeHandler = null;
let themeResizeFrame = null;
let themeTransitionTimer = null;

function systemPrefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function currentMotionMode() {
  const mode = state && state.settings ? state.settings.motion : 'cinematic';
  return MOTION_MODES.includes(mode) ? mode : 'cinematic';
}

function shouldAnimateAmbient() {
  const mode = currentMotionMode();
  if (mode === 'off') return false;
  if (mode === 'system' && systemPrefersReducedMotion()) return false;
  return true;
}

function initPerformanceProfile() {
  const cores = Number(navigator.hardwareConcurrency) || 4;
  const memory = Number(navigator.deviceMemory) || 8;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  document.body.dataset.renderTier = (saveData || cores <= 4 || memory <= 4) ? 'lean' : 'full';
}

function stopThemeAnimation() {
  if (themeAnimationId) cancelAnimationFrame(themeAnimationId);
  themeAnimationId = null;
  if (themeResizeFrame) cancelAnimationFrame(themeResizeFrame);
  themeResizeFrame = null;
  resumeThemeAnimation = null;
  if (themeResizeHandler) {
    window.removeEventListener('resize', themeResizeHandler);
    themeResizeHandler = null;
  }
}

function applyTheme(themeName) {
  const body = document.body;
  const normalizedTheme = THEME_NAMES.includes(themeName) ? themeName : 'default';

  Array.from(body.classList).forEach(c => {
    if (c.indexOf('theme-') === 0) body.classList.remove(c);
  });
  body.classList.add(`theme-${normalizedTheme}`);
  body.dataset.theme = normalizedTheme;
  body.dataset.motion = currentMotionMode();
  body.classList.add('theme-transitioning');
  clearTimeout(themeTransitionTimer);
  themeTransitionTimer = setTimeout(() => body.classList.remove('theme-transitioning'), 720);

  const canvas = document.getElementById('theme-animation-canvas');
  stopThemeAnimation();
  if (!canvas) return;

  canvas.classList.remove('is-ready');
  canvas.hidden = !shouldAnimateAmbient();
  if (!canvas.hidden) {
    initThemeAnimation(normalizedTheme);
    requestAnimationFrame(() => canvas.classList.add('is-ready'));
  }

  updateThemeChoiceState(normalizedTheme);
}

let atmosphereParallaxInitialized = false;
function initAtmosphereParallax() {
  if (atmosphereParallaxInitialized) return;
  atmosphereParallaxInitialized = true;
  let pendingFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const paint = () => {
    pendingFrame = 0;
    const strength = currentMotionMode() === 'cinematic' ? 1 : 0.45;
    document.documentElement.style.setProperty('--scene-x', `${(pointerX * 6 * strength).toFixed(2)}px`);
    document.documentElement.style.setProperty('--scene-y', `${(pointerY * 5 * strength).toFixed(2)}px`);
  };

  window.addEventListener('pointermove', event => {
    if (!shouldAnimateAmbient()) return;
    pointerX = (event.clientX / Math.max(1, window.innerWidth)) - 0.5;
    pointerY = (event.clientY / Math.max(1, window.innerHeight)) - 0.5;
    if (!pendingFrame) pendingFrame = requestAnimationFrame(paint);
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointerX = 0;
    pointerY = 0;
    if (!pendingFrame) pendingFrame = requestAnimationFrame(paint);
  }, { passive: true });
}

const INTERACTIVE_SURFACE_SELECTOR = [
  'button',
  '[role="button"]',
  '.stat-widget',
  '.flight-slot',
  '.theme-choice',
  '.calendar-cell',
  '.command-result',
  '.savings-btn'
].join(',');

let interactionSystemInitialized = false;
function initInteractionSystem() {
  if (interactionSystemInitialized) return;
  interactionSystemInitialized = true;

  const decorate = element => {
    if (element && element.classList) element.classList.add('ui-pressable');
    return element;
  };
  document.querySelectorAll(INTERACTIVE_SURFACE_SELECTOR).forEach(decorate);

  document.addEventListener('pointerover', event => {
    if (!(event.target instanceof Element)) return;
    decorate(event.target.closest(INTERACTIVE_SURFACE_SELECTOR));
  }, { passive: true });

  let spotlightFrame = null;
  let spotlightCard = null;
  let spotlightRect = null;
  let spotlightX = 0;
  let spotlightY = 0;
  const paintSpotlight = () => {
    spotlightFrame = null;
    if (!spotlightCard || !spotlightRect) return;
    spotlightCard.style.setProperty('--card-x', `${((spotlightX - spotlightRect.left) / Math.max(1, spotlightRect.width) * 100).toFixed(1)}%`);
    spotlightCard.style.setProperty('--card-y', `${((spotlightY - spotlightRect.top) / Math.max(1, spotlightRect.height) * 100).toFixed(1)}%`);
  };

  document.addEventListener('pointermove', event => {
    if (!shouldAnimateAmbient() || !(event.target instanceof Element)) return;
    const card = event.target.closest('.glass-card:not(.weather-widget)');
    if (!card) {
      spotlightCard = null;
      spotlightRect = null;
      return;
    }
    if (card !== spotlightCard || !spotlightRect) {
      spotlightCard = card;
      spotlightRect = card.getBoundingClientRect();
    }
    spotlightX = event.clientX;
    spotlightY = event.clientY;
    if (!card.querySelector(':scope > .card-spotlight')) {
      const spotlight = document.createElement('span');
      spotlight.className = 'card-spotlight';
      spotlight.setAttribute('aria-hidden', 'true');
      card.prepend(spotlight);
    }
    if (!spotlightFrame) spotlightFrame = requestAnimationFrame(paintSpotlight);
  }, { passive: true });

  window.addEventListener('resize', () => { spotlightRect = null; }, { passive: true });

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !(event.target instanceof Element)) return;
    const target = decorate(event.target.closest(INTERACTIVE_SURFACE_SELECTOR));
    if (!target || target.matches(':disabled, [aria-disabled="true"]')) return;
    target.classList.add('is-pressing');
    if (!shouldAnimateAmbient()) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.8;
    const ripple = document.createElement('span');
    ripple.className = 'ui-ripple';
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });

  const clearPress = () => document.querySelectorAll('.ui-pressable.is-pressing').forEach(element => element.classList.remove('is-pressing'));
  document.addEventListener('pointerup', clearPress, { passive: true });
  document.addEventListener('pointercancel', clearPress, { passive: true });

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest('.ui-pressable');
    if (!target || target.matches(':disabled, [aria-disabled="true"]')) return;
    target.classList.remove('was-activated');
    requestAnimationFrame(() => target.classList.add('was-activated'));
    window.setTimeout(() => target.classList.remove('was-activated'), 420);
  });
}

function initThemeAnimation(themeName) {
  const canvas = document.getElementById('theme-animation-canvas');
  if (!canvas) return;

  // Cancel previous animation frame
  if (themeAnimationId) {
    cancelAnimationFrame(themeAnimationId);
    themeAnimationId = null;
  }

  if (!shouldAnimateAmbient()) {
    canvas.hidden = true;
    resumeThemeAnimation = null;
    return;
  }
  canvas.hidden = false;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let viewportWidth = window.innerWidth;
  let viewportHeight = window.innerHeight;

  // Resize canvas helper
  function resizeCanvas() {
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;
    const baseDpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const maxBackingPixels = 1600000;
    const requestedPixels = viewportWidth * viewportHeight * baseDpr * baseDpr;
    const pixelScale = Math.min(1, Math.sqrt(maxBackingPixels / Math.max(1, requestedPixels)));
    const dpr = Math.max(0.75, baseDpr * pixelScale);
    canvas.width = Math.round(viewportWidth * dpr);
    canvas.height = Math.round(viewportHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewportWidth, viewportHeight);
  }
  resizeCanvas();

  if (themeResizeHandler) window.removeEventListener('resize', themeResizeHandler);
  themeResizeHandler = () => {
    if (themeResizeFrame) return;
    themeResizeFrame = requestAnimationFrame(() => {
      themeResizeFrame = null;
      resizeCanvas();
    });
  };
  window.addEventListener('resize', themeResizeHandler, { passive: true });

  const width = viewportWidth;
  const height = viewportHeight;
  
  // Setup particles/state based on theme
  let particles = [];
  const density = document.body.dataset.renderTier === 'lean' ? 0.62 : 1;

  // Sprites de halo pre-renderizados (tema stark). Se construyen UNA vez en
  // vez de crear un createRadialGradient por partícula por frame (~1800/s).
  // El falloff es el mismo gradiente radial; globalAlpha reproduce el brillo.
  let glowSpriteAmber = null;
  let glowSpriteCyan = null;
  let glowSpriteLavaRed = null;
  let glowSpriteLavaOrange = null;
  let glowSpriteGreen = null;
  const matrixChars = Array.from('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$@#%+&');
  function buildGlowSprite(rgb) {
    const s = 64;
    const spr = document.createElement('canvas');
    spr.width = spr.height = s;
    const g2 = spr.getContext('2d');
    const grad = g2.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    g2.fillStyle = grad;
    g2.fillRect(0, 0, s, s);
    return spr;
  }

  if (themeName === 'default') {
    // Aurora prismática: motas ligeras frente a tres cintas de profundidad.
    const count = Math.round(54 * density);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        dx: (Math.random() - 0.5) * 0.12,
        dy: -Math.random() * 0.08 - 0.015,
        alpha: Math.random() * 0.38 + 0.12,
        pulse: Math.random() * Math.PI
      });
    }
  } else if (themeName === 'ocean') {
    // Ocean bubbles
    const count = Math.round(25 * density);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height * 0.1,
        r: Math.random() * 6 + 2,
        speedY: -Math.random() * 0.6 - 0.2,
        wobble: Math.random() * 100,
        wobbleSpeed: Math.random() * 0.04 + 0.01,
        opacity: Math.random() * 0.35 + 0.1
      });
    }
  } else if (themeName === 'matrix') {
    // Matrix code drops: fewer streams, slower movement, higher drama
    const columns = Math.ceil(width / 16);
    const streamCount = Math.min(Math.round(25 * density), Math.ceil(columns * 0.18));
    for (let i = 0; i < streamCount; i++) {
      particles.push({
        x: Math.floor(Math.random() * columns) * 16,
        y: -Math.random() * height - 50,
        speed: Math.random() * 1.5 + 1.2 // Dramatic slow speed: 1.2 to 2.7 pixels per frame
      });
    }
  } else if (themeName === 'lava') {
    // Sprites cacheados: el brillo vive en la textura, no en 45 gradientes/frame.
    glowSpriteLavaRed = buildGlowSprite('239, 68, 68');
    glowSpriteLavaOrange = buildGlowSprite('249, 115, 22');
    const count = Math.round(45 * density);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3.5 + 1,
        speedY: -Math.random() * 1.2 - 0.4,
        speedX: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        bright: Math.random() > 0.4
      });
    }
  } else if (themeName === 'peace') {
    // Hojas en profundidad y luciérnagas entre haces de bosque.
    glowSpriteGreen = buildGlowSprite('163, 230, 53');
    const count = Math.round(26 * density);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * -height,
        size: Math.random() * 12 + 6,
        speedY: Math.random() * 0.6 + 0.3,
        speedX: Math.random() * 0.4 - 0.2,
        swaySpeed: Math.random() * 0.015 + 0.008,
        angle: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        color: Math.random() > 0.5 ? '#10b981' : '#059669',
        firefly: Math.random() > 0.76,
        pulse: Math.random() * Math.PI * 2
      });
    }
  } else if (themeName === 'stark') {
    // Holographic neural mesh: drifting data nodes that wire up when close.
    glowSpriteAmber = buildGlowSprite('255, 179, 71');
    glowSpriteCyan = buildGlowSprite('120, 240, 255');
    const count = Math.round(Math.min(44, Math.max(24, Math.round((width * height) / 31000))) * density);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.8,
        pulse: Math.random() * Math.PI * 2,
        bright: Math.random() > 0.86  // a few amber "core" nodes
      });
    }
  }

  let waveTime = 0;
  let lastFrameAt = 0;

  function animate(frameNow = performance.now()) {
    const frameInterval = currentMotionMode() === 'subtle'
      ? 50
      : (document.body.dataset.renderTier === 'lean' ? 42 : 33);
    if (frameNow - lastFrameAt < frameInterval) {
      themeAnimationId = requestAnimationFrame(animate);
      return;
    }
    lastFrameAt = frameNow;
    const w = viewportWidth;
    const h = viewportHeight;
    
    // Clear screen for non-matrix themes
    if (themeName !== 'matrix') {
      ctx.clearRect(0, 0, w, h);
    }
    
    if (themeName === 'default') {
      waveTime += 0.012;
      const ribbons = [
        { y: 0.28, amp: 46, thick: 98, phase: 0, color: 'rgba(139, 92, 246, 0.075)' },
        { y: 0.48, amp: 62, thick: 118, phase: 2.1, color: 'rgba(217, 70, 239, 0.055)' },
        { y: 0.69, amp: 38, thick: 82, phase: 4.2, color: 'rgba(56, 189, 248, 0.04)' }
      ];
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ribbons.forEach((ribbon, index) => {
        ctx.beginPath();
        const points = [];
        for (let x = -40; x <= w + 40; x += 34) {
          const y = h * ribbon.y + Math.sin(x * 0.0042 + waveTime * (0.75 + index * 0.17) + ribbon.phase) * ribbon.amp;
          points.push([x, y]);
        }
        ctx.moveTo(points[0][0], points[0][1]);
        points.forEach(point => ctx.lineTo(point[0], point[1]));
        for (let i = points.length - 1; i >= 0; i--) ctx.lineTo(points[i][0], points[i][1] + ribbon.thick);
        ctx.closePath();
        ctx.fillStyle = ribbon.color;
        ctx.fill();
      });
      ctx.restore();
      particles.forEach(p => {
        p.pulse += 0.018;
        const alpha = p.alpha * (0.62 + Math.sin(p.pulse) * 0.38);
        ctx.beginPath();
        ctx.fillStyle = `rgba(216, 180, 254, ${alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < -3) p.x = w + 3;
        if (p.x > w + 3) p.x = -3;
        if (p.y < -3) p.y = h + 3;
      });
      
    } else if (themeName === 'ocean') {
      waveTime += 0.015;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 7; i++) {
        const drift = ((waveTime * 18 + i * 170) % (w + 360)) - 180;
        ctx.beginPath();
        ctx.moveTo(drift, -30);
        ctx.lineTo(drift + 260, h * 0.78);
        ctx.strokeStyle = `rgba(45, 212, 191, ${0.018 + (i % 3) * 0.008})`;
        ctx.lineWidth = 30 + (i % 3) * 16;
        ctx.stroke();
      }
      ctx.restore();
      
      const drawWave = (offset, amplitude, speed, color) => {
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.moveTo(0, h);
        
        for (let x = 0; x <= w; x += 15) {
          const y = h - 70 - Math.sin((x * 0.004) + (waveTime * speed) + offset) * amplitude;
          ctx.lineTo(x, y);
        }
        
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      };
      
      drawWave(0, 20, 0.7, 'rgba(3, 77, 122, 0.1)');
      drawWave(Math.PI * 0.5, 15, 1.1, 'rgba(14, 165, 233, 0.07)');
      drawWave(Math.PI, 12, 0.9, 'rgba(45, 212, 191, 0.04)');
      
      particles.forEach(p => {
        p.y += p.speedY;
        p.wobble += p.wobbleSpeed;
        const currentX = p.x + Math.sin(p.wobble) * 4;
        
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${p.opacity})`;
        ctx.fillStyle = `rgba(56, 189, 248, ${p.opacity * 0.25})`;
        ctx.lineWidth = 1;
        ctx.arc(currentX, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        if (p.y < -20) {
          p.y = h + 20;
          p.x = Math.random() * w;
        }
      });
      
    } else if (themeName === 'matrix') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, w, h);
      waveTime += 0.015;
      const scanY = (waveTime * 82) % (h + 120) - 60;
      ctx.fillStyle = 'rgba(74, 222, 128, 0.045)';
      ctx.fillRect(0, scanY, w, 2);
      
      particles.forEach(p => {
        // Move y coordinate slowly
        const oldY = p.y;
        p.y += p.speed;
        
        const currentGridY = Math.floor(p.y / 16);
        const lastGridY = Math.floor(oldY / 16);
        
        // Only draw when crossing into a new grid cell (no smearing!)
        if (currentGridY !== lastGridY && p.y > 0) {
          const drawY = currentGridY * 16;
          const drawX = p.x;
          
          if (Math.random() > 0.75) {
            // Draw a pixel block (glowing green square)
            ctx.fillStyle = Math.random() > 0.85 ? '#ffffff' : 'rgba(34, 197, 94, 0.95)';
            ctx.fillRect(drawX + 3, drawY + 3, 10, 10);
          } else {
            // Draw a character
            const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            ctx.font = '14px Courier New';
            if (Math.random() > 0.96) {
              ctx.fillStyle = '#ffffff';
            } else {
              ctx.fillStyle = 'rgba(34, 197, 94, 0.85)';
            }
            ctx.fillText(text, drawX, drawY);
          }
        }
        
        // Reset if off bottom
        if (p.y > h + 50) {
          const columns = Math.ceil(w / 16);
          p.x = Math.floor(Math.random() * columns) * 16;
          p.y = -Math.random() * 200 - 50;
          p.speed = Math.random() * 1.5 + 1.2;
        }
      });
      
    } else if (themeName === 'lava') {
      waveTime += 0.017;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 26) {
        const y = h - 42 - Math.sin(x * 0.006 + waveTime) * 18 - Math.sin(x * 0.017 - waveTime * 1.4) * 7;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.075)';
      ctx.fill();
      particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        
        const halo = p.size * 5;
        ctx.globalAlpha = p.alpha;
        ctx.drawImage(p.bright ? glowSpriteLavaRed : glowSpriteLavaOrange, p.x - halo, p.y - halo, halo * 2, halo * 2);
        ctx.globalAlpha = 1;
        
        if (Math.random() > 0.85) {
          p.size = Math.random() * 3.5 + 1;
        }
        
        if (p.y < -10 || p.x < -10 || p.x > w + 10) {
          p.y = h + 10;
          p.x = Math.random() * w;
          p.size = Math.random() * 3.5 + 1;
          p.speedY = -Math.random() * 1.2 - 0.4;
        }
      });
      
    } else if (themeName === 'peace') {
      particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * p.swaySpeed) * 0.25;
        p.angle += p.rotSpeed;
        
        p.pulse += 0.025;
        if (p.firefly) {
          const halo = 9 + Math.sin(p.pulse) * 3;
          ctx.globalAlpha = 0.42 + Math.sin(p.pulse) * 0.22;
          ctx.drawImage(glowSpriteGreen, p.x - halo, p.y - halo, halo * 2, halo * 2);
          ctx.globalAlpha = 1;
        } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        
        ctx.beginPath();
        ctx.fillStyle = p.color + '18';
        ctx.strokeStyle = p.color + '55';
        ctx.lineWidth = 1;
        
        ctx.moveTo(0, -p.size);
        ctx.quadraticCurveTo(p.size * 0.7, 0, 0, p.size);
        ctx.quadraticCurveTo(-p.size * 0.7, 0, 0, -p.size);
        ctx.fill();
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(0, p.size);
        ctx.strokeStyle = p.color + '99';
        ctx.stroke();
        
        ctx.restore();
        }
        
        if (p.y > h + p.size) {
          p.y = -p.size * 2;
          p.x = Math.random() * w;
          p.angle = Math.random() * Math.PI * 2;
        }
      });
    } else if (themeName === 'stark') {
      waveTime += 0.01;

      // 1. Concentric reactor rings, centered, very faint.
      const cx = w / 2, cy = h / 2;
      ctx.save();
      ctx.translate(cx, cy);
      const ringDefs = [
        { rad: Math.min(w, h) * 0.30, dash: [4, 22], spin: 1, alpha: 0.10 },
        { rad: Math.min(w, h) * 0.22, dash: [2, 16], spin: -1.6, alpha: 0.14 },
        { rad: Math.min(w, h) * 0.14, dash: [3, 10], spin: 2.4, alpha: 0.18 }
      ];
      ringDefs.forEach(rg => {
        ctx.save();
        ctx.rotate(waveTime * rg.spin);
        ctx.beginPath();
        ctx.setLineDash(rg.dash);
        ctx.strokeStyle = `rgba(56, 232, 255, ${rg.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.arc(0, 0, rg.rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
      ctx.setLineDash([]);
      ctx.restore();

      // 2. Connection lines between nearby nodes.
      const LINK = 132;
      const LINK_SQ = LINK * LINK;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const distanceSq = dx * dx + dy * dy;
          if (distanceSq < LINK_SQ) {
            const dist = Math.sqrt(distanceSq);
            const op = (1 - dist / LINK) * 0.5;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(80, 220, 255, ${op})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 3. Nodes themselves, softly pulsing.
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.03;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const glow = 0.6 + Math.sin(p.pulse) * 0.35;
        const radius = p.r + Math.sin(p.pulse) * 0.5;
        const col = p.bright ? '255, 179, 71' : '120, 240, 255';

        // Halo desde sprite cacheado (cero allocs/frame). globalAlpha=glow
        // reproduce el brillo central del antiguo gradiente vivo.
        const halo = radius * 4;
        const sprite = p.bright ? glowSpriteAmber : glowSpriteCyan;
        ctx.globalAlpha = glow;
        ctx.drawImage(sprite, p.x - halo, p.y - halo, halo * 2, halo * 2);
        ctx.globalAlpha = 1;

        ctx.fillStyle = `rgba(${col}, ${Math.min(1, glow + 0.3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (p.bright && Math.sin(p.pulse) > 0.94) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 179, 71, ${Math.max(0, Math.sin(p.pulse) - 0.9) * 5})`;
          ctx.lineWidth = 0.8;
          ctx.arc(p.x, p.y, 8 + Math.sin(p.pulse) * 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    }

    // No quemar CPU/batería pintando cuando la ventana está oculta o
    // minimizada: detener el bucle y reanudarlo al volver a ser visible.
    if (document.hidden) {
      themeAnimationId = null;
      return;
    }

    themeAnimationId = requestAnimationFrame(animate);
  }

  // Permite que el handler global de visibilitychange relance ESTE bucle
  // (con sus partículas) sin reconstruir todo el tema.
  resumeThemeAnimation = () => {
    if (!themeAnimationId && !document.hidden) {
      themeAnimationId = requestAnimationFrame(animate);
    }
  };

  themeAnimationId = requestAnimationFrame(animate);
}

// Handle de reanudación del tema activo (lo setea initThemeAnimation).
document.addEventListener('visibilitychange', () => {
  document.body.dataset.runtime = document.hidden ? 'suspended' : 'active';
  if (document.hidden) {
    if (themeAnimationId) cancelAnimationFrame(themeAnimationId);
    themeAnimationId = null;
  } else if (typeof resumeThemeAnimation === 'function') {
    resumeThemeAnimation();
  }
});

/* ==========================================
   ICONS IN SVG FORMAT FOR WEB APP
   ========================================= */
const SVG_ICONS = {
  trash: `<svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`,
  check: `<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`,
  grocery: `<svg viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>`,
  tech: `<svg viewBox="0 0 24 24"><path d="M22 18V3H2v15H0v2h24v-2h-2zm-8 0h-4v-1h4v1zm6-3H4V5h16v10z"/></svg>`,
  clothes: `<svg viewBox="0 0 24 24"><path d="M23 10h-3V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v3H1v2h3v8c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-8h3v-2zm-5 10H6v-8h12v8z"/></svg>`,
  home: `<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`
};

/* ==========================================
   DASHBOARD MODULE
   ========================================= */
const greetingText = document.getElementById('greeting-text');
const dashboardDate = document.getElementById('dashboard-date');
const statTasks = document.getElementById('stat-tasks');
const statEvents = document.getElementById('stat-events');
const statSavings = document.getElementById('stat-savings');
const quickTasksContainer = document.getElementById('quick-tasks-container');
const quickEventContainer = document.getElementById('quick-event-container');

/* ==========================================
   FRASE CÉLEBRE DEL DÍA (rotación diaria)
   ========================================= */
// Set curado bilingüe. Se elige por día del año → cambia a diario, estable
// dentro del mismo día, sin depender de red ni del gateway.
const DAILY_QUOTES = [
  { es: { t: 'La mejor manera de predecir el futuro es creándolo.', a: 'Peter Drucker' }, en: { t: 'The best way to predict the future is to create it.', a: 'Peter Drucker' } },
  { es: { t: 'El éxito es la suma de pequeños esfuerzos repetidos día tras día.', a: 'Robert Collier' }, en: { t: 'Success is the sum of small efforts repeated day in and day out.', a: 'Robert Collier' } },
  { es: { t: 'No cuentes los días, haz que los días cuenten.', a: 'Muhammad Ali' }, en: { t: "Don't count the days, make the days count.", a: 'Muhammad Ali' } },
  { es: { t: 'La disciplina es el puente entre las metas y los logros.', a: 'Jim Rohn' }, en: { t: 'Discipline is the bridge between goals and accomplishment.', a: 'Jim Rohn' } },
  { es: { t: 'Lo que haces hoy puede mejorar todos tus mañanas.', a: 'Ralph Marston' }, en: { t: 'What you do today can improve all your tomorrows.', a: 'Ralph Marston' } },
  { es: { t: 'La acción es la clave fundamental de todo éxito.', a: 'Pablo Picasso' }, en: { t: 'Action is the foundational key to all success.', a: 'Pablo Picasso' } },
  { es: { t: 'Empieza donde estás. Usa lo que tienes. Haz lo que puedas.', a: 'Arthur Ashe' }, en: { t: 'Start where you are. Use what you have. Do what you can.', a: 'Arthur Ashe' } },
  { es: { t: 'La calidad no es un acto, es un hábito.', a: 'Aristóteles' }, en: { t: 'Quality is not an act, it is a habit.', a: 'Aristotle' } },
  { es: { t: 'El que tiene un porqué para vivir puede soportar casi cualquier cómo.', a: 'Friedrich Nietzsche' }, en: { t: 'He who has a why to live can bear almost any how.', a: 'Friedrich Nietzsche' } },
  { es: { t: 'No esperes. El momento nunca será el justo.', a: 'Napoleon Hill' }, en: { t: "Don't wait. The time will never be just right.", a: 'Napoleon Hill' } },
  { es: { t: 'Cae siete veces, levántate ocho.', a: 'Proverbio japonés' }, en: { t: 'Fall seven times, stand up eight.', a: 'Japanese proverb' } },
  { es: { t: 'La motivación te pone en marcha, el hábito te mantiene.', a: 'Jim Ryun' }, en: { t: 'Motivation gets you going, habit keeps you going.', a: 'Jim Ryun' } },
  { es: { t: 'Un objetivo sin un plan es solo un deseo.', a: 'Antoine de Saint-Exupéry' }, en: { t: 'A goal without a plan is just a wish.', a: 'Antoine de Saint-Exupéry' } },
  { es: { t: 'El secreto de salir adelante es comenzar.', a: 'Mark Twain' }, en: { t: 'The secret of getting ahead is getting started.', a: 'Mark Twain' } },
  { es: { t: 'Hazlo con pasión o no lo hagas.', a: 'Rosa Nouchette Carey' }, en: { t: 'Do it with passion or not at all.', a: 'Rosa Nouchette Carey' } },
  { es: { t: 'Las grandes cosas nunca vienen de la zona de confort.', a: 'Neil Strauss' }, en: { t: 'Great things never came from comfort zones.', a: 'Neil Strauss' } },
  { es: { t: 'Cree que puedes y ya estás a medio camino.', a: 'Theodore Roosevelt' }, en: { t: 'Believe you can and you are halfway there.', a: 'Theodore Roosevelt' } },
  { es: { t: 'La energía y la persistencia conquistan todas las cosas.', a: 'Benjamin Franklin' }, en: { t: 'Energy and persistence conquer all things.', a: 'Benjamin Franklin' } },
  { es: { t: 'No se trata de tener tiempo, sino de hacer tiempo.', a: 'Anónimo' }, en: { t: "It's not about having time, it's about making time.", a: 'Anonymous' } },
  { es: { t: 'Lo difícil es lo que hace que valga la pena.', a: 'Tom Hanks' }, en: { t: 'The hard is what makes it great.', a: 'Tom Hanks' } },
  { es: { t: 'El progreso, no la perfección.', a: 'Anónimo' }, en: { t: 'Progress, not perfection.', a: 'Anonymous' } },
  { es: { t: 'Tu único límite eres tú.', a: 'Anónimo' }, en: { t: 'Your only limit is you.', a: 'Anonymous' } },
  { es: { t: 'Sueña en grande y atrévete a fallar.', a: 'Norman Vaughan' }, en: { t: 'Dream big and dare to fail.', a: 'Norman Vaughan' } },
  { es: { t: 'La constancia vence lo que la dicha no alcanza.', a: 'Johann Wolfgang von Goethe' }, en: { t: 'Perseverance achieves what bliss cannot.', a: 'Johann Wolfgang von Goethe' } },
  { es: { t: 'Hoy es siempre el mejor día para empezar.', a: 'Anónimo' }, en: { t: 'Today is always the best day to start.', a: 'Anonymous' } },
  { es: { t: 'El trabajo duro vence al talento cuando el talento no trabaja duro.', a: 'Tim Notke' }, en: { t: "Hard work beats talent when talent doesn't work hard.", a: 'Tim Notke' } },
  { es: { t: 'Pequeños pasos cada día construyen grandes resultados.', a: 'Anónimo' }, en: { t: 'Small steps every day build big results.', a: 'Anonymous' } },
  { es: { t: 'La paciencia y la perseverancia tienen un efecto mágico.', a: 'John Quincy Adams' }, en: { t: 'Patience and perseverance have a magical effect.', a: 'John Quincy Adams' } },
  { es: { t: 'Convierte tus heridas en sabiduría.', a: 'Oprah Winfrey' }, en: { t: 'Turn your wounds into wisdom.', a: 'Oprah Winfrey' } },
  { es: { t: 'La mente lo es todo. En lo que piensas, te conviertes.', a: 'Buda' }, en: { t: 'The mind is everything. What you think you become.', a: 'Buddha' } },
  { es: { t: 'Enfócate en ser productivo en lugar de estar ocupado.', a: 'Tim Ferriss' }, en: { t: 'Focus on being productive instead of busy.', a: 'Tim Ferriss' } },
  { es: { t: 'El futuro pertenece a quienes creen en la belleza de sus sueños.', a: 'Eleanor Roosevelt' }, en: { t: 'The future belongs to those who believe in the beauty of their dreams.', a: 'Eleanor Roosevelt' } }
];

function dayOfYear(d) {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - start) / 86400000);
}

function renderDailyQuote() {
  const textEl = document.getElementById('quote-text-el');
  const authorEl = document.getElementById('quote-author-el');
  if (!textEl || !authorEl) return;
  const lang = state.settings.lang || 'es';
  const idx = dayOfYear(new Date()) % DAILY_QUOTES.length;
  const q = DAILY_QUOTES[idx][lang] || DAILY_QUOTES[idx].es;
  textEl.textContent = `"${q.t}"`;
  authorEl.textContent = q.a;
}

/* ==========================================
   RESUMEN ASISTENTE (banner, lee datos cada 4h)
   ========================================= */
// Construye un resumen real a partir del estado de la app: tareas pendientes,
// próximo evento, presupuesto del mes, compras y clima. Reemplaza el texto
// estático del banner "¿En qué te puedo asistir hoy?".
function renderAssistantDigest() {
  const welcomeDesc = document.getElementById('welcome-banner-desc');
  if (!welcomeDesc) return;
  const lang = state.settings.lang || 'es';
  const en = lang === 'en';

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const monthPrefix = todayStr.slice(0, 7);

  const tasks = state.tasks || [];
  const pending = tasks.filter(t => !t.completed);
  const highPending = pending.filter(t => t.priority === 'high');
  const overduePending = pending.filter(t => window.JarvisCore && JarvisCore.taskDueStatus(t, now) === 'overdue');

  // Próximo evento (hoy o futuro)
  const upcoming = (state.events || [])
    .filter(e => e.date && e.date >= todayStr)
    .sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  const nextEvent = upcoming[0];

  // Presupuesto del mes
  const budget = state.settings.monthlyBudget || 0;
  const spent = (state.expenses || [])
    .filter(e => e.date && e.date.startsWith(monthPrefix))
    .reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const remaining = budget - spent;

  const shoppingPending = (state.shopping || []).filter(s => !s.purchased);
  const money = (n) => formatCurrency(n, { compact: true });

  const parts = [];

  // Tareas
  if (pending.length === 0) {
    parts.push(en ? 'No tasks pending — you are all caught up.' : 'Sin tareas pendientes: estás al día.');
  } else {
    let s = en
      ? `You have ${pending.length} pending task${pending.length !== 1 ? 's' : ''}`
      : `Tienes ${pending.length} tarea${pending.length !== 1 ? 's' : ''} pendiente${pending.length !== 1 ? 's' : ''}`;
    if (highPending.length > 0) {
      s += en ? `, ${highPending.length} high-priority` : `, ${highPending.length} de alta prioridad`;
    }
    if (overduePending.length > 0) {
      s += en ? ` and ${overduePending.length} overdue` : ` y ${overduePending.length} vencida${overduePending.length !== 1 ? 's' : ''}`;
    }
    parts.push(s + '.');
  }

  // Próximo evento
  if (nextEvent) {
    const ev = new Date(nextEvent.date + 'T' + (nextEvent.time || '00:00'));
    const when = ev.toLocaleDateString(en ? 'en-US' : 'es-MX', { day: 'numeric', month: 'long' });
    const isToday = nextEvent.date === todayStr;
    if (en) {
      parts.push(`Next up: “${nextEvent.title}” ${isToday ? 'today' : 'on ' + when}${nextEvent.time ? ' at ' + nextEvent.time : ''}.`);
    } else {
      parts.push(`Próximo: «${nextEvent.title}» ${isToday ? 'hoy' : 'el ' + when}${nextEvent.time ? ' a las ' + nextEvent.time : ''}.`);
    }
  }

  // Presupuesto
  if (budget > 0) {
    if (remaining < 0) {
      parts.push(en
        ? `You're ${money(-remaining)} over your ${money(budget)} budget this month.`
        : `Vas ${money(-remaining)} por encima de tu presupuesto de ${money(budget)} este mes.`);
    } else {
      parts.push(en
        ? `This month you've spent ${money(spent)} of ${money(budget)} — ${money(remaining)} left.`
        : `Este mes llevas ${money(spent)} de ${money(budget)}; te quedan ${money(remaining)}.`);
    }
  }

  // Compras pendientes (solo si hay varias)
  if (shoppingPending.length >= 3) {
    parts.push(en
      ? `${shoppingPending.length} items waiting on your shopping list.`
      : `${shoppingPending.length} artículos esperan en tu lista de compras.`);
  }

  // Clima (si hay caché)
  if (state.weatherCache && typeof state.weatherCache.temp === 'number') {
    const c = state.weatherCache;
    parts.push(en
      ? `Outside: ${c.temp}°C, ${(c.desc || '').toLowerCase()}.`
      : `Afuera: ${c.temp}°C, ${(c.desc || '').toLowerCase()}.`);
  }

  welcomeDesc.textContent = parts.join(' ');
  welcomeDesc.removeAttribute('data-i18n'); // que translateDOM no lo pise
  state._digestStamp = Date.now();
}

function renderAgendaStrip() {
  const container = document.getElementById('day-flight-strip');
  if (!container || !window.JarvisCore) return;
  const lang = state.settings.lang || 'es';
  const labels = lang === 'en' ? ['Now', 'Next', 'Later'] : ['Ahora', 'Siguiente', 'Más tarde'];
  const items = JarvisCore.buildAgendaStrip(state, new Date(), lang);
  container.innerHTML = items.map((item, index) => `
    <button type="button" class="flight-slot ${escapeHtml(item.tone || 'normal')}" data-flight-index="${index}">
      <span class="flight-slot-index">${String(index + 1).padStart(2, '0')}</span>
      <span class="flight-slot-label">${labels[index]}</span>
      <span class="flight-slot-title">${escapeHtml(item.title || '')}</span>
      <span class="flight-slot-meta">${escapeHtml(item.meta || '')}</span>
    </button>
  `).join('');
  container.querySelectorAll('.flight-slot').forEach(button => {
    button.addEventListener('click', () => {
      const item = items[Number(button.dataset.flightIndex)];
      if (!item) return;
      switchView(item.view || 'dashboard');
      if (item.id) highlightStateItem(item);
      if (!item.id && item.kind === 'empty' && item.view === 'todo') openCommandPalette('tarea ');
    });
  });
}

function renderDashboard() {
  const lang = state.settings.lang || 'es';
  const hour = new Date().getHours();
  
  // 1. Dynamic Greeting based on time and language
  let greet = 'Buenas noches';
  if (lang === 'en') {
    greet = 'Good evening';
    if (hour >= 6 && hour < 12) greet = 'Good morning';
    else if (hour >= 12 && hour < 19) greet = 'Good afternoon';
  } else {
    if (hour >= 6 && hour < 12) greet = 'Buenos días';
    else if (hour >= 12 && hour < 19) greet = 'Buenas tardes';
  }
  const profileName = (state.settings.profileName || 'Darth').trim() || 'Darth';
  setGreeting(`${greet}, ${profileName}`);

  // 2. Set Date
  const dateLang = lang === 'en' ? 'en-US' : 'es-ES';
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dashboardDate.textContent = new Date().toLocaleDateString(dateLang, options);

  // 3. Stats update
  updateStatsAndWidgets();

  // 4. Trigger silent background sync if connected to Google Calendar
  if (state.googleAuth && state.googleAuth.accessToken && state.googleAuth.expiresAt > Date.now()) {
    syncGoogleCalendar(false);
  }

  // 5. Banner = resumen vivo de los datos de la app (se refresca cada 4h y aquí).
  renderAssistantDigest();

  // 6. Frase célebre del día (rota a diario).
  renderDailyQuote();
}

function updateStatsAndWidgets() {
  if (!statTasks) return;

  const lang = state.settings.lang || 'es';
  renderAgendaStrip();

  // Pending Tasks Count
  const pendingTasks = state.tasks.filter(t => !t.completed).length;
  animateCount(statTasks, pendingTasks);

  // Month Events Count
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthEvents = state.events.filter(e => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  }).length;
  animateCount(statEvents, monthEvents);

  // Average Savings Goal Progress Percentage
  if (state.savings.length > 0) {
    const totalProgress = state.savings.reduce((acc, goal) => {
      const pct = Math.min((goal.current / goal.target) * 100, 100);
      return acc + pct;
    }, 0);
    const avgPct = Math.round(totalProgress / state.savings.length);
    animateCount(statSavings, avgPct, '%');
  } else {
    animateCount(statSavings, 0, '%');
  }

  // Render Top 3 Urgent Tasks (High Priority, Pending)
  const urgentTasks = state.tasks
    .filter(t => !t.completed)
    .sort((a, b) => {
      const p = { high: 3, medium: 2, low: 1 };
      return p[b.priority] - p[a.priority];
    })
    .slice(0, 3);

  if (urgentTasks.length > 0) {
    quickTasksContainer.innerHTML = urgentTasks.map(t => {
      const prioStr = TRANSLATIONS[lang][`filter_${t.priority}`] || t.priority;
      const catKey = `cat_${t.category.toLowerCase()}`;
      const catStr = TRANSLATIONS[lang][catKey] || t.category;

      return `
        <div class="quick-item">
          <div class="quick-item-left">
            <span class="priority-badge priority-${t.priority}" style="font-size:0.65rem; padding: 2px 6px;">${prioStr}</span>
            <span>${escapeHtml(t.text)}</span>
          </div>
          <span class="todo-category-tag" style="font-size:0.65rem; padding: 2px 6px;">${catStr}</span>
        </div>
      `;
    }).join('');
  } else {
    const emptyTasksStr = lang === 'en' ? 'No urgent pending tasks!' : '¡No tienes tareas pendientes urgentes!';
    quickTasksContainer.innerHTML = `
      <div style="text-align:center; padding:15px; color:var(--text-muted); font-size:0.85rem;">
        ${emptyTasksStr}
      </div>
    `;
  }

  // Render Top 3 Upcoming Calendar Events (including Google Calendar synced events)
  const nowStr = new Date().toISOString().split('T')[0];
  const upcomingEvents = state.events
    .filter(e => e.date >= nowStr)
    .sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time))
    .slice(0, 3);

  if (upcomingEvents.length > 0) {
    quickEventContainer.innerHTML = upcomingEvents.map(ev => {
      const dateLang = lang === 'en' ? 'en-US' : 'es-ES';
      const eventDateFormatted = new Date(ev.date + 'T00:00:00').toLocaleDateString(dateLang, { day: 'numeric', month: 'short' });
      
      let colorClass = 'event-type-reminder';
      if (ev.type === 'event') colorClass = 'event-type-event';
      if (ev.type === 'travel') colorClass = 'event-type-travel';
      if (ev.type === 'birthday') colorClass = 'event-type-birthday';
      if (ev.type === 'important') colorClass = 'event-type-important';

      const atStr = lang === 'en' ? 'at' : 'a las';
      const hsStr = lang === 'en' ? '' : ' hs';

      return `
        <div class="event-item ${colorClass}" data-id="${escapeHtml(ev.id)}" style="margin-top: 8px; display: flex; justify-content: space-between; align-items: center; padding: 10px 14px;">
          <div class="event-details">
            <div class="event-item-title" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span>${escapeHtml(ev.title)}</span>
              ${ev.googleId ? `<span class="google-badge">Google</span>` : ''}
            </div>
            ${ev.description ? `<div class="event-item-desc" style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px; font-style: italic;">${escapeHtml(ev.description)}</div>` : ''}
            <div class="event-item-time">${eventDateFormatted} ${atStr} ${ev.time}${hsStr}</div>
          </div>
        </div>
      `;
    }).join('');
  } else {
    const emptyEventStr = lang === 'en' ? 'No upcoming events scheduled.' : 'No hay eventos agendados próximamente.';
    quickEventContainer.innerHTML = `
      <div style="text-align:center; padding:15px; color:var(--text-muted); font-size:0.85rem;">
        ${emptyEventStr}
      </div>
    `;
  }
}

/* ==========================================
   TODOS TASK MODULE
   ========================================= */
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoPriority = document.getElementById('todo-priority');
const todoCategory = document.getElementById('todo-category');
const todoDueDate = document.getElementById('todo-due-date');
const todoListContainer = document.getElementById('todo-list-container');
const filterBtns = document.querySelectorAll('.filter-btn');

let todoFilter = 'all';

if (todoForm) {
  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    
    const newTask = {
      id: 'task_' + Date.now(),
      text: text,
      priority: todoPriority.value,
      category: todoCategory.value,
      dueDate: todoDueDate ? todoDueDate.value : '',
      completed: false
    };

    state.tasks.push(newTask);
    saveState();
    renderTodos();
    todoInput.value = '';
    if (todoDueDate) todoDueDate.value = '';
  });
}

filterBtns.forEach(btn => {
  if (btn.getAttribute('data-filter')) {
    btn.addEventListener('click', () => {
      btn.parentElement.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      todoFilter = btn.getAttribute('data-filter');
      renderTodos();
    });
  }
});

function renderTodos() {
  if (!todoListContainer) return;

  const lang = state.settings.lang || 'es';

  let filtered = state.tasks;
  if (todoFilter === 'active') {
    filtered = state.tasks.filter(t => !t.completed);
  } else if (todoFilter === 'completed') {
    filtered = state.tasks.filter(t => t.completed);
  } else if (['high', 'medium', 'low'].includes(todoFilter)) {
    filtered = state.tasks.filter(t => t.priority === todoFilter);
  }
  const priorityRank = { high: 3, medium: 2, low: 1 };
  filtered = [...filtered].sort((a, b) => {
    if (!!a.completed !== !!b.completed) return a.completed ? 1 : -1;
    const aDue = a.dueDate || '9999-12-31';
    const bDue = b.dueDate || '9999-12-31';
    return aDue.localeCompare(bDue) || (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0);
  });

  if (filtered.length === 0) {
    const emptyStr = lang === 'en' ? 'No tasks found in this category.' : 'No se encontraron tareas en esta categoría.';
    todoListContainer.innerHTML = `
      <div style="text-align:center; padding:40px; color:var(--text-muted);">
        ${emptyStr}
      </div>
    `;
    return;
  }

  todoListContainer.innerHTML = filtered.map(t => {
    const prioStr = TRANSLATIONS[lang][`filter_${t.priority}`] || t.priority;
    const category = t.category || (lang === 'en' ? 'Personal' : 'Personal');
    const catKey = `cat_${category.toLowerCase()}`;
    const catStr = TRANSLATIONS[lang][catKey] || category;
    const dueStatus = window.JarvisCore ? JarvisCore.taskDueStatus(t, new Date()) : 'none';
    const dueLabel = window.JarvisCore ? JarvisCore.relativeDueLabel(t, new Date(), lang) : '';

    return `
      <div class="todo-item ${t.completed ? 'completed' : ''}" data-id="${t.id}">
        <div class="todo-item-left">
          <button type="button" class="custom-checkbox" onclick="toggleTask('${t.id}')" aria-label="${t.completed ? (lang === 'en' ? 'Mark pending' : 'Marcar pendiente') : (lang === 'en' ? 'Mark complete' : 'Marcar completada')}" aria-pressed="${t.completed}"></button>
          <span class="todo-item-text">${escapeHtml(t.text)}</span>
        </div>
        <div class="todo-item-meta">
          ${dueLabel ? `<span class="todo-item-due ${dueStatus}">${escapeHtml(dueLabel)}</span>` : ''}
          <span class="priority-badge priority-${t.priority}">${prioStr}</span>
          <span class="todo-category-tag">${catStr}</span>
        </div>
        <button class="btn-icon btn-delete" onclick="deleteTask('${t.id}')" aria-label="Eliminar tarea">
          ${SVG_ICONS.trash}
        </button>
      </div>
    `;
  }).join('');
}

function toggleTask(id) {
  state.tasks = state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveState();
  renderTodos();
}

function deleteTask(id) {
  stageCollectionDeletion('tasks', id, renderTodos, state.settings.lang === 'en' ? 'Task deleted' : 'Tarea eliminada');
}

/* ==========================================
   CALENDAR & EVENTS MODULE
   ========================================= */
const calMonthYear = document.getElementById('cal-month-year');
const calPrevBtn = document.getElementById('cal-prev');
const calNextBtn = document.getElementById('cal-next');
const calGrid = document.getElementById('calendar-grid-container');
const eventForm = document.getElementById('event-form');
const eventTitle = document.getElementById('event-title');
const eventDate = document.getElementById('event-date');
const eventTime = document.getElementById('event-time');
const eventType = document.getElementById('event-type');
const eventDesc = document.getElementById('event-desc');
const calendarEventsContainer = document.getElementById('calendar-events-container');

let calCurrentDate = new Date();
calCurrentDate.setDate(1);

const MONTHS_SPANISH = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];
const MONTHS_ENGLISH = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const WEEKDAYS_ES = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

if (calPrevBtn) calPrevBtn.addEventListener('click', () => adjustMonth(-1));
if (calNextBtn) calNextBtn.addEventListener('click', () => adjustMonth(1));

if (eventForm) {
  eventForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = eventTitle.value.trim();
    if (!title) return;

    const newEvent = {
      id: 'event_' + Date.now(),
      title: title,
      date: eventDate.value,
      time: eventTime.value || '12:00',
      type: eventType.value,
      description: eventDesc ? eventDesc.value.trim() : ''
    };

    state.events.push(newEvent);
    saveState();
    renderCalendar();
    triggerGoogleCalendarSyncIfConnected();
    
    eventTitle.value = '';
    eventDate.value = '';
    eventTime.value = '';
    if (eventDesc) eventDesc.value = '';
  });
}

function adjustMonth(offset) {
  calCurrentDate.setMonth(calCurrentDate.getMonth() + offset);
  renderCalendar();
}

function renderCalendar() {
  if (!calGrid) return;

  const lang = state.settings.lang || 'es';
  const year = calCurrentDate.getFullYear();
  const month = calCurrentDate.getMonth();

  const monthsArray = lang === 'en' ? MONTHS_ENGLISH : MONTHS_SPANISH;
  calMonthYear.textContent = `${monthsArray[month]} ${year}`;

  const weekdaysArray = lang === 'en' ? WEEKDAYS_EN : WEEKDAYS_ES;
  let html = weekdaysArray.map(day => `<div class="calendar-day-label">${day}</div>`).join('');

  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const prevMonthTotalDays = new Date(year, month, 0).getDate();

  // Padding start
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const dayNum = prevMonthTotalDays - i;
    html += `
      <div class="calendar-cell other-month">
        <span class="calendar-cell-num">${dayNum}</span>
        <div class="calendar-dots"></div>
      </div>
    `;
  }

  // Days of month
  const today = new Date();
  for (let day = 1; day <= totalDays; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

    const dayEvents = state.events.filter(e => e.date === dateStr);
    let dotsHtml = dayEvents.map(e => `
      <span class="calendar-dot dot-${e.type}" title="${escapeHtml(e.title)}"></span>
    `).join('');

    html += `
      <button type="button" class="calendar-cell ${isToday ? 'today' : ''}" onclick="selectCalendarDate('${dateStr}')" aria-label="${dayEvents.length ? `${day}, ${dayEvents.length} evento${dayEvents.length !== 1 ? 's' : ''}` : `Día ${day}`}">
        <span class="calendar-cell-num">${day}</span>
        <div class="calendar-dots">${dotsHtml}</div>
      </button>
    `;
  }

  // Padding end
  const totalCells = html.split('calendar-cell').length - 1;
  const remainingCells = 42 - totalCells;
  for (let day = 1; day <= remainingCells; day++) {
    html += `
      <div class="calendar-cell other-month">
        <span class="calendar-cell-num">${day}</span>
        <div class="calendar-dots"></div>
      </div>
    `;
  }

  calGrid.innerHTML = html;
  renderMonthEventsList(month, year);
}

function selectCalendarDate(dateStr) {
  eventDate.value = dateStr;
}

function renderMonthEventsList(month, year) {
  if (!calendarEventsContainer) return;

  const lang = state.settings.lang || 'es';
  const monthEvents = state.events
    .filter(e => {
      const d = new Date(e.date + 'T00:00:00');
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));

  if (monthEvents.length === 0) {
    const emptyStr = lang === 'en' ? 'No events scheduled this month.' : 'No hay eventos registrados en este mes.';
    calendarEventsContainer.innerHTML = `
      <div style="text-align:center; padding:15px; color:var(--text-muted); font-size:0.85rem;">
        ${emptyStr}
      </div>
    `;
    return;
  }

  calendarEventsContainer.innerHTML = monthEvents.map(e => {
    let colorClass = 'event-type-reminder';
    if (e.type === 'event') colorClass = 'event-type-event';
    if (e.type === 'travel') colorClass = 'event-type-travel';
    if (e.type === 'birthday') colorClass = 'event-type-birthday';
    if (e.type === 'important') colorClass = 'event-type-important';

    const dateLang = lang === 'en' ? 'en-US' : 'es-ES';
    const dayName = new Date(e.date + 'T00:00:00').toLocaleDateString(dateLang, { day: 'numeric', weekday: 'short' });
    const hsStr = lang === 'en' ? '' : ' hs';

    return `
      <div class="event-item ${colorClass}" data-id="${escapeHtml(e.id)}">
        <div class="event-details">
          <div class="event-item-title">${escapeHtml(e.title)}</div>
          ${e.description ? `<div class="event-item-desc" style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 3px; font-style: italic;">${escapeHtml(e.description)}</div>` : ''}
          <div class="event-item-time">${dayName} - ${e.time}${hsStr}</div>
        </div>
        <button class="btn-icon btn-delete" onclick="deleteEvent('${e.id}')" aria-label="Eliminar evento">
          ${SVG_ICONS.trash}
        </button>
      </div>
    `;
  }).join('');
}

function deleteEvent(id) {
  stageCollectionDeletion('events', id, renderCalendar, state.settings.lang === 'en' ? 'Event deleted' : 'Evento eliminado');
}

/* ==========================================
   SHOPPING LIST MODULE
   ========================================= */
const shoppingForm = document.getElementById('shopping-form');
const shoppingName = document.getElementById('shopping-name');
const shoppingPrice = document.getElementById('shopping-price');
const shoppingCategory = document.getElementById('shopping-category');
const shoppingListContainer = document.getElementById('shopping-list-container');
const shoppingTotal = document.getElementById('shopping-total');
const btnClearPurchased = document.getElementById('btn-clear-purchased');

if (shoppingForm) {
  shoppingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = shoppingName.value.trim();
    if (!name) return;

    const price = parseFloat(shoppingPrice.value) || 0;

    const newItem = {
      id: 'shop_' + Date.now(),
      name: name,
      price: price,
      category: shoppingCategory.value,
      purchased: false
    };

    state.shopping.push(newItem);
    saveState();
    renderShopping();

    shoppingName.value = '';
    shoppingPrice.value = '';
  });
}

if (btnClearPurchased) {
  btnClearPurchased.addEventListener('click', () => {
    const before = [...state.shopping];
    const removedCount = before.filter(item => item.purchased).length;
    if (!removedCount) {
      showToast(state.settings.lang === 'en' ? 'No purchased items to clear' : 'No hay compras completadas por limpiar');
      return;
    }
    state.shopping = state.shopping.filter(item => !item.purchased);
    saveState();
    renderShopping();
    showToast(state.settings.lang === 'en' ? `${removedCount} items cleared` : `${removedCount} artículos eliminados`, {
      actionLabel: state.settings.lang === 'en' ? 'Undo' : 'Deshacer',
      onAction: () => { state.shopping = before; saveState(); renderShopping(); }
    });
  });
}

function renderShopping() {
  if (!shoppingListContainer) return;

  const lang = state.settings.lang || 'es';

  if (state.shopping.length === 0) {
    const emptyStr = lang === 'en' ? 'Your shopping list is empty.' : 'Tu lista de compras está vacía.';
    shoppingListContainer.innerHTML = `
      <div style="text-align:center; padding:40px; color:var(--text-muted);">
        ${emptyStr}
      </div>
    `;
    shoppingTotal.textContent = formatCurrency(0);
    return;
  }

  shoppingListContainer.innerHTML = state.shopping.map(item => `
    <div class="shopping-item ${item.purchased ? 'purchased' : ''}" data-id="${escapeHtml(item.id)}">
      <div class="shopping-item-left">
        <button type="button" class="custom-checkbox" onclick="toggleShoppingItem('${item.id}')" aria-label="${item.purchased ? (lang === 'en' ? 'Mark unpurchased' : 'Marcar pendiente') : (lang === 'en' ? 'Mark purchased' : 'Marcar comprado')}" aria-pressed="${item.purchased}"></button>
        <div class="shopping-category-icon">
          ${SVG_ICONS[item.category] || SVG_ICONS.grocery}
        </div>
        <span class="shopping-item-name">${escapeHtml(item.name)}</span>
      </div>
      <div class="shopping-item-right">
        <span class="shopping-item-price">${formatCurrency(item.price)}</span>
        <button class="btn-icon btn-delete" onclick="deleteShoppingItem('${item.id}')" aria-label="Eliminar artículo">
          ${SVG_ICONS.trash}
        </button>
      </div>
    </div>
  `).join('');

  const total = state.shopping
    .filter(item => !item.purchased)
    .reduce((acc, item) => acc + item.price, 0);
  shoppingTotal.textContent = formatCurrency(total);
}

function toggleShoppingItem(id) {
  state.shopping = state.shopping.map(item => item.id === id ? { ...item, purchased: !item.purchased } : item);
  saveState();
  renderShopping();
}

function deleteShoppingItem(id) {
  stageCollectionDeletion('shopping', id, renderShopping, state.settings.lang === 'en' ? 'Shopping item deleted' : 'Artículo eliminado');
}

/* ==========================================
   TRAVEL PLANNER MODULE
   ========================================= */
const travelForm = document.getElementById('travel-form');
const travelDest = document.getElementById('travel-dest');
const travelStart = document.getElementById('travel-start');
const travelTransport = document.getElementById('travel-transport');
const travelHotel = document.getElementById('travel-hotel');
const travelGridContainer = document.getElementById('travel-grid-container');

if (travelForm) {
  travelForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = travelDest.value.trim();
    if (!dest) return;

    const lang = state.settings.lang || 'es';
    const newTrip = {
      id: 'trip_' + Date.now(),
      dest: dest,
      startDate: travelStart.value,
      transport: travelTransport.value || (lang === 'en' ? 'Not specified' : 'No especificado'),
      hotel: travelHotel.value || (lang === 'en' ? 'Not specified' : 'No especificado'),
      packingList: [
        { id: 'p_init_1', text: lang === 'en' ? 'Documents & ID' : 'Documentos e ID', packed: false },
        { id: 'p_init_2', text: lang === 'en' ? 'Phone chargers' : 'Cargadores de celular', packed: false },
        { id: 'p_init_3', text: lang === 'en' ? 'Underwear' : 'Ropa interior', packed: false }
      ]
    };

    state.trips.push(newTrip);

    // Add trip to events
    const tripEvent = {
      id: 'event_trip_' + newTrip.id,
      title: lang === 'en' ? `Trip to ${dest}` : `Viaje a ${dest}`,
      date: travelStart.value,
      time: '08:00',
      type: 'travel'
    };
    state.events.push(tripEvent);

    saveState();
    renderTravel();

    travelDest.value = '';
    travelStart.value = '';
    travelTransport.value = '';
    travelHotel.value = '';
  });
}

function renderTravel() {
  if (!travelGridContainer) return;

  const lang = state.settings.lang || 'es';

  if (state.trips.length === 0) {
    const emptyStr = lang === 'en' ? 'No travel plans scheduled currently.' : 'No tienes viajes planificados actualmente.';
    travelGridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:40px; color:var(--text-muted);">
        ${emptyStr}
      </div>
    `;
    return;
  }

  travelGridContainer.innerHTML = state.trips.map(trip => {
    const dateLang = lang === 'en' ? 'en-US' : 'es-ES';
    const formattedDate = new Date(trip.startDate + 'T00:00:00').toLocaleDateString(dateLang, { day: 'numeric', month: 'long', year: 'numeric' });
    
    const packingHtml = trip.packingList.map(item => `
      <div class="packing-item ${item.packed ? 'packed' : ''}">
        <div class="packing-item-left">
          <button type="button" class="custom-checkbox" onclick="togglePackingItem('${trip.id}', '${item.id}')" aria-label="${item.packed ? (lang === 'en' ? 'Mark unpacked' : 'Marcar sin empacar') : (lang === 'en' ? 'Mark packed' : 'Marcar empacado')}" aria-pressed="${item.packed}"></button>
          <span class="packing-text">${escapeHtml(item.text)}</span>
        </div>
        <button class="btn-icon" style="width:24px; height:24px; border:none; background:transparent;" onclick="deletePackingItem('${trip.id}', '${item.id}')">
          <svg viewBox="0 0 24 24" style="width:14px; height:14px;"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="var(--text-muted)"/></svg>
        </button>
      </div>
    `).join('');

    const transportLabel = lang === 'en' ? 'Transport' : 'Transporte';
    const lodgingLabel = lang === 'en' ? 'Accommodation' : 'Alojamiento';
    const packingLabel = lang === 'en' ? 'Packing List' : 'Lista de Equipaje';
    const addPlaceholder = lang === 'en' ? 'Add item to packing?' : '¿Añadir artículo al equipaje?';
    const addBtnStr = lang === 'en' ? 'Add' : 'Añadir';

    return `
      <div class="glass-card trip-card" data-id="${escapeHtml(trip.id)}">
        <div class="trip-header">
          <div>
            <span class="trip-dest">${escapeHtml(trip.dest)}</span>
            <div class="trip-dates">${formattedDate}</div>
          </div>
          <button class="btn-icon btn-delete" onclick="deleteTrip('${trip.id}')" aria-label="Eliminar viaje">
            ${SVG_ICONS.trash}
          </button>
        </div>

        <div class="trip-details">
          <div class="trip-detail-row">
            <span class="trip-detail-label">${transportLabel}</span>
            <span class="trip-detail-val">${escapeHtml(trip.transport)}</span>
          </div>
          <div class="trip-detail-row">
            <span class="trip-detail-label">${lodgingLabel}</span>
            <span class="trip-detail-val">${escapeHtml(trip.hotel)}</span>
          </div>
        </div>

        <div class="trip-packing-section">
          <div class="trip-packing-title">
            <span>${packingLabel}</span>
            <span style="font-size:0.75rem; color:var(--accent-purple);">
              (${trip.packingList.filter(p => p.packed).length}/${trip.packingList.length})
            </span>
          </div>
          
          <div class="trip-packing-list">
            ${packingHtml}
          </div>

          <div class="input-group" style="margin-bottom:0; margin-top:8px; gap:8px;">
            <input type="text" id="add-pack-input-${trip.id}" class="input-style" style="padding:8px 12px; font-size:0.8rem; border-radius:8px;" placeholder="${addPlaceholder}">
            <button class="btn-primary" style="padding:8px 14px; font-size:0.8rem; border-radius:8px;" onclick="addPackingItem('${trip.id}')">${addBtnStr}</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function togglePackingItem(tripId, itemId) {
  state.trips = state.trips.map(trip => {
    if (trip.id === tripId) {
      return {
        ...trip,
        packingList: trip.packingList.map(item => item.id === itemId ? { ...item, packed: !item.packed } : item)
      };
    }
    return trip;
  });
  saveState();
  renderTravel();
}

function addPackingItem(tripId) {
  const input = document.getElementById(`add-pack-input-${tripId}`);
  const text = input.value.trim();
  if (!text) return;

  state.trips = state.trips.map(trip => {
    if (trip.id === tripId) {
      return {
        ...trip,
        packingList: [...trip.packingList, { id: 'p_' + Date.now(), text: text, packed: false }]
      };
    }
    return trip;
  });

  saveState();
  renderTravel();
}

function deletePackingItem(tripId, itemId) {
  state.trips = state.trips.map(trip => {
    if (trip.id === tripId) {
      return {
        ...trip,
        packingList: trip.packingList.filter(item => item.id !== itemId)
      };
    }
    return trip;
  });
  saveState();
  renderTravel();
}

function deleteTrip(id) {
  state.trips = state.trips.filter(trip => trip.id !== id);
  state.events = state.events.filter(e => e.id !== `event_trip_${id}`);
  saveState();
  renderTravel();
}

/* ==========================================
   SAVINGS PLANNER MODULE
   ========================================= */
const savingsForm = document.getElementById('savings-form');
const savingsName = document.getElementById('savings-name');
const savingsTarget = document.getElementById('savings-target');
const savingsCurrent = document.getElementById('savings-current');
const savingsGridContainer = document.getElementById('savings-grid-container');

if (savingsForm) {
  savingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = savingsName.value.trim();
    if (!name) return;

    const target = parseFloat(savingsTarget.value) || 0;
    const current = parseFloat(savingsCurrent.value) || 0;

    const newGoal = {
      id: 'save_' + Date.now(),
      name: name,
      target: target,
      current: current
    };

    state.savings.push(newGoal);
    saveState();
    renderSavings();

    savingsName.value = '';
    savingsTarget.value = '';
    savingsCurrent.value = '0';
  });
}

function renderSavings() {
  if (!savingsGridContainer) return;

  const lang = state.settings.lang || 'es';

  if (state.savings.length === 0) {
    const emptyStr = lang === 'en' 
      ? 'You have not defined savings goals. Set your first financial target above!' 
      : 'No has definido metas de ahorro. ¡Define tu primer objetivo financiero arriba!';
    savingsGridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:40px; color:var(--text-muted);">
        ${emptyStr}
      </div>
    `;
    return;
  }

  savingsGridContainer.innerHTML = state.savings.map(goal => {
    const pct = Math.min((goal.current / goal.target) * 100, 100).toFixed(0);
    const savedStr = lang === 'en' ? 'Saved' : 'Ahorrado';
    const targetStr = lang === 'en' ? 'Target' : 'Objetivo';
    const depositStr = lang === 'en' ? '+ Deposit' : '+ Depositar';
    const withdrawStr = lang === 'en' ? '- Withdraw' : '- Retirar';

    return `
      <div class="glass-card savings-card" data-id="${escapeHtml(goal.id)}">
        <div class="savings-header">
          <span class="savings-title">${escapeHtml(goal.name)}</span>
          <button class="btn-icon btn-delete" onclick="deleteSavingsGoal('${goal.id}')" aria-label="Eliminar meta">
            ${SVG_ICONS.trash}
          </button>
        </div>

        <div class="savings-amounts">
          <span>${savedStr}: <span class="savings-amount-val">${formatCurrency(goal.current)}</span></span>
          <span>${targetStr}: <span class="savings-amount-val">${formatCurrency(goal.target)}</span></span>
        </div>

        <div class="savings-progress-container">
          <div class="savings-progress-bar" style="width: ${pct}%;"></div>
        </div>

        <div class="savings-actions">
          <button class="savings-btn savings-btn-deposit" onclick="modifySavings('${goal.id}', true)">${depositStr}</button>
          <button class="savings-btn" onclick="modifySavings('${goal.id}', false)">${withdrawStr}</button>
        </div>
        
        <span style="position:absolute; bottom:12px; right:15px; font-size:0.75rem; color:var(--accent-teal); font-weight:700;">${pct}%</span>
      </div>
    `;
  }).join('');
}

function modifySavings(id, isDeposit) {
  const goal = state.savings.find(g => g.id === id);
  if (!goal) return;

  const lang = state.settings.lang || 'es';

  const actionText = isDeposit 
    ? (lang === 'en' ? 'deposit' : 'depositar') 
    : (lang === 'en' ? 'withdraw' : 'retirar');
  
  const promptText = lang === 'en'
    ? `How much money do you want to ${actionText} for "${goal.name}"?`
    : `¿Cuánto dinero deseas ${actionText} para la meta "${goal.name}"?`;

  const val = prompt(promptText);
  const amount = parseFloat(val);

  if (isNaN(amount) || amount <= 0) return;

  if (isDeposit) {
    goal.current += amount;
  } else {
    if (amount > goal.current) {
      const errorMsg = lang === 'en'
        ? 'You cannot withdraw more than the currently accumulated savings.'
        : 'No puedes retirar más dinero del acumulado actual.';
      alert(errorMsg);
      return;
    }
    goal.current -= amount;
  }

  saveState();
  renderSavings();
}

function deleteSavingsGoal(id) {
  stageCollectionDeletion('savings', id, renderSavings, state.settings.lang === 'en' ? 'Savings goal deleted' : 'Meta eliminada');
}

/* ==========================================
   SETTINGS MODULE
   ========================================= */
const settingsLangSelect = document.getElementById('settings-lang-select');
const settingsThemeSelect = document.getElementById('settings-theme-select');
const settingsMotionSelect = document.getElementById('settings-motion-select');
const settingsApiKeyInput = document.getElementById('settings-api-key');
const settingsModelSelect = document.getElementById('settings-model-select');
const settingsApiUrlInput = document.getElementById('settings-api-url');
const settingsTelegramTokenInput = document.getElementById('settings-telegram-token');
const settingsProfileNameInput = document.getElementById('settings-profile-name');
const settingsCurrencySelect = document.getElementById('settings-currency-select');
const btnSaveSettings = document.getElementById('btn-save-settings');

function updateThemeChoiceState(themeName) {
  document.querySelectorAll('[data-theme-choice]').forEach(button => {
    const active = button.dataset.themeChoice === themeName;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

if (settingsThemeSelect) {
  settingsThemeSelect.addEventListener('change', () => {
    state.settings.theme = THEME_NAMES.includes(settingsThemeSelect.value) ? settingsThemeSelect.value : 'default';
    saveState();
    applyTheme(state.settings.theme);
  });
}

document.querySelectorAll('[data-theme-choice]').forEach(button => {
  button.addEventListener('click', () => {
    if (!settingsThemeSelect) return;
    settingsThemeSelect.value = button.dataset.themeChoice;
    settingsThemeSelect.dispatchEvent(new Event('change', { bubbles: true }));
  });
});

if (settingsMotionSelect) {
  settingsMotionSelect.addEventListener('change', () => {
    state.settings.motion = MOTION_MODES.includes(settingsMotionSelect.value)
      ? settingsMotionSelect.value
      : 'cinematic';
    saveState();
    applyTheme(state.settings.theme);
  });
}

function renderSettingsView() {
  if (!settingsLangSelect) return;

  // Pre-fill inputs with current state settings
  settingsLangSelect.value = state.settings.lang || 'es';
  settingsThemeSelect.value = state.settings.theme || 'default';
  if (settingsMotionSelect) settingsMotionSelect.value = state.settings.motion || 'cinematic';
  updateThemeChoiceState(state.settings.theme || 'default');
  settingsApiKeyInput.value = state.settings.apiKey || '';
  settingsModelSelect.value = state.settings.model || 'deepseek-chat';
  settingsApiUrlInput.value = state.settings.apiUrl || 'https://api.deepseek.com/v1';
  if (settingsTelegramTokenInput) {
    settingsTelegramTokenInput.value = state.settings.telegramToken || '';
  }
  if (settingsProfileNameInput) settingsProfileNameInput.value = state.settings.profileName || 'Darth';
  if (settingsCurrencySelect) settingsCurrencySelect.value = state.settings.currency || 'MXN';
  const settingsBudgetInput = document.getElementById('settings-budget-input');
  if (settingsBudgetInput) {
    settingsBudgetInput.value = state.settings.monthlyBudget || 1000;
  }
  const settingsWeatherCityInput = document.getElementById('settings-weather-city-input');
  if (settingsWeatherCityInput) {
    settingsWeatherCityInput.value = state.settings.weatherCity || 'Ciudad de México, México';
  }

  updateDataVaultStatus();

  translateDOM();
  renderGoogleCalendarStatus();
}

if (btnSaveSettings) {
  btnSaveSettings.addEventListener('click', () => {
    state.settings.lang = settingsLangSelect.value;
    state.settings.theme = settingsThemeSelect.value;
    if (settingsMotionSelect) state.settings.motion = settingsMotionSelect.value;
    state.settings.apiKey = settingsApiKeyInput.value.trim();
    state.settings.model = settingsModelSelect.value;
    state.settings.apiUrl = settingsApiUrlInput.value.trim();
    if (settingsTelegramTokenInput) {
      state.settings.telegramToken = settingsTelegramTokenInput.value.trim();
    }
    if (settingsProfileNameInput) {
      state.settings.profileName = settingsProfileNameInput.value.trim() || 'Darth';
    }
    if (settingsCurrencySelect) state.settings.currency = settingsCurrencySelect.value || 'MXN';
    const settingsBudgetInput = document.getElementById('settings-budget-input');
    if (settingsBudgetInput) {
      state.settings.monthlyBudget = parseFloat(settingsBudgetInput.value) || 1000;
    }
    const settingsWeatherCityInput = document.getElementById('settings-weather-city-input');
    if (settingsWeatherCityInput) {
      const oldCity = state.settings.weatherCity;
      state.settings.weatherCity = settingsWeatherCityInput.value.trim() || 'Ciudad de México, México';
      if (state.settings.weatherCity !== oldCity) {
        updateWeatherInfo(true);
      }
    }

    saveState();
    
    // Apply visual styling theme instantly
    applyTheme(state.settings.theme);

    // Apply language changes
    translateDOM();
    
    // Sync settings with backend server
    sendSettingsToServer();

    const successMsg = state.settings.lang === 'en' 
      ? 'Settings saved successfully!' 
      : '¡Configuración guardada exitosamente!';
    showToast(successMsg);

    // Refresh dashboard layout to reflect language
    renderDashboard();
    renderShopping();
    renderSavings();
    renderExpenses();
    updateStatsAndWidgets();
  });
}

/* ==========================================
   AI ASSISTANT CHAT MODULE (DeepSeek integration)
   ========================================= */
const aiChatToggleBtn = document.getElementById('ai-chat-btn-toggle');
const aiChatWindow = document.getElementById('ai-chat-window-el');
const aiChatBody = document.getElementById('ai-chat-body-el');
const aiChatInput = document.getElementById('ai-chat-input-el');
const aiChatSendBtn = document.getElementById('ai-chat-send-btn');

let chatHistory = [];

if (aiChatToggleBtn) {
  aiChatToggleBtn.addEventListener('click', () => {
    setChatOpen(!aiChatWindow.classList.contains('active'));
  });
}

function setChatOpen(open) {
  if (!aiChatWindow || !aiChatToggleBtn) return;
  aiChatToggleBtn.setAttribute('aria-expanded', String(open));
  aiChatToggleBtn.setAttribute('aria-label', open ? 'Cerrar asistente Jarvis' : 'Abrir asistente Jarvis');
  if (open) {
    aiChatWindow.hidden = false;
    aiChatWindow.classList.remove('is-closing');
    requestAnimationFrame(() => requestAnimationFrame(() => aiChatWindow.classList.add('active')));
    if (aiChatBody.children.length === 0) sendBotMessage(getAiWelcomeMessage());
    window.setTimeout(() => aiChatInput && aiChatInput.focus(), 240);
  } else {
    aiChatWindow.classList.remove('active');
    aiChatWindow.classList.add('is-closing');
    const hide = () => {
      if (aiChatWindow.classList.contains('active')) return;
      aiChatWindow.hidden = true;
      aiChatWindow.classList.remove('is-closing');
    };
    aiChatWindow.addEventListener('transitionend', hide, { once: true });
    window.setTimeout(hide, 420);
    aiChatToggleBtn.focus();
  }
}

if (aiChatSendBtn) {
  aiChatSendBtn.addEventListener('click', handleUserSendMessage);
}

if (aiChatInput) {
  aiChatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleUserSendMessage();
    }
  });
}

function getAiWelcomeMessage() {
  const lang = state.settings.lang || 'es';
  return lang === 'en'
    ? 'Hello! I am Jarvis, your personal AI assistant. You can give me commands like: "Add buy milk to shopping list", "Schedule UI meeting tomorrow at 10am", "Create a task complete report with high priority", or "Deposit 200 dollars to Japan trip savings goal". How can I help you today?'
    : '¡Hola! Soy Jarvis, tu asistente AI. Puedes darme órdenes como: "Agrega comprar leche a la lista de compras", "Programa reunión de UI mañana a las 10am", "Crea una tarea completar reporte con prioridad alta", o "Deposita 200 dólares en la meta de ahorro Viaje a Japón". ¿En qué te asisto hoy?';
}

function sendBotMessage(text, isError = false) {
  const msgEl = document.createElement('div');
  msgEl.className = `ai-message bot ${isError ? 'system-error' : ''}`;
  msgEl.textContent = text;
  aiChatBody.appendChild(msgEl);
  aiChatBody.scrollTop = aiChatBody.scrollHeight;
}

function handleUserSendMessage() {
  const promptText = aiChatInput.value.trim();
  if (!promptText) return;

  // 1. Render User message in UI
  const msgEl = document.createElement('div');
  msgEl.className = 'ai-message user';
  msgEl.textContent = promptText;
  aiChatBody.appendChild(msgEl);
  renderedMessagesCount++;
  aiChatInput.value = '';
  aiChatBody.scrollTop = aiChatBody.scrollHeight;

  // 2. Add Typing indicator
  const typingEl = document.createElement('div');
  typingEl.className = 'ai-message bot';
  typingEl.id = 'ai-typing-indicator';
  typingEl.innerHTML = `
    <div class="typing-indicator">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  aiChatBody.appendChild(typingEl);
  aiChatBody.scrollTop = aiChatBody.scrollHeight;

  // 3. Make LLM API call
  callDeepSeekApi(promptText);
}

async function callDeepSeekApi(userMessage) {
  const lang = state.settings.lang || 'es';
  
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: userMessage,
        sessionKey: 'web-chat'
      })
    });

    // Remove typing animation
    document.getElementById('ai-typing-indicator')?.remove();

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const resData = await response.json();
    
    // Render text response from AI
    sendBotMessage(resData.message || (lang === 'en' ? 'Action ready for confirmation.' : 'Acción lista para confirmar.'));
    renderedMessagesCount++;

    // Execute state commands if present
    if (resData.command) {
      executeAiCommand(resData.command);
    }

  } catch (err) {
    document.getElementById('ai-typing-indicator')?.remove();
    console.error('Error calling local Jarvis Lite API:', err);
    const errText = lang === 'en'
      ? 'Sorry, there was an error processing your request. Please ensure the local server is running.'
      : 'Lo siento, ocurrió un error al procesar tu solicitud. Asegúrate de que el servidor local está activo.';
    sendBotMessage(errText, true);
  }
}

function cleanJsonResponse(rawText) {
  // Strip out markdown code block characters if present
  let clean = rawText.trim();
  if (clean.startsWith('```json')) {
    clean = clean.substring(7);
  } else if (clean.startsWith('```')) {
    clean = clean.substring(3);
  }
  if (clean.endsWith('```')) {
    clean = clean.substring(0, clean.length - 3);
  }
  return clean.trim();
}

function describeAiCommand(command) {
  const data = (command && command.data) || {};
  const lang = state.settings.lang || 'es';
  const en = lang === 'en';
  const labels = {
    add_task: en ? `Create task “${data.text || ''}”` : `Crear tarea «${data.text || ''}»`,
    add_event: en ? `Create event “${data.title || ''}”` : `Crear evento «${data.title || ''}»`,
    add_shopping: en ? `Add “${data.name || ''}” to shopping` : `Agregar «${data.name || ''}» a compras`,
    add_trip: en ? `Create trip to ${data.dest || ''}` : `Crear viaje a ${data.dest || ''}`,
    add_savings: en ? `Create savings goal “${data.name || ''}”` : `Crear meta «${data.name || ''}»`,
    deposit_savings: en ? `Deposit ${formatCurrency(data.amount || 0)}` : `Depositar ${formatCurrency(data.amount || 0)}`,
    add_expense: en ? `Record expense ${formatCurrency(data.amount || 0)} · ${data.description || ''}` : `Registrar gasto ${formatCurrency(data.amount || 0)} · ${data.description || ''}`
  };
  return labels[command && command.action] || (en ? 'Apply Jarvis action' : 'Aplicar acción de Jarvis');
}

function executeAiCommand(command) {
  if (!command || !command.action) return;
  const lang = state.settings.lang || 'es';
  showToast(describeAiCommand(command), {
    actionLabel: lang === 'en' ? 'Confirm' : 'Confirmar',
    duration: 15000,
    onAction: () => {
      const before = JSON.stringify(state);
      applyAiCommand(command);
      showToast(lang === 'en' ? 'Jarvis action applied' : 'Acción de Jarvis aplicada', {
        actionLabel: lang === 'en' ? 'Undo' : 'Deshacer',
        onAction: () => {
          state = JSON.parse(before);
          saveState();
          switchView(currentView);
        }
      });
    }
  });
}

function applyAiCommand(command) {
  const { action, data } = command;
  const lang = state.settings.lang || 'es';

  switch (action) {
    case 'add_task':
      if (data && data.text) {
        state.tasks.push({
          id: 'task_' + Date.now(),
          text: data.text,
          priority: data.priority || 'medium',
          category: data.category || 'Personal',
          dueDate: data.dueDate || '',
          completed: false
        });
        saveState();
        if (currentView === 'todo') renderTodos();
      }
      break;

    case 'add_event':
      if (data && data.title && data.date) {
        state.events.push({
          id: 'event_' + Date.now(),
          title: data.title,
          date: data.date,
          time: data.time || '12:00',
          type: data.type || 'reminder',
          description: data.description || ''
        });
        saveState();
        if (currentView === 'calendar') renderCalendar();
        triggerGoogleCalendarSyncIfConnected();
      }
      break;

    case 'add_shopping':
      if (data && data.name) {
        state.shopping.push({
          id: 'shop_' + Date.now(),
          name: data.name,
          price: data.price || 0.0,
          category: data.category || 'grocery',
          purchased: false
        });
        saveState();
        if (currentView === 'shopping') renderShopping();
      }
      break;

    case 'add_trip':
      if (data && data.dest && data.startDate) {
        const defaultHotel = lang === 'en' ? 'Not specified' : 'No especificado';
        const newTrip = {
          id: 'trip_' + Date.now(),
          dest: data.dest,
          startDate: data.startDate,
          transport: data.transport || defaultHotel,
          hotel: data.hotel || defaultHotel,
          packingList: [
            { id: 'p_init_1', text: lang === 'en' ? 'Documents & ID' : 'Documentos e ID', packed: false },
            { id: 'p_init_2', text: lang === 'en' ? 'Phone chargers' : 'Cargadores de celular', packed: false }
          ]
        };
        state.trips.push(newTrip);
        
        // Match calendar event
        state.events.push({
          id: 'event_trip_' + newTrip.id,
          title: lang === 'en' ? `Trip to ${data.dest}` : `Viaje a ${data.dest}`,
          date: data.startDate,
          time: '08:00',
          type: 'travel'
        });

        saveState();
        if (currentView === 'travel') renderTravel();
        if (currentView === 'calendar') renderCalendar();
      }
      break;

    case 'add_savings':
      if (data && data.name && data.target) {
        state.savings.push({
          id: 'save_' + Date.now(),
          name: data.name,
          target: Number(data.target) || 0,
          current: Number(data.current) || 0
        });
        saveState();
        if (currentView === 'savings') renderSavings();
      }
      break;

    case 'deposit_savings':
      if (data && data.name_query && data.amount) {
        // Query search
        const query = data.name_query.toLowerCase();
        const goal = state.savings.find(g => g.name.toLowerCase().includes(query));
        if (goal) {
          // Coerce: el agente suele mandar montos como texto; sin Number() esto
          // concatenaría strings y rompería los cálculos/renders posteriores.
          goal.current = (Number(goal.current) || 0) + (Number(data.amount) || 0);
          saveState();
          if (currentView === 'savings') renderSavings();
        }
      }
      break;

    case 'add_expense':
      if (data && data.description && data.amount) {
        state.expenses = state.expenses || [];
        state.expenses.push({
          id: 'ex_' + Date.now(),
          description: data.description,
          // Coerce a número SIEMPRE: un amount string (típico de Ghost) rompía
          // renderExpenses (.toFixed) y los gastos nuevos no se mostraban.
          amount: Number(data.amount) || 0,
          date: data.date || new Date().toISOString().split('T')[0],
          category: data.category || 'other',
          method: data.method || 'cash'
        });
        saveState();
        if (currentView === 'expenses') renderExpenses();
      }
      break;
    
    default:
      console.log('Unknown command structure:', command);
      break;
  }
}

// Handler for quick suggestion chips
function quickAiCommand(chipId) {
  const lang = state.settings.lang || 'es';
  let cmd = 'Comprar café';
  if (chipId === 1) {
    cmd = lang === 'en' ? 'Buy coffee' : 'Comprar café';
  } else if (chipId === 2) {
    cmd = lang === 'en' ? 'Schedule meeting tomorrow at 3pm' : 'Programar reunión mañana a las 3pm';
  } else if (chipId === 3) {
    cmd = lang === 'en' ? 'Add savings goal MacBook Pro $2000' : 'Añadir meta de ahorro MacBook Pro $2000';
  }
  
  aiChatInput.value = cmd;
  handleUserSendMessage();
}

/* ==========================================
   EXPENSES MODULE
   ========================================= */
function renderExpenses() {
  const lang = state.settings.lang || 'es';
  const totalSpentEl = document.getElementById('exp-total-spent');
  const remainingBudgetEl = document.getElementById('exp-remaining-budget');
  const largestSpentEl = document.getElementById('exp-largest-spent');
  const budgetProgressBar = document.getElementById('exp-budget-progress-bar');
  const budgetIconWrap = document.getElementById('exp-budget-icon-wrap');
  const categoriesContainer = document.getElementById('exp-categories-container');
  const historyContainer = document.getElementById('exp-history-container');
  const inputDate = document.getElementById('exp-input-date');

  if (!totalSpentEl) return;

  // Set current date input default
  if (inputDate && !inputDate.value) {
    inputDate.value = new Date().toISOString().split('T')[0];
  }

  const expenses = state.expenses || [];
  const monthlyBudget = state.settings.monthlyBudget || 1000;

  // 1. Compute stats (filtered for current calendar month/year)
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const currentMonthExpenses = expenses.filter(e => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalSpent = currentMonthExpenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const remainingBudget = monthlyBudget - totalSpent;
  const largestSpent = currentMonthExpenses.length > 0
    ? Math.max(...currentMonthExpenses.map(e => Number(e.amount) || 0))
    : 0.0;

  // Render stats values
  totalSpentEl.textContent = formatCurrency(totalSpent);
  remainingBudgetEl.textContent = formatCurrency(remainingBudget);
  largestSpentEl.textContent = formatCurrency(largestSpent);

  // Budget progress bar and style
  const budgetPct = Math.min((totalSpent / monthlyBudget) * 100, 100);
  if (budgetProgressBar) {
    budgetProgressBar.style.width = `${budgetPct}%`;
    if (budgetPct >= 85) {
      budgetProgressBar.style.background = '#f43f5e'; // Warning red
      if (budgetIconWrap) {
        budgetIconWrap.style.background = 'rgba(244, 63, 94, 0.15)';
        budgetIconWrap.style.color = '#f43f5e';
      }
    } else {
      budgetProgressBar.style.background = 'var(--accent-teal)'; // Teal
      if (budgetIconWrap) {
        budgetIconWrap.style.background = 'rgba(45, 212, 191, 0.15)';
        budgetIconWrap.style.color = 'var(--accent-teal)';
      }
    }
  }

  // 2. Render category analysis breakdown
  const categoryTotals = {
    food: 0,
    transport: 0,
    services: 0,
    entertainment: 0,
    other: 0
  };

  currentMonthExpenses.forEach(e => {
    const cat = e.category || 'other';
    const amt = Number(e.amount) || 0;
    if (typeof categoryTotals[cat] !== 'undefined') {
      categoryTotals[cat] += amt;
    } else {
      categoryTotals.other += amt;
    }
  });

  const dict = TRANSLATIONS[lang] || {};
  let categoriesHTML = '';
  Object.keys(categoryTotals).forEach(cat => {
    const catTotal = categoryTotals[cat];
    const catPct = totalSpent > 0 ? (catTotal / totalSpent) * 100 : 0;
    const catNameKey = `exp_cat_${cat}`;
    const catLabel = dict[catNameKey] || cat;

    categoriesHTML += `
      <div class="category-progress-item">
        <div class="category-progress-header">
          <span>${catLabel}</span>
          <span>${formatCurrency(catTotal)} (${Math.round(catPct)}%)</span>
        </div>
        <div class="category-progress-bar-wrap">
          <div class="category-progress-bar bar-${cat}" style="width: ${catPct}%;"></div>
        </div>
      </div>
    `;
  });
  categoriesContainer.innerHTML = categoriesHTML;

  // 3. Render transactions list history (sorted newest date first)
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date + 'T00:00:00') - new Date(a.date + 'T00:00:00'));
  let historyHTML = '';
  
  if (sortedExpenses.length === 0) {
    historyHTML = `<div style="text-align:center; padding: 20px; color: var(--text-muted); font-size:0.9rem;">${lang === 'en' ? 'No expenses recorded yet.' : 'No hay gastos registrados aún.'}</div>`;
  } else {
    const icons = {
      food: '🍕',
      transport: '🚗',
      services: '🔌',
      entertainment: '🍿',
      other: '📦'
    };

    sortedExpenses.forEach(e => {
      const cat = e.category || 'other';
      const icon = icons[cat] || '📦';
      const methodLabel = dict[`exp_method_${e.method}`] || e.method || '';

      historyHTML += `
        <div class="expense-item" data-id="${escapeHtml(e.id)}">
          <div class="expense-details-left">
            <div class="expense-icon-wrap">${icon}</div>
            <div class="expense-text-wrap">
              <span class="expense-title">${escapeHtml(e.description || '')}</span>
              <span class="expense-meta-info">
                <span>${e.date || ''}</span>
                <span class="expense-method-badge">${methodLabel}</span>
              </span>
            </div>
          </div>
          <div class="expense-value-right">
            <span class="expense-amount">${formatCurrency(Number(e.amount) || 0)}</span>
            <button class="expense-delete-btn" onclick="deleteExpense('${e.id}')" aria-label="Eliminar gasto">
              <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          </div>
        </div>
      `;
    });
  }
  historyContainer.innerHTML = historyHTML;
}

function addExpense() {
  const descEl = document.getElementById('exp-input-desc');
  const amountEl = document.getElementById('exp-input-amount');
  const dateEl = document.getElementById('exp-input-date');
  const categoryEl = document.getElementById('exp-input-category');
  const methodEl = document.getElementById('exp-input-method');

  if (!descEl || !amountEl || !dateEl) return;

  const description = descEl.value.trim();
  const amount = parseFloat(amountEl.value);
  const date = dateEl.value;
  const category = categoryEl ? categoryEl.value : 'other';
  const method = methodEl ? methodEl.value : 'cash';

  // Validación CON feedback visible (antes retornaba en silencio y parecía roto).
  const flashInvalid = (el) => {
    if (!el) return;
    el.classList.add('input-invalid');
    el.focus();
    setTimeout(() => el.classList.remove('input-invalid'), 1600);
  };
  if (!description) { flashInvalid(descEl); return; }
  if (isNaN(amount) || amount <= 0) { flashInvalid(amountEl); return; }
  if (!date) { flashInvalid(dateEl); return; }

  const newExpense = {
    id: 'expense_' + Date.now(),
    description,
    amount: Number(amount) || 0,
    date,
    category,
    method
  };

  state.expenses = state.expenses || [];
  state.expenses.push(newExpense);
  saveState();
  // Render defensivo: aunque algo en el render fallara, igual limpiamos campos.
  try { renderExpenses(); } catch (err) { console.error('renderExpenses falló:', err); }

  // Clear concept and amount fields
  descEl.value = '';
  amountEl.value = '';
  descEl.focus();
}

function deleteExpense(id) {
  stageCollectionDeletion('expenses', id, renderExpenses, state.settings.lang === 'en' ? 'Expense deleted' : 'Gasto eliminado');
}

/* ==========================================
   COMMAND DECK · SEARCH · BACKUP · TOASTS
   ========================================== */
function showToast(message, options = {}) {
  const region = document.getElementById('jarvis-toast-region');
  if (!region) return null;
  const toast = document.createElement('div');
  toast.className = `jarvis-toast ${options.type || ''}`.trim();
  const messageEl = document.createElement('span');
  messageEl.className = 'jarvis-toast-message';
  messageEl.textContent = message;
  toast.appendChild(messageEl);

  let timer = null;
  const dismiss = () => {
    if (timer) clearTimeout(timer);
    toast.remove();
  };
  if (options.actionLabel && typeof options.onAction === 'function') {
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'jarvis-toast-action';
    action.textContent = options.actionLabel;
    action.addEventListener('click', () => {
      dismiss();
      options.onAction();
    });
    toast.appendChild(action);
  }
  region.prepend(toast);
  while (region.children.length > 4) region.lastElementChild.remove();
  timer = setTimeout(dismiss, options.duration || 6500);
  return toast;
}

function stageCollectionDeletion(collectionName, id, renderFn, message) {
  const collection = state[collectionName];
  if (!Array.isArray(collection)) return;
  const index = collection.findIndex(item => item && item.id === id);
  if (index < 0) return;
  const removed = collection[index];
  state[collectionName] = collection.filter(item => item && item.id !== id);
  saveState();
  if (typeof renderFn === 'function') renderFn();
  showToast(message, {
    actionLabel: state.settings.lang === 'en' ? 'Undo' : 'Deshacer',
    onAction: () => {
      const restored = [...state[collectionName]];
      restored.splice(Math.min(index, restored.length), 0, removed);
      state[collectionName] = restored;
      saveState();
      if (typeof renderFn === 'function') renderFn();
    }
  });
}

function setSyncStatus(text, status = 'online') {
  const statusEl = document.getElementById('mission-sync-status');
  const wrap = document.querySelector('.mission-status');
  if (statusEl && text) statusEl.textContent = text;
  if (wrap) wrap.classList.toggle('is-offline', status === 'offline');
  updateDataVaultStatus();
}

function updateMissionClock() {
  const clock = document.getElementById('mission-clock');
  const dateCode = document.getElementById('mission-date-code');
  const now = new Date();
  if (clock) clock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  if (dateCode) {
    const locale = state.settings.lang === 'en' ? 'en-US' : 'es-MX';
    dateCode.textContent = now.toLocaleDateString(locale, { month: 'short', day: '2-digit' }).replace('.', '').toUpperCase();
  }
}

function updateDataVaultStatus() {
  const el = document.getElementById('data-vault-status');
  if (!el) return;
  const lang = state.settings.lang || 'es';
  const stamp = state._cloudSavedAt || state._localSavedAt;
  if (!stamp) {
    el.textContent = lang === 'en' ? 'Local storage ready · no sync timestamp yet' : 'Almacenamiento local listo · aún sin marca de sincronía';
    return;
  }
  const date = new Date(stamp);
  const formatted = Number.isNaN(date.getTime()) ? '' : date.toLocaleString(lang === 'en' ? 'en-US' : 'es-MX', { dateStyle: 'medium', timeStyle: 'short' });
  el.textContent = lang === 'en' ? `Last protected state · ${formatted}` : `Último estado protegido · ${formatted}`;
}

function renderAllViews() {
  renderDashboard();
  renderTodos();
  renderCalendar();
  renderShopping();
  renderTravel();
  renderSavings();
  renderExpenses();
  renderSettingsView();
}

function highlightStateItem(item) {
  requestAnimationFrame(() => {
    const id = item && item.id;
    if (!id) return;
    let selector = '';
    if (window.CSS && typeof CSS.escape === 'function') selector = `[data-id="${CSS.escape(id)}"]`;
    if (!selector) return;
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    target.classList.add('result-highlight');
    setTimeout(() => target.classList.remove('result-highlight'), 1800);
  });
}

const COMMAND_NAV_ITEMS = [
  { view: 'dashboard', title: 'Dashboard', subtitle: 'Resumen del día', icon: 'IN' },
  { view: 'todo', title: 'Tareas', subtitle: 'Prioridades y fechas límite', icon: 'TA' },
  { view: 'calendar', title: 'Calendario', subtitle: 'Eventos y recordatorios', icon: 'CA' },
  { view: 'shopping', title: 'Compras', subtitle: 'Lista y presupuesto', icon: 'CO' },
  { view: 'travel', title: 'Viajes', subtitle: 'Itinerarios y equipaje', icon: 'VI' },
  { view: 'savings', title: 'Ahorros', subtitle: 'Metas financieras', icon: 'AH' },
  { view: 'expenses', title: 'Gastos', subtitle: 'Presupuesto e historial', icon: 'GA' },
  { view: 'settings', title: 'Configuración', subtitle: 'Perfil, integraciones y datos', icon: 'CF' }
];

let commandItems = [];
let commandActiveIndex = 0;
let commandPreviousFocus = null;

function parseQuickDate(text) {
  const today = new Date();
  let cleaned = String(text || '').trim();
  let dueDate = '';
  if (/\b(mañana|tomorrow)\b/i.test(cleaned)) {
    today.setDate(today.getDate() + 1);
    dueDate = JarvisCore.localDateKey(today);
    cleaned = cleaned.replace(/\b(mañana|tomorrow)\b/ig, '').replace(/\s+/g, ' ').trim();
  } else if (/\b(hoy|today)\b/i.test(cleaned)) {
    dueDate = JarvisCore.localDateKey(today);
    cleaned = cleaned.replace(/\b(hoy|today)\b/ig, '').replace(/\s+/g, ' ').trim();
  }
  return { text: cleaned, dueDate };
}

function buildQuickCommandItem(query) {
  const match = String(query || '').match(/^\s*(tarea|task|evento|event|gasto|expense|compra|buy)\s+(.+)$/i);
  if (!match) return null;
  const type = match[1].toLowerCase();
  const raw = match[2].trim();
  const en = state.settings.lang === 'en';

  if (['tarea', 'task'].includes(type)) {
    const parsed = parseQuickDate(raw);
    if (!parsed.text) return null;
    return {
      kind: 'create', icon: '+T', title: en ? `Create task “${parsed.text}”` : `Crear tarea «${parsed.text}»`,
      subtitle: parsed.dueDate ? (en ? `Due ${parsed.dueDate}` : `Vence ${parsed.dueDate}`) : (en ? 'No due date' : 'Sin fecha límite'),
      run: () => {
        const item = { id: 'task_' + Date.now(), text: parsed.text, priority: 'medium', category: 'Personal', dueDate: parsed.dueDate, completed: false };
        state.tasks.push(item); saveState(); renderTodos(); switchView('todo'); highlightStateItem(item);
        showToast(en ? 'Task created' : 'Tarea creada', { actionLabel: en ? 'Undo' : 'Deshacer', onAction: () => { state.tasks = state.tasks.filter(t => t.id !== item.id); saveState(); renderTodos(); } });
      }
    };
  }

  if (['evento', 'event'].includes(type)) {
    const parsed = parseQuickDate(raw);
    return {
      kind: 'prepare', icon: '+E', title: en ? `Prepare event “${parsed.text}”` : `Preparar evento «${parsed.text}»`,
      subtitle: en ? 'Review date and time in Calendar' : 'Revisa fecha y hora en Calendario',
      run: () => {
        switchView('calendar');
        if (eventTitle) eventTitle.value = parsed.text;
        if (eventDate) eventDate.value = parsed.dueDate || JarvisCore.localDateKey(new Date());
        requestAnimationFrame(() => eventTitle && eventTitle.focus());
      }
    };
  }

  const amountMatch = raw.match(/(?:\$\s*)?(\d+(?:[.,]\d{1,2})?)\s*$/);
  const amount = amountMatch ? Number(amountMatch[1].replace(',', '.')) : 0;
  const label = amountMatch ? raw.slice(0, amountMatch.index).trim() : raw;
  if (['gasto', 'expense'].includes(type)) {
    return {
      kind: 'create', icon: '+G', title: en ? `Record expense “${label || raw}”` : `Registrar gasto «${label || raw}»`,
      subtitle: amount ? formatCurrency(amount) : (en ? 'Open form to add amount' : 'Abre el formulario para indicar monto'),
      run: () => {
        switchView('expenses');
        const desc = document.getElementById('exp-input-desc');
        const amountEl = document.getElementById('exp-input-amount');
        if (desc) desc.value = label || raw;
        if (amountEl && amount) amountEl.value = String(amount);
        requestAnimationFrame(() => (amount ? desc : amountEl) && (amount ? desc : amountEl).focus());
      }
    };
  }

  return {
    kind: 'create', icon: '+C', title: en ? `Add “${label || raw}” to shopping` : `Agregar «${label || raw}» a compras`,
    subtitle: amount ? formatCurrency(amount) : (en ? 'Without estimated price' : 'Sin precio estimado'),
    run: () => {
      const item = { id: 'shop_' + Date.now(), name: label || raw, price: amount, category: 'grocery', purchased: false };
      state.shopping.push(item); saveState(); renderShopping(); switchView('shopping'); highlightStateItem(item);
      showToast(en ? 'Shopping item added' : 'Artículo agregado', { actionLabel: en ? 'Undo' : 'Deshacer', onAction: () => { state.shopping = state.shopping.filter(x => x.id !== item.id); saveState(); renderShopping(); } });
    }
  };
}

function getCommandItems(query) {
  const normalized = JarvisCore.normalizeText(query);
  const quick = buildQuickCommandItem(query);
  const items = quick ? [quick] : [];
  const navMatches = COMMAND_NAV_ITEMS
    .filter(item => !normalized || JarvisCore.normalizeText(`${item.title} ${item.subtitle}`).includes(normalized))
    .map(item => ({
      ...item,
      kind: 'nav',
      run: () => switchView(item.view)
    }));

  if (!normalized) {
    return [
      ...navMatches,
      { kind: 'action', icon: 'BK', title: state.settings.lang === 'en' ? 'Export data backup' : 'Exportar respaldo de datos', subtitle: state.settings.lang === 'en' ? 'Complete snapshot without credentials' : 'Instantánea completa sin credenciales', run: exportJarvisData }
    ];
  }

  items.push(...navMatches);
  JarvisCore.searchState(state, query, { lang: state.settings.lang, limit: 9 }).forEach(result => {
    items.push({
      ...result,
      kind: 'result',
      icon: ({ task: 'TA', event: 'EV', shopping: 'CO', trip: 'VI', savings: 'AH', expense: 'GA' })[result.type] || '•',
      run: () => { switchView(result.view); highlightStateItem(result); }
    });
  });
  return items.slice(0, 10);
}

function renderCommandResults(query) {
  const container = document.getElementById('command-results');
  if (!container) return;
  commandItems = getCommandItems(query || '');
  commandActiveIndex = Math.min(commandActiveIndex, Math.max(commandItems.length - 1, 0));
  if (!commandItems.length) {
    container.innerHTML = `<div class="command-empty">${state.settings.lang === 'en' ? 'No matches. Try a module name or “task …”.' : 'Sin coincidencias. Prueba un módulo o escribe «tarea …».'}</div>`;
    return;
  }
  container.innerHTML = commandItems.map((item, index) => `
    <button type="button" class="command-result ${index === commandActiveIndex ? 'is-active' : ''}" role="option" aria-selected="${index === commandActiveIndex}" data-command-index="${index}">
      <span class="command-result-icon">${escapeHtml(item.icon || '•')}</span>
      <span class="command-result-copy">
        <span class="command-result-title">${escapeHtml(item.title || '')}</span>
        <span class="command-result-subtitle">${escapeHtml(item.subtitle || '')}</span>
      </span>
      <span class="command-result-action">↵</span>
    </button>
  `).join('');
}

function executeCommandItem(index) {
  const item = commandItems[index];
  if (!item || typeof item.run !== 'function') return;
  closeCommandPalette();
  item.run();
}

function openCommandPalette(seed = '') {
  const palette = document.getElementById('command-palette');
  const input = document.getElementById('command-input');
  if (!palette || !input) return;
  commandPreviousFocus = document.activeElement;
  palette.classList.add('is-open');
  palette.setAttribute('aria-hidden', 'false');
  input.value = seed;
  commandActiveIndex = 0;
  renderCommandResults(seed);
  input.focus({ preventScroll: true });
  requestAnimationFrame(() => {
    input.focus({ preventScroll: true });
    input.setSelectionRange(input.value.length, input.value.length);
  });
}

function closeCommandPalette() {
  const palette = document.getElementById('command-palette');
  if (!palette || !palette.classList.contains('is-open')) return;
  palette.classList.remove('is-open');
  palette.setAttribute('aria-hidden', 'true');
  if (commandPreviousFocus && typeof commandPreviousFocus.focus === 'function') commandPreviousFocus.focus();
}

function initCommandCenter() {
  const palette = document.getElementById('command-palette');
  const input = document.getElementById('command-input');
  const results = document.getElementById('command-results');
  const openButton = document.getElementById('open-command-palette');
  const quickTask = document.getElementById('quick-task-trigger');
  const askJarvis = document.getElementById('ask-jarvis-trigger');
  if (openButton) openButton.addEventListener('click', () => openCommandPalette());
  if (quickTask) quickTask.addEventListener('click', () => openCommandPalette('tarea '));
  if (askJarvis) askJarvis.addEventListener('click', () => setChatOpen(true));
  if (palette) palette.querySelectorAll('[data-command-close]').forEach(el => el.addEventListener('click', closeCommandPalette));
  if (palette) palette.querySelectorAll('[data-command-preset]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.commandPreset || '';
      commandActiveIndex = 0;
      renderCommandResults(input.value);
      input.focus();
    });
  });
  if (input) {
    input.addEventListener('input', () => { commandActiveIndex = 0; renderCommandResults(input.value); });
    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' && commandItems.length) {
        event.preventDefault(); commandActiveIndex = (commandActiveIndex + 1) % commandItems.length; renderCommandResults(input.value);
      } else if (event.key === 'ArrowUp' && commandItems.length) {
        event.preventDefault(); commandActiveIndex = (commandActiveIndex - 1 + commandItems.length) % commandItems.length; renderCommandResults(input.value);
      } else if (event.key === 'Enter') {
        event.preventDefault(); executeCommandItem(commandActiveIndex);
      }
    });
  }
  if (results) results.addEventListener('click', event => {
    const button = event.target.closest('[data-command-index]');
    if (button) executeCommandItem(Number(button.dataset.commandIndex));
  });

  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (palette && palette.classList.contains('is-open')) closeCommandPalette(); else openCommandPalette();
      return;
    }
    if (event.key === 'Escape') {
      if (palette && palette.classList.contains('is-open')) { event.preventDefault(); closeCommandPalette(); }
      else if (aiChatWindow && aiChatWindow.classList.contains('active')) { event.preventDefault(); setChatOpen(false); }
      else if (sidebar && sidebar.classList.contains('active')) { event.preventDefault(); setMobileNavigation(false); }
      return;
    }
    if (event.ctrlKey && !event.shiftKey && !event.altKey && /^[1-8]$/.test(event.key)) {
      event.preventDefault();
      const target = COMMAND_NAV_ITEMS[Number(event.key) - 1];
      if (target) switchView(target.view);
    }
  });
}

function exportJarvisData() {
  if (!window.JarvisCore) return;
  const payload = JarvisCore.createBackup(state);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `jarvis-lite-backup-${JarvisCore.localDateKey(new Date())}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(state.settings.lang === 'en' ? 'Backup exported without credentials' : 'Respaldo exportado sin credenciales');
}

async function importJarvisData(file) {
  if (!file || !window.JarvisCore) return;
  try {
    const raw = await file.text();
    const imported = JarvisCore.extractBackupState(JSON.parse(raw));
    const total = JarvisCore.COLLECTIONS.reduce((sum, key) => sum + (Array.isArray(imported[key]) ? imported[key].length : 0), 0);
    const lang = state.settings.lang || 'es';
    showToast(lang === 'en' ? `Backup ready · ${total} records` : `Respaldo listo · ${total} registros`, {
      duration: 15000,
      actionLabel: lang === 'en' ? 'Merge' : 'Fusionar',
      onAction: () => {
        const before = JSON.stringify(state);
        state = JarvisCore.mergeImportedState(state, imported);
        saveState();
        renderAllViews();
        showToast(lang === 'en' ? 'Backup merged safely' : 'Respaldo fusionado de forma segura', {
          actionLabel: lang === 'en' ? 'Undo' : 'Deshacer',
          onAction: () => { state = JSON.parse(before); saveState(); renderAllViews(); }
        });
      }
    });
  } catch (error) {
    showToast(error.message || (state.settings.lang === 'en' ? 'Invalid backup file' : 'Archivo de respaldo no válido'), { type: 'error' });
  }
}

function initDataVault() {
  const exportButton = document.getElementById('btn-export-data');
  const importButton = document.getElementById('btn-import-data');
  const fileInput = document.getElementById('data-import-input');
  if (exportButton) exportButton.addEventListener('click', exportJarvisData);
  if (importButton && fileInput) importButton.addEventListener('click', () => fileInput.click());
  if (fileInput) fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    if (file) importJarvisData(file);
    fileInput.value = '';
  });
}

/* ==========================================
   APPLICATION ENTRYPOINT INITIALIZATION
   ========================================= */
/* ==========================================
   J.A.R.V.I.S. BOOT SEQUENCE + MICRO-ANIMATIONS
   ========================================= */
function runBootSequence() {
  const boot = document.getElementById('boot-screen');
  if (!boot) return;
  if (new URLSearchParams(window.location.search).has('trayResume')) {
    boot.remove();
    return;
  }
  const bootKey = 'jarvis_boot_seen_v3';
  if (sessionStorage.getItem(bootKey)) {
    boot.remove();
    return;
  }
  const logEl = document.getElementById('boot-log');
  const lang = (state.settings && state.settings.lang) || 'es';
  const profileName = (state.settings && state.settings.profileName) || 'Darth';

  const lines = lang === 'en' ? [
    'Booting core...',
    'Calibrating arc reactor...',
    'Mounting modules: agenda · finance · weather',
    'Securing local link 127.0.0.1',
    `All systems online. Welcome, ${profileName}.`
  ] : [
    'Inicializando núcleo...',
    'Calibrando reactor de arco...',
    'Montando módulos: agenda · finanzas · clima',
    'Estableciendo enlace seguro 127.0.0.1',
    `Sistemas en línea. Bienvenido, ${profileName}.`
  ];

  let i = 0;
  const tick = setInterval(() => {
    if (logEl && lines[i]) logEl.textContent = lines[i];
    i++;
    if (i >= lines.length) clearInterval(tick);
  }, 210);

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    clearInterval(tick);
    clearTimeout(timer);
    sessionStorage.setItem(bootKey, '1');
    boot.classList.add('boot-done');
    setTimeout(() => { if (boot.parentNode) boot.parentNode.removeChild(boot); }, 800);
  };
  const timer = setTimeout(dismiss, 1050);
  boot.addEventListener('click', dismiss);
  boot.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      dismiss();
    }
  });
}

// Smoothly tween a stat number from its current value to `to`. No-op if unchanged.
function animateCount(el, to, suffix = '') {
  if (!el) return;
  const current = parseInt((el.textContent || '0').replace(/[^\d-]/g, ''), 10) || 0;
  if (current === to) { el.textContent = `${to}${suffix}`; return; }
  if (el._countRAF) cancelAnimationFrame(el._countRAF);

  const duration = 600;
  let startTs = null;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const stepFn = (ts) => {
    if (startTs === null) startTs = ts;
    const p = Math.min((ts - startTs) / duration, 1);
    const val = Math.round(current + (to - current) * ease(p));
    el.textContent = `${val}${suffix}`;
    if (p < 1) {
      el._countRAF = requestAnimationFrame(stepFn);
    } else {
      el._countRAF = null;
    }
  };
  el._countRAF = requestAnimationFrame(stepFn);
}

// Greeting typewriter — runs once, gracefully yields if the target changes.
let greetingAnimated = false;
let greetingTyping = false;
let greetingTarget = '';
function setGreeting(text) {
  if (!greetingText) return;
  if (greetingAnimated && text === greetingTarget) return;
  greetingTarget = text;
  if (!greetingAnimated) {
    greetingAnimated = true;
    greetingTyping = true;
    greetingText.classList.add('typing-caret');
    greetingText.textContent = '';
    let i = 0;
    const step = () => {
      if (greetingTarget !== text) {
        greetingText.textContent = greetingTarget;
        greetingTyping = false;
        greetingText.classList.remove('typing-caret');
        return;
      }
      greetingText.textContent = text.slice(0, i);
      i++;
      if (i <= text.length) {
        setTimeout(step, 42);
      } else {
        greetingTyping = false;
        setTimeout(() => greetingText.classList.remove('typing-caret'), 1400);
      }
    };
    step();
  } else if (!greetingTyping) {
    greetingText.textContent = text;
  }
}

// Window controls (only active inside the Electron frameless shell).
function initWindowControls() {
  if (!window.jarvisWindow) return;
  document.body.classList.add('has-titlebar');

  const btnMin = document.getElementById('win-btn-min');
  const btnMax = document.getElementById('win-btn-max');
  const btnClose = document.getElementById('win-btn-close');

  if (btnMin) btnMin.addEventListener('click', () => window.jarvisWindow.minimize());
  if (btnMax) btnMax.addEventListener('click', () => window.jarvisWindow.toggleMaximize());
  if (btnClose) btnClose.addEventListener('click', () => window.jarvisWindow.close());

  window.jarvisWindow.onMaximizeChange((isMax) => {
    document.body.classList.toggle('is-maximized', isMax);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Wire the frameless window chrome before anything paints.
  initWindowControls();
  initCommandCenter();
  initDataVault();
  updateMissionClock();
  setInterval(updateMissionClock, 30000);

  if (stateRecoveredFromCorruption) {
    showToast(state.settings.lang === 'en'
      ? 'Damaged local data was isolated and Jarvis recovered safely.'
      : 'Los datos locales dañados se aislaron y Jarvis se recuperó de forma segura.', { type: 'error', duration: 10000 });
  }

  // Fire the boot animation first thing.
  runBootSequence();

  // Check Google Auth token redirect hash
  checkGoogleAuthHash();

  // Apply settings color theme and translate elements
  initPerformanceProfile();
  initAtmosphereParallax();
  initInteractionSystem();
  initWeatherAutoRefresh();
  applyTheme(state.settings.theme);
  translateDOM();
  renderDashboard();

  // Auto-save weather city on change or enter key
  const settingsWeatherCityInput = document.getElementById('settings-weather-city-input');
  if (settingsWeatherCityInput) {
    settingsWeatherCityInput.addEventListener('change', () => {
      const newCity = settingsWeatherCityInput.value.trim() || 'Ciudad de México, México';
      if (state.settings.weatherCity !== newCity) {
        state.settings.weatherCity = newCity;
        saveState();
        sendSettingsToServer();
        updateWeatherInfo(true);
      }
    });
    settingsWeatherCityInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const newCity = settingsWeatherCityInput.value.trim() || 'Ciudad de México, México';
        if (state.settings.weatherCity !== newCity) {
          state.settings.weatherCity = newCity;
          saveState();
          sendSettingsToServer();
          updateWeatherInfo(true);
        }
      }
    });
  }

  // Attach Google Calendar event handlers
  const btnConnect = document.getElementById('btn-gcal-connect');
  const btnSync = document.getElementById('btn-gcal-sync');
  const btnDisconnect = document.getElementById('btn-gcal-disconnect');
  
  if (btnConnect) btnConnect.addEventListener('click', connectGoogle);
  if (btnSync) btnSync.addEventListener('click', syncGoogleCalendar);
  if (btnDisconnect) btnDisconnect.addEventListener('click', disconnectGoogle);

  // OpenClaw: botón "Probar conexión" del panel de motor de IA.
  const btnOpenClawTest = document.getElementById('btn-openclaw-test');
  if (btnOpenClawTest) btnOpenClawTest.addEventListener('click', fetchOpenClawStatus);

  // Attach Expenses form submit handler
  const expensesForm = document.getElementById('expenses-form');
  if (expensesForm) {
    expensesForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addExpense();
    });
  }

  // Hidratar preferencias durables del servidor (fuente de verdad) ANTES de
  // pedir el clima o empujar settings: así un localStorage fresco no pisa la
  // ciudad del clima ni la sesión de Google guardadas en server_config.json.
  hydrateCloudStateFromServer()
    .then(() => hydrateDurablePrefsFromServer())
    .finally(() => {
    updateWeatherInfo(false);
    triggerGoogleCalendarSyncIfConnected();
    sendSettingsToServer();
    pollServerUpdates();
    fetchOpenClawStatus();
  });
  // No sondear al servidor mientras la ventana está oculta/minimizada: evita
  // despertar a node y leer disco cada 4s sin nadie mirando. Al volver a ser
  // visible se hace un poll inmediato para refrescar.
  setInterval(() => {
    if (document.hidden) return;
    pollServerUpdates();
  }, 4000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pollServerUpdates();
  });

  // El banner relee los datos de la app y se renueva cada 4 horas; la frase
  // célebre se re-evalúa en el mismo tick por si cruzó la medianoche.
  setInterval(() => {
    renderAssistantDigest();
    renderDailyQuote();
  }, 4 * 60 * 60 * 1000);
});

window.addEventListener('load', () => {
  switchView('dashboard');
});

// Expose functions to global context for DOM handlers
window.toggleTask = toggleTask;
window.deleteTask = deleteTask;
window.deleteEvent = deleteEvent;
window.toggleShoppingItem = toggleShoppingItem;
window.deleteShoppingItem = deleteShoppingItem;
window.togglePackingItem = togglePackingItem;
window.addPackingItem = addPackingItem;
window.deletePackingItem = deletePackingItem;
window.deleteTrip = deleteTrip;
window.deleteSavingsGoal = deleteSavingsGoal;
window.modifySavings = modifySavings;
window.selectCalendarDate = selectCalendarDate;
window.quickAiCommand = quickAiCommand;
window.switchView = switchView;
window.deleteExpense = deleteExpense;

/* ==========================================
   GOOGLE CALENDAR INTEGRATION FUNCTIONS
   ========================================= */
const GCAL_CLIENT_ID = '249679156964-fatlsdoladp9i80j27bcqdtusjv1739c.apps.googleusercontent.com';
const GCAL_REDIRECT_URI = 'http://localhost:8081/';

function checkGoogleAuthHash() {
  const hash = window.location.hash;
  if (hash && hash.includes('access_token')) {
    const params = new URLSearchParams(hash.substring(1));
    const token = params.get('access_token');
    const expiresIn = parseInt(params.get('expires_in')) || 3600;
    const refreshToken = params.get('refresh_token');
    
    if (token) {
      state.googleAuth.accessToken = token;
      state.googleAuth.expiresAt = Date.now() + expiresIn * 1000;
      if (refreshToken) {
        state.googleAuth.refreshToken = refreshToken;
      }
      saveState();
      
      // Clean url hash
      window.history.replaceState({}, document.title, window.location.pathname);
      
      // Fetch profile info
      fetchGoogleProfile();
    }
  } else if (state.googleAuth.accessToken && state.googleAuth.expiresAt > Date.now() && !state.googleAuth.email) {
    // Session exists but email is not fetched
    fetchGoogleProfile();
  } else if (state.googleAuth.refreshToken && state.googleAuth.expiresAt <= Date.now()) {
    // Auto-refresh token if expired on startup
    refreshGoogleToken();
  }
}

async function refreshGoogleToken() {
  const refreshToken = state.googleAuth.refreshToken;
  if (!refreshToken) return false;
  
  try {
    const res = await fetch('/api/google/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refreshToken })
    });
    
    if (res.ok) {
      const data = await res.json();
      if (data.access_token) {
        state.googleAuth.accessToken = data.access_token;
        state.googleAuth.expiresAt = Date.now() + (data.expires_in || 3600) * 1000;
        if (data.refresh_token) {
          state.googleAuth.refreshToken = data.refresh_token;
        }
        saveState();
        fetchGoogleProfile();
        return true;
      }
    }
    // If refresh fails (revoked/expired refresh token), disconnect
    disconnectGoogle();
    return false;
  } catch (err) {
    console.error('Error refreshing Google token:', err);
    return false;
  }
}

async function fetchGoogleProfile() {
  const token = state.googleAuth.accessToken;
  if (!token) return;
  
  try {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      state.googleAuth.email = data.email;
      saveState();
      renderSettingsView();
    } else if (res.status === 401 && state.googleAuth.refreshToken) {
      // Access token expired, try to refresh
      await refreshGoogleToken();
    } else {
      disconnectGoogle();
    }
  } catch (err) {
    console.error('Error fetching Google profile:', err);
  }
}

function renderGoogleCalendarStatus() {
  const statusEl = document.getElementById('gcal-status-text');
  const connectBtn = document.getElementById('btn-gcal-connect');
  const syncBtn = document.getElementById('btn-gcal-sync');
  const disconnectBtn = document.getElementById('btn-gcal-disconnect');
  
  if (!statusEl) return;
  
  const lang = state.settings.lang || 'es';
  const isConnected = (state.googleAuth.accessToken && state.googleAuth.expiresAt > Date.now()) || !!state.googleAuth.refreshToken;
  
  if (isConnected) {
    statusEl.textContent = lang === 'en' 
      ? `Status: Connected as ${state.googleAuth.email || '...'}`
      : `Estado: Conectado como ${state.googleAuth.email || '...'}`;
    connectBtn.style.display = 'none';
    syncBtn.style.display = 'inline-block';
    disconnectBtn.style.display = 'inline-block';
  } else {
    statusEl.textContent = lang === 'en' ? 'Status: Disconnected' : 'Estado: Desconectado';
    connectBtn.style.display = 'inline-block';
    syncBtn.style.display = 'none';
    disconnectBtn.style.display = 'none';
  }
}

function connectGoogle() {
  const scopes = [
    'https://www.googleapis.com/auth/calendar.events',
    'https://www.googleapis.com/auth/userinfo.email'
  ].join(' ');
  
  const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${GCAL_CLIENT_ID}&` +
    `redirect_uri=${encodeURIComponent(GCAL_REDIRECT_URI)}&` +
    `response_type=code&` +
    `scope=${encodeURIComponent(scopes)}&` +
    `state=google_auth&` +
    `access_type=offline&` +
    `prompt=consent`;
     
  window.location.href = oauthUrl;
}

function disconnectGoogle() {
  state.googleAuth = { accessToken: '', refreshToken: '', expiresAt: 0, email: '' };
  saveState();
  renderSettingsView();
}

async function syncGoogleCalendar(showAlert = true) {
  const lang = state.settings.lang || 'es';
  
  if (state.googleAuth.refreshToken && state.googleAuth.expiresAt <= Date.now()) {
    const success = await refreshGoogleToken();
    if (!success) {
      if (showAlert) {
        alert(lang === 'en' ? 'Session expired. Please reconnect.' : 'Sesión expirada. Por favor reconecta.');
      }
      return;
    }
  }
  
  const token = state.googleAuth.accessToken;
  const isConnected = token && state.googleAuth.expiresAt > Date.now();
  
  if (!isConnected) {
    if (showAlert) {
      alert(lang === 'en' ? 'Please connect to Google Calendar first.' : 'Por favor, conecta con Google Calendar primero.');
    }
    return;
  }
  
  try {
    // 1. Fetch upcoming events from Google
    const res = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?maxResults=50', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!res.ok) {
      if (res.status === 401) {
        disconnectGoogle();
        if (showAlert) {
          alert(lang === 'en' ? 'Google Session expired. Please connect again.' : 'Sesión de Google expirada. Conecta de nuevo.');
        }
        return;
      }
      throw new Error(`HTTP ${res.status}`);
    }
    
    const data = await res.json();
    const googleEvents = data.items || [];
    
    let importedCount = 0;
    
    // 2. Import Google Events locally
    googleEvents.forEach(gEvent => {
      if (!gEvent.summary) return;

      const startDateStr = gEvent.start.date || (gEvent.start.dateTime ? gEvent.start.dateTime.split('T')[0] : null);
      if (!startDateStr) return;

      const startTimeStr = gEvent.start.dateTime ? gEvent.start.dateTime.split('T')[1].substring(0, 5) : '12:00';
      
      const hasEvent = state.events.some(e => 
        e.googleId === gEvent.id || 
        (e.title === gEvent.summary && e.date === startDateStr)
      );
      
      if (!hasEvent) {
        let determinedType = 'event';
        const summaryLower = gEvent.summary.toLowerCase();
        if (summaryLower.includes('cumple') || summaryLower.includes('birthday') || summaryLower.includes('hbd') || summaryLower.includes('aniversario') || summaryLower.includes('anniversary')) {
          determinedType = 'birthday';
        } else if (summaryLower.includes('importante') || summaryLower.includes('important') || summaryLower.includes('urgente') || summaryLower.includes('urgent') || summaryLower.includes('prioridad') || summaryLower.includes('priority')) {
          determinedType = 'important';
        }

        state.events.push({
          id: 'event_' + Date.now() + Math.random().toString(36).substr(2, 5),
          title: gEvent.summary,
          date: startDateStr,
          time: startTimeStr,
          type: determinedType,
          description: gEvent.description || '',
          googleId: gEvent.id
        });
        importedCount++;
      }
    });
    
    // 3. Push local events to Google Calendar
    let exportedCount = 0;
    const localEventsToExport = state.events.filter(e => !e.googleId);
    
    for (const localEvent of localEventsToExport) {
      // Avoid uploading duplicate events by checking if it already exists on Google Calendar
      const matchedGoogleEvent = googleEvents.find(gEvent => {
        if (!gEvent.summary || gEvent.summary.trim().toLowerCase() !== localEvent.title.trim().toLowerCase()) {
          return false;
        }
        const gDate = gEvent.start.date || (gEvent.start.dateTime ? gEvent.start.dateTime.split('T')[0] : null);
        const gTime = gEvent.start.dateTime ? gEvent.start.dateTime.split('T')[1].substring(0, 5) : '12:00';
        return gDate === localEvent.date && gTime === localEvent.time;
      });

      if (matchedGoogleEvent) {
        localEvent.googleId = matchedGoogleEvent.id;
        continue;
      }

      const startHour = parseInt(localEvent.time.split(':')[0]) || 12;
      const endHour = startHour + 1;
      const minutes = localEvent.time.split(':')[1] || '00';
      const endTimeStr = `${String(endHour).padStart(2, '0')}:${minutes}`;
      
      const eventResource = {
        summary: localEvent.title,
        start: {
          dateTime: `${localEvent.date}T${localEvent.time}:00`,
          timeZone: 'America/Mexico_City'
        },
        end: {
          dateTime: `${localEvent.date}T${endTimeStr}:00`,
          timeZone: 'America/Mexico_City'
        },
        description: 'Creado desde Jarvis Lite Asistente'
      };
      
      const postRes = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(eventResource)
      });
      
      if (postRes.ok) {
        const createdEvent = await postRes.json();
        localEvent.googleId = createdEvent.id;
        exportedCount++;
      }
    }
    
    if (importedCount > 0 || exportedCount > 0) {
      saveState();
      if (currentView === 'calendar') renderCalendar();
    }
    
    if (showAlert) {
      const successMsg = lang === 'en'
        ? `Sync Completed!\nImported: ${importedCount} events from Google\nExported: ${exportedCount} local events to Google`
        : `¡Sincronización Completada!\nImportados: ${importedCount} eventos de Google\nExportados: ${exportedCount} eventos locales a Google`;
      alert(successMsg);
    }
    
  } catch (err) {
    console.error('Error syncing Google Calendar:', err);
    if (showAlert) {
      alert(lang === 'en' ? 'Error syncing. Check console logs.' : 'Error al sincronizar. Revisa logs en consola.');
    }
  }
}

async function sendSettingsToServer() {
  try {
    const payload = {
      apiKey: state.settings.apiKey,
      apiUrl: state.settings.apiUrl,
      model: state.settings.model,
      telegramToken: state.settings.telegramToken,
      weatherCity: state.settings.weatherCity,
      profileName: state.settings.profileName,
      currency: state.settings.currency,
      monthlyBudget: state.settings.monthlyBudget
    };
    const res = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      updateTelegramStatusUI(data.telegramActive);
      if (data.config) {
        let stateChanged = false;
        if (data.config.apiKey && state.settings.apiKey !== data.config.apiKey) {
          state.settings.apiKey = data.config.apiKey;
          stateChanged = true;
        }
        if (data.config.apiUrl && state.settings.apiUrl !== data.config.apiUrl) {
          state.settings.apiUrl = data.config.apiUrl;
          stateChanged = true;
        }
        if (data.config.model && state.settings.model !== data.config.model) {
          state.settings.model = data.config.model;
          stateChanged = true;
        }
        if (data.config.telegramToken && state.settings.telegramToken !== data.config.telegramToken) {
          state.settings.telegramToken = data.config.telegramToken;
          stateChanged = true;
        }
        if (data.config.weatherCity && state.settings.weatherCity !== data.config.weatherCity) {
          state.settings.weatherCity = data.config.weatherCity;
          stateChanged = true;
          updateWeatherInfo(true);
        }
        if (data.config.profileName && state.settings.profileName !== data.config.profileName) {
          state.settings.profileName = data.config.profileName;
          stateChanged = true;
        }
        if (data.config.currency && state.settings.currency !== data.config.currency) {
          state.settings.currency = data.config.currency;
          stateChanged = true;
        }
        if (stateChanged) {
          saveState();
          renderSettingsView();
        }
      }
    }
  } catch (err) {
    console.error('Error sending settings to server:', err);
  }
}

function getTimestamp(value) {
  if (!value) return 0;
  const t = new Date(value).getTime();
  return Number.isFinite(t) ? t : 0;
}

function applyCloudState(cloudState, force = false) {
  if (!cloudState) return false;
  const cloudTime = getTimestamp(cloudState.savedAt);
  const localTime = getTimestamp(state._localSavedAt);
  const knownCloudTime = getTimestamp(state._cloudSavedAt);
  const shouldAdopt = force || (cloudTime && cloudTime > Math.max(localTime, knownCloudTime));

  if (!shouldAdopt) {
    if (cloudState.savedAt && cloudState.savedAt !== state._cloudSavedAt) {
      state._cloudSavedAt = cloudState.savedAt;
      saveState({ preserveLocalSavedAt: true });
    }
    return false;
  }

  if (Array.isArray(cloudState.events)) state.events = cloudState.events;
  if (Array.isArray(cloudState.tasks)) state.tasks = cloudState.tasks;
  if (Array.isArray(cloudState.shopping)) state.shopping = cloudState.shopping;
  if (Array.isArray(cloudState.trips)) state.trips = cloudState.trips;
  if (Array.isArray(cloudState.savings)) state.savings = cloudState.savings;
  if (Array.isArray(cloudState.expenses)) state.expenses = cloudState.expenses;
  if (typeof cloudState.monthlyBudget === 'number') {
    state.settings.monthlyBudget = cloudState.monthlyBudget;
  }
  state._cloudSavedAt = cloudState.savedAt || new Date().toISOString();
  saveState({ preserveLocalSavedAt: true });
  return true;
}

async function hydrateCloudStateFromServer() {
  try {
    const res = await fetch('/api/state');
    if (!res.ok) return;
    const cloudState = await res.json();
    if (applyCloudState(cloudState)) {
      renderDashboard();
      renderTodos();
      renderCalendar();
      renderShopping();
      renderTravel();
      renderSavings();
      renderExpenses();
      renderSettingsView();
    }
  } catch (e) {
    console.error('No se pudo hidratar estado cloud del servidor:', e);
  }
}

// Hidrata preferencias durables desde server_config.json (fuente de verdad).
// Se ejecuta al arrancar ANTES de pedir clima o empujar settings, para que un
// localStorage fresco/borrado no pise la ciudad del clima ni el presupuesto.
async function hydrateDurablePrefsFromServer() {
  try {
    const res = await fetch('/api/config');
    if (!res.ok) return;
    const cfg = await res.json();
    let changed = false;

    if (cfg.weatherCity && cfg.weatherCity !== state.settings.weatherCity) {
      state.settings.weatherCity = cfg.weatherCity;
      changed = true;
    }
    if (typeof cfg.monthlyBudget === 'number' && cfg.monthlyBudget !== state.settings.monthlyBudget) {
      state.settings.monthlyBudget = cfg.monthlyBudget;
      changed = true;
    }
    if (cfg.openclaw) {
      state._openclaw = cfg.openclaw; // cache para el panel de estado
    }
    if (cfg.profileName && cfg.profileName !== state.settings.profileName) {
      state.settings.profileName = cfg.profileName;
      changed = true;
    }
    if (cfg.currency && cfg.currency !== state.settings.currency) {
      state.settings.currency = cfg.currency;
      changed = true;
    }
    if (cfg.dataDir) state._dataDir = cfg.dataDir;

    if (changed) {
      saveState();
      renderSettingsView();
    }
  } catch (e) {
    console.error('No se pudo hidratar config del servidor:', e);
  }
}

// Estado en vivo del motor de IA (gateway OpenClaw / Ghost). Pinta el panel
// nuevo de Configuración: punto de estado, puerto, modelo y clave de sesión.
async function fetchOpenClawStatus() {
  const lang = state.settings.lang || 'es';
  const dot = document.getElementById('openclaw-status-dot');
  const txt = document.getElementById('openclaw-status-text');
  const portEl = document.getElementById('openclaw-port');
  const modelEl = document.getElementById('openclaw-model');
  const sessionEl = document.getElementById('openclaw-session');

  if (!dot && !txt) return; // panel no presente

  if (dot) dot.className = 'oc-dot checking';
  if (txt) txt.textContent = lang === 'en' ? 'Checking gateway…' : 'Comprobando gateway…';

  try {
    const res = await fetch('/api/openclaw/status');
    const d = await res.json();
    if (portEl) portEl.textContent = d.port || '—';
    if (modelEl) {
      modelEl.textContent = d.model || (lang === 'en' ? 'unknown' : 'desconocido');
      // Tooltip con el id calificado y la fuente (override de sesión vs default).
      if (d.modelId) {
        const src = d.modelSource === 'user' || d.modelSource === 'session'
          ? (lang === 'en' ? ' · session override' : ' · override de sesión')
          : (lang === 'en' ? ' · agent default' : ' · default del agente');
        modelEl.title = d.modelId + src;
      }
    }
    if (sessionEl) sessionEl.textContent = d.sessionKey || '—';

    const connected = !!d.connected;
    if (dot) dot.className = 'oc-dot ' + (connected ? 'online' : 'offline');
    if (txt) {
      txt.textContent = connected
        ? (lang === 'en' ? 'Gateway online · Ghost ready' : 'Gateway en línea · Ghost listo')
        : (lang === 'en' ? 'Gateway offline' : 'Gateway sin conexión');
    }
  } catch (e) {
    if (dot) dot.className = 'oc-dot offline';
    if (txt) txt.textContent = lang === 'en' ? 'Gateway unreachable' : 'Gateway inaccesible';
    if (modelEl) modelEl.textContent = '—';
  }
}

function updateTelegramStatusUI(isActive) {
  const statusEl = document.getElementById('telegram-status-text');
  if (!statusEl) return;
  const lang = state.settings.lang || 'es';
  if (isActive) {
    statusEl.textContent = lang === 'en' ? 'Status: Active (Polling)' : 'Estado: Activo (Escuchando)';
    statusEl.style.color = 'var(--accent-teal)';
  } else {
    statusEl.textContent = lang === 'en' ? 'Status: Disconnected' : 'Estado: Desconectado';
    statusEl.style.color = 'var(--text-muted)';
  }
}

async function pollServerUpdates() {
  try {
    const payload = {
      events: state.events || [],
      tasks: state.tasks || [],
      shopping: state.shopping || [],
      trips: state.trips || [],
      savings: state.savings || [],
      expenses: state.expenses || [],
      monthlyBudget: state.settings.monthlyBudget || 1000,
      googleAuth: state.googleAuth || null,
      cloudSavedAt: state._cloudSavedAt || null,
      clientSavedAt: state._localSavedAt || null
    };
    
    const res = await fetch('/api/updates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Jarvis-Sync': 'dashboard' },
      body: JSON.stringify(payload)
    });
    
    if (res.ok) {
      const data = await res.json();
      updateTelegramStatusUI(data.telegramActive);

      if (data.staleClient && data.state) {
        const adoptedCloudState = applyCloudState(data.state, true);
        if (adoptedCloudState) {
          renderDashboard();
          renderTodos();
          renderCalendar();
          renderShopping();
          renderTravel();
          renderSavings();
          renderExpenses();
          renderSettingsView();
          return;
        }
      }
      if (data.cloudSavedAt && data.cloudSavedAt !== state._cloudSavedAt) {
        state._cloudSavedAt = data.cloudSavedAt;
        saveState({ preserveLocalSavedAt: true });
      }
      setSyncStatus(state.settings.lang === 'en' ? 'Protected on Drive' : 'Protegido en Drive', 'online');
      
      // Sync and render chatHistory (e.g. voice or Telegram interactions)
      if (data.chatHistory && data.chatHistory.length > renderedMessagesCount) {
        if (renderedMessagesCount === 0 && data.chatHistory.length > 0) {
          aiChatBody.innerHTML = ''; // Clear default welcome message to load history
        }
        for (let i = renderedMessagesCount; i < data.chatHistory.length; i++) {
          const msg = data.chatHistory[i];
          if (msg.role === 'user') {
            const msgEl = document.createElement('div');
            msgEl.className = 'ai-message user';
            msgEl.textContent = msg.text;
            aiChatBody.appendChild(msgEl);
            aiChatBody.scrollTop = aiChatBody.scrollHeight;
          } else {
            sendBotMessage(msg.text);
          }
        }
        renderedMessagesCount = data.chatHistory.length;
      }
      
      // Restore Google Auth from server if client is missing it
      if (data.googleAuth && (!state.googleAuth || !state.googleAuth.refreshToken)) {
        state.googleAuth = data.googleAuth;
        saveState();
        triggerGoogleCalendarSyncIfConnected();
      }
      
      // Capturar el resumen diario de Ghost para estado/Telegram, pero el banner
      // lo gobierna renderAssistantDigest() (resumen vivo de datos cada 4h).
      if (data.dailySummary && data.dailySummary.date === new Date().toISOString().split('T')[0]) {
        if (!state.latestDailySummary || state.latestDailySummary.text !== data.dailySummary.text) {
          state.latestDailySummary = data.dailySummary;
          saveState();
        }
      }
      
      if (data.commands && data.commands.length > 0) {
        data.commands.forEach(cmd => {
          executeAiCommand(cmd);
        });
        saveState();
        switchView(currentView);
      }
    }
  } catch (err) {
    console.error('Error polling updates from server:', err);
    setSyncStatus(state.settings.lang === 'en' ? 'Server offline · local mode' : 'Servidor sin conexión · modo local', 'offline');
  }
}

function getWeatherDetails(code, isDay = 1) {
  const mappings = {
    0: { emoji: '☀️', es: 'Soleado', en: 'Sunny' },
    1: { emoji: '🌤️', es: 'Mayormente Despejado', en: 'Mainly Clear' },
    2: { emoji: '⛅', es: 'Parcialmente Nublado', en: 'Partly Cloudy' },
    3: { emoji: '☁️', es: 'Nublado', en: 'Overcast' },
    45: { emoji: '🌫️', es: 'Neblina', en: 'Foggy' },
    48: { emoji: '🌫️', es: 'Niebla Escarchada', en: 'Depositing Rime Fog' },
    51: { emoji: '🌧️', es: 'Llovizna Ligera', en: 'Light Drizzle' },
    53: { emoji: '🌧️', es: 'Llovizna Moderada', en: 'Moderate Drizzle' },
    55: { emoji: '🌧️', es: 'Llovizna Densa', en: 'Dense Drizzle' },
    56: { emoji: '🌧️', es: 'Llovizna Helada Ligera', en: 'Light Freezing Drizzle' },
    57: { emoji: '🌧️', es: 'Llovizna Helada Intensa', en: 'Dense Freezing Drizzle' },
    61: { emoji: '🌧️', es: 'Lluvia Ligera', en: 'Light Rain' },
    63: { emoji: '🌧️', es: 'Lluvia Moderada', en: 'Moderate Rain' },
    65: { emoji: '🌧️', es: 'Lluvia Fuerte', en: 'Heavy Rain' },
    66: { emoji: '🌧️', es: 'Lluvia Helada Ligera', en: 'Light Freezing Rain' },
    67: { emoji: '🌧️', es: 'Lluvia Helada Fuerte', en: 'Heavy Freezing Rain' },
    71: { emoji: '❄️', es: 'Nieve Ligera', en: 'Light Snow' },
    73: { emoji: '❄️', es: 'Nieve Moderada', en: 'Moderate Snow' },
    75: { emoji: '❄️', es: 'Nieve Fuerte', en: 'Heavy Snow' },
    77: { emoji: '❄️', es: 'Granizo Fino', en: 'Snow Grains' },
    80: { emoji: '🌦️', es: 'Lluvia de Chubasco Ligera', en: 'Slight Rain Showers' },
    81: { emoji: '🌦️', es: 'Lluvia de Chubasco Moderada', en: 'Moderate Rain Showers' },
    82: { emoji: '🌦️', es: 'Lluvia de Chubasco Violenta', en: 'Violent Rain Showers' },
    85: { emoji: '❄️', es: 'Chubasco de Nieve Ligero', en: 'Slight Snow Showers' },
    86: { emoji: '❄️', es: 'Chubasco de Nieve Fuerte', en: 'Heavy Snow Showers' },
    95: { emoji: '⛈️', es: 'Tormenta Eléctrica', en: 'Thunderstorm' },
    96: { emoji: '⛈️', es: 'Tormenta con Granizo Ligero', en: 'Thunderstorm with Slight Hail' },
    99: { emoji: '⛈️', es: 'Tormenta con Granizo Fuerte', en: 'Thunderstorm with Heavy Hail' }
  };
  const details = mappings[code] || { emoji: '◌', es: 'Condición no disponible', en: 'Condition unavailable' };
  if (window.JarvisCore && typeof JarvisCore.currentWeatherLabel === 'function') {
    return {
      ...details,
      es: JarvisCore.currentWeatherLabel(code, isDay, 'es'),
      en: JarvisCore.currentWeatherLabel(code, isDay, 'en')
    };
  }
  if ((isDay === 0 || isDay === false) && Number(code) === 0) {
    return { ...details, es: 'Despejado', en: 'Clear' };
  }
  return details;
}

// Agrupa el código WMO en una categoría visual para el ambiente animado del
// widget (cielo + partículas). No cambia el texto, solo la atmósfera.
function weatherCategory(code) {
  if (code === 0 || code === 1) return 'clear';
  if (code === 2 || code === 3) return 'clouds';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 71 && code <= 77) return 'snow';
  if (code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'storm';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  return 'clouds';
}

const WEATHER_REFRESH_MS = 15 * 60 * 1000;
let weatherRequestController = null;
let weatherRefreshTimer = null;

function finiteWeatherNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function initWeatherAutoRefresh() {
  if (weatherRefreshTimer) return;
  weatherRefreshTimer = window.setInterval(() => {
    if (!document.hidden) updateWeatherInfo(true);
  }, WEATHER_REFRESH_MS);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    const fetchedAt = Number(state.weatherCache && state.weatherCache.timestamp) || 0;
    if (!fetchedAt || Date.now() - fetchedAt >= WEATHER_REFRESH_MS) updateWeatherInfo(true);
  });
}

async function updateWeatherInfo(force = false) {
  const lang = state.settings.lang || 'es';
  const cityInput = state.settings.weatherCity || 'Ciudad de México, México';
  const geocodeQuery = /^\s*(cdmx|méxico\s*d\.?\s*f\.?)\b/i.test(cityInput)
    ? 'Ciudad de México, México'
    : cityInput;
  
  const tempEl = document.getElementById('weather-temp-val');
  const statusEl = document.getElementById('weather-status-text');
  const cityEl = document.getElementById('weather-city-val');
  const iconContainer = document.getElementById('weather-icon-container');
  const forecastList = document.getElementById('weather-forecast-list');
  
  if (!tempEl) return;

  const refreshBtn = document.getElementById('btn-refresh-weather');
  const stopSpin = () => {
    if (!refreshBtn) return;
    refreshBtn.classList.remove('wx-spin');
    refreshBtn.disabled = false;
    refreshBtn.removeAttribute('aria-busy');
  };

  // Use cache if it's less than 30 minutes old and city matches
  if (!force && state.weatherCache && state.weatherCache.city === cityInput && (Date.now() - (state.weatherCache.timestamp || 0) < 30 * 60 * 1000)) {
    renderWeatherFromCache();
    return;
  }

  if (weatherRequestController) weatherRequestController.abort();
  const controller = new AbortController();
  weatherRequestController = controller;
  if (refreshBtn) {
    refreshBtn.classList.add('wx-spin');
    refreshBtn.disabled = true;
    refreshBtn.setAttribute('aria-busy', 'true');
  }

  try {
    statusEl.textContent = lang === 'en' ? 'Updating...' : 'Actualizando...';
    
    // 1. Geocode City Name using Open-Meteo Geocoding API
    const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(geocodeQuery)}&count=1&language=${lang}&format=json`;
    const geoRes = await fetch(geocodeUrl, { signal: controller.signal });
    if (!geoRes.ok) throw new Error('Geocoding failed');
    
    const geoData = await geoRes.json();
    let lat = 19.4326; // Default to CDMX
    let lon = -99.1332;
    let resolvedName = 'Ciudad de México, México';
    
    if (geoData.results && geoData.results.length > 0) {
      const result = geoData.results[0];
      lat = result.latitude;
      lon = result.longitude;
      const country = result.country || '';
      const admin1 = result.admin1 || '';
      const placeParts = [result.name];
      const normalizedPlace = JarvisCore.normalizeText(result.name);
      const normalizedAdmin = JarvisCore.normalizeText(admin1);
      if (admin1 && normalizedAdmin !== normalizedPlace && !normalizedAdmin.includes(normalizedPlace) && !normalizedPlace.includes(normalizedAdmin)) placeParts.push(admin1);
      if (country && !placeParts.some(part => JarvisCore.normalizeText(part) === JarvisCore.normalizeText(country))) placeParts.push(country);
      resolvedName = placeParts.join(', ');
    } else {
      console.warn('Geocoding returned no results for:', cityInput);
      statusEl.textContent = lang === 'en' 
        ? `Location not found: ${cityInput}` 
        : `Ubicación no encontrada: ${cityInput}`;
      return;
    }

    // 2. Fetch Weather and Forecast using Open-Meteo
    const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
    const weatherRes = await fetch(forecastUrl, { signal: controller.signal });
    if (!weatherRes.ok) throw new Error('Weather fetch failed');
    
    const weatherData = await weatherRes.json();
    
    const current = weatherData.current;
    const daily = weatherData.daily;
    
    if (!current || !daily) throw new Error('Invalid weather data structure');
    
    const currentTemp = Math.round(current.temperature_2m);
    const category = weatherCategory(current.weather_code);
    const isDay = (typeof current.is_day === 'number')
      ? current.is_day
      : ((new Date().getHours() >= 7 && new Date().getHours() < 19) ? 1 : 0);
    const weatherDetails = getWeatherDetails(current.weather_code, isDay);
    const currentDesc = lang === 'en' ? weatherDetails.en : weatherDetails.es;
    const currentEmoji = weatherDetails.emoji;

    // Prepare 3-day forecast data
    const forecastDays = [];
    const daysLimit = Math.min(3, daily.time.length);
    for (let i = 0; i < daysLimit; i++) {
      const dateStr = daily.time[i];
      const parts = dateStr.split('-');
      const dateObj = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
      const dayName = dateObj.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', { weekday: 'short' });
      const dailyDetails = getWeatherDetails(daily.weather_code[i]);
      forecastDays.push({
        date: dateStr,
        weatherCode: Number(daily.weather_code[i]),
        day: dayName.charAt(0).toUpperCase() + dayName.slice(1).replace('.', ''),
        emoji: dailyDetails.emoji,
        min: Math.round(daily.temperature_2m_min[i]),
        max: Math.round(daily.temperature_2m_max[i])
      });
    }
    
    // Save to state cache
    if (controller.signal.aborted || state.settings.weatherCity !== cityInput) return;
    state.weatherCache = {
      version: 2,
      city: cityInput,
      resolvedCity: resolvedName,
      temp: currentTemp,
      desc: currentDesc,
      emoji: currentEmoji,
      weatherCode: Number(current.weather_code),
      category: category,
      isDay: isDay,
      humidity: Math.round(finiteWeatherNumber(current.relative_humidity_2m, 0)),
      apparentTemp: Math.round(finiteWeatherNumber(current.apparent_temperature, currentTemp)),
      precipitation: finiteWeatherNumber(current.precipitation, finiteWeatherNumber(current.rain, 0)),
      cloudCover: Math.round(finiteWeatherNumber(current.cloud_cover, 0)),
      windSpeed: Math.round(finiteWeatherNumber(current.wind_speed_10m, 0)),
      windDirection: Math.round(finiteWeatherNumber(current.wind_direction_10m, 0)),
      observedAt: current.time || new Date().toISOString(),
      timezone: weatherData.timezone || '',
      forecast: forecastDays,
      timestamp: Date.now(),
      stale: false
    };
    saveState();

    renderWeatherFromCache(true);
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    console.error('Error fetching weather:', err);
    if (state.weatherCache) {
      state.weatherCache.stale = true;
      renderWeatherFromCache();
    } else {
      statusEl.textContent = lang === 'en' ? 'Weather unavailable' : 'Clima no disponible';
    }
  } finally {
    if (weatherRequestController === controller) {
      weatherRequestController = null;
      stopSpin();
    }
  }
}

// Construye la capa de partículas reales del clima (.wx-fx) dentro del widget:
// gotas de lluvia, relámpagos de tormenta, copos de nieve, estrellas de noche,
// nubes a la deriva y niebla. Solo reconstruye el DOM si cambió la condición o
// el día/noche (firma en dataset.sig) para no recrear nodos en cada render.
function buildWeatherFx(widget, category, isDay, profile = {}) {
  if (!widget) return;
  const sizeBucket = `${Math.round((widget.clientWidth || 320) / 40)}x${Math.round((widget.clientHeight || 380) / 40)}`;
  const intensity = Math.max(0, Math.min(3, Math.round(Number(profile.precipitation) || 0)));
  const sig = `${category}|${isDay ? 'day' : 'night'}|${sizeBucket}|${intensity}`;
  let fx = widget.querySelector('.wx-fx');
  if (fx && fx.dataset.sig === sig) return;
  if (!fx) {
    fx = document.createElement('div');
    fx.className = 'wx-fx';
    fx.setAttribute('aria-hidden', 'true');
    widget.insertBefore(fx, widget.firstChild);
  }
  fx.dataset.sig = sig;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const h = widget.clientHeight || 380;        // alto real del card (clip por overflow)
  const fall = Math.round(h + 30);             // distancia de caída exacta en px
  let html = '';

  if (category === 'rain' || category === 'storm') {
    const n = category === 'storm' ? 16 : Math.min(16, 10 + intensity * 2);
    for (let i = 0; i < n; i++) {
      const left = rnd(0, 100).toFixed(2);
      const len = rnd(9, 20).toFixed(1);
      const dur = rnd(0.5, 0.95).toFixed(2);
      const delay = rnd(0, 1.4).toFixed(2);
      html += `<i class="wx-drop" style="left:${left}%;height:${len}px;--fall:${fall}px;animation-duration:${dur}s;animation-delay:${delay}s;"></i>`;
    }
    for (let i = 0; i < 3 + intensity; i++) {
      const left = rnd(6, 94).toFixed(2);
      const delay = rnd(0, 2.2).toFixed(2);
      const dur = rnd(1.1, 1.8).toFixed(2);
      html += `<i class="wx-ripple" style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s;"></i>`;
    }
    if (category === 'storm') {
      html += `<span class="wx-flash"></span>`;
      html += `<span class="wx-bolt"><svg viewBox="0 0 32 64"><path d="M18 1 L6 34 L15 34 L11 63 L28 24 L18 24 Z"/></svg></span>`;
    }
  } else if (category === 'snow') {
    for (let i = 0; i < 14; i++) {
      const left = rnd(0, 100).toFixed(2);
      const size = rnd(3, 6).toFixed(1);
      const dur = rnd(5, 9).toFixed(2);
      const delay = rnd(0, 5).toFixed(2);
      const sway = rnd(8, 20).toFixed(0);
      html += `<i class="wx-flake" style="left:${left}%;width:${size}px;height:${size}px;--fall:${fall}px;--half:${Math.round(fall / 2)}px;--sway:${sway}px;animation-duration:${dur}s;animation-delay:${delay}s;"></i>`;
    }
  } else if (category === 'clear' && !isDay) {
    for (let i = 0; i < 12; i++) {
      const left = rnd(2, 98).toFixed(2);
      const top = rnd(4, 70).toFixed(2);
      const dur = rnd(2.2, 4.5).toFixed(2);
      const delay = rnd(0, 3.5).toFixed(2);
      html += `<i class="wx-star" style="left:${left}%;top:${top}%;animation-duration:${dur}s;animation-delay:${delay}s;"></i>`;
    }
  } else if (category === 'clouds') {
    const cloudCount = Number(profile.cloudCover) > 75 ? 4 : 3;
    for (let i = 0; i < cloudCount; i++) {
      const top = rnd(6, 60).toFixed(1);
      const w = rnd(80, 150).toFixed(0);
      const hh = rnd(34, 60).toFixed(0);
      const dur = rnd(28, 46).toFixed(1);
      const delay = rnd(-20, 0).toFixed(1);
      html += `<span class="wx-cloud" style="top:${top}%;width:${w}px;height:${hh}px;animation-duration:${dur}s;animation-delay:${delay}s;"></span>`;
    }
  } else if (category === 'fog') {
    for (let i = 0; i < 4; i++) {
      const top = (12 + i * 22).toFixed(0);
      const dur = rnd(9, 16).toFixed(1);
      const delay = rnd(-8, 0).toFixed(1);
      html += `<span class="wx-fog" style="top:${top}%;animation-duration:${dur}s;animation-delay:${delay}s;"></span>`;
    }
  }
  // clear + day: sin partículas; el destello del sol vive en el ::after.

  fx.innerHTML = html;
}

function renderWeatherSymbol(container, category, isDay, label, profile = {}) {
  if (!container) return;
  const safeCategory = ['clear', 'clouds', 'rain', 'snow', 'fog', 'storm'].includes(category)
    ? category
    : 'clear';
  const dayClass = isDay ? 'is-day' : 'is-night';
  const celestial = `<span class="wx-celestial"><i></i></span>`;
  const clouds = `<span class="wx-cloud-shape cloud-back"></span><span class="wx-cloud-shape cloud-front"></span>`;
  const stars = isDay ? '' : `<span class="wx-symbol-stars"><i></i><i></i><i></i><i></i><i></i><i></i></span>`;
  const windDirection = Math.max(0, Math.min(359, Number(profile.windDirection) || 0));
  const windVector = Number(profile.windSpeed) > 0
    ? `<span class="wx-wind-vector" style="--wind-direction:${windDirection}deg"><i></i></span>`
    : '';
  let scene = '';

  if (safeCategory === 'clear') {
    scene = `${celestial}<span class="wx-light-arc"></span>`;
  } else if (safeCategory === 'clouds') {
    scene = `${celestial}${clouds}`;
  } else if (safeCategory === 'rain') {
    scene = `${isDay ? '' : celestial}${clouds}<span class="wx-symbol-drops"><i></i><i></i><i></i><i></i></span>`;
  } else if (safeCategory === 'snow') {
    scene = `${isDay ? '' : celestial}${clouds}<span class="wx-symbol-snow"><i></i><i></i><i></i><i></i><i></i></span>`;
  } else if (safeCategory === 'fog') {
    scene = `<span class="wx-fog-disc"></span><span class="wx-symbol-fog"><i></i><i></i><i></i><i></i></span>`;
  } else {
    scene = `${isDay ? '' : celestial}${clouds}<span class="wx-symbol-bolt"></span>`;
  }

  container.className = `weather-scene wx-symbol-${safeCategory} ${dayClass}`;
  container.setAttribute('aria-label', label || safeCategory);
  container.innerHTML = `<span class="wx-scene-grid"></span><span class="wx-scene-orbit"></span>${stars}${scene}${windVector}`;
}

function renderWeatherFromCache(animate = false) {
  if (!state.weatherCache) return;

  const tempEl = document.getElementById('weather-temp-val');
  const statusEl = document.getElementById('weather-status-text');
  const cityEl = document.getElementById('weather-city-val');
  const iconContainer = document.getElementById('weather-icon-container');
  const forecastList = document.getElementById('weather-forecast-list');
  const widget = document.querySelector('.weather-widget');
  const liveCodeEl = document.getElementById('weather-live-code');
  const humidityEl = document.getElementById('weather-humidity-val');
  const apparentEl = document.getElementById('weather-apparent-val');
  const windEl = document.getElementById('weather-wind-val');
  const precipEl = document.getElementById('weather-precip-val');
  const dayphaseEl = document.getElementById('weather-dayphase-val');
  const rangeEl = document.getElementById('weather-today-range');
  const updatedEl = document.getElementById('weather-update-time');

  if (!tempEl) return;

  const cache = state.weatherCache;
  const lang = state.settings.lang || 'es';
  if (window.JarvisCore && typeof JarvisCore.currentWeatherLabel === 'function') {
    if (Number.isFinite(Number(cache.weatherCode))) {
      cache.desc = JarvisCore.currentWeatherLabel(cache.weatherCode, cache.isDay, lang);
    } else if ((cache.category || 'clear') === 'clear' && cache.isDay === 0) {
      cache.desc = JarvisCore.currentWeatherLabel(0, 0, lang);
    }
  }

  // Atmósfera animada: condición (cielo + partículas) y día/noche (tinte).
  if (widget) {
    widget.setAttribute('data-condition', cache.category || 'clear');
    widget.setAttribute('data-daynight', (cache.isDay === 0) ? 'night' : 'day');
    widget.toggleAttribute('data-stale', Boolean(cache.stale));
    widget.style.setProperty('--wx-wind', `${Math.max(-12, Math.min(12, ((Number(cache.windDirection) || 0) - 180) / 15))}deg`);
    buildWeatherFx(widget, cache.category || 'clear', cache.isDay !== 0, cache);
  }

  // Conteo ascendente de la temperatura en una carga fresca; instantáneo si es
  // un render desde caché (evita re-animar en cada visita a la vista).
  tempEl.textContent = `${cache.temp}°C`;
  if (animate) {
    tempEl.classList.remove('is-fresh-reading');
    requestAnimationFrame(() => tempEl.classList.add('is-fresh-reading'));
    setTimeout(() => tempEl.classList.remove('is-fresh-reading'), 720);
  }
  statusEl.textContent = cache.desc;
  cityEl.textContent = cache.resolvedCity;
  renderWeatherSymbol(iconContainer, cache.category || 'clear', cache.isDay !== 0, cache.desc, cache);
  const en = lang === 'en';
  const isNight = cache.isDay === 0;
  if (liveCodeEl) {
    const phase = isNight ? (en ? 'NIGHT' : 'NOCHE') : (en ? 'DAY' : 'DÍA');
    liveCodeEl.textContent = `ATMOS / ${phase}${cache.stale ? ' · CACHE' : ''}`;
  }
  if (dayphaseEl) {
    const phase = isNight
      ? (en ? 'Night observation' : 'Observación nocturna')
      : (en ? 'Day observation' : 'Observación diurna');
    dayphaseEl.textContent = cache.stale
      ? `${phase} · ${en ? 'saved data' : 'datos guardados'}`
      : phase;
  }
  if (apparentEl) apparentEl.textContent = `${Number.isFinite(Number(cache.apparentTemp)) ? Math.round(Number(cache.apparentTemp)) : '--'}°`;
  if (humidityEl) humidityEl.textContent = `${Number.isFinite(Number(cache.humidity)) ? Math.round(Number(cache.humidity)) : '--'}%`;
  if (windEl) windEl.textContent = `${Number.isFinite(Number(cache.windSpeed)) ? Math.round(Number(cache.windSpeed)) : '--'} km/h`;
  if (precipEl) precipEl.textContent = `${Number.isFinite(Number(cache.precipitation)) ? Number(cache.precipitation).toFixed(1) : '--'} mm`;
  if (rangeEl) {
    const today = Array.isArray(cache.forecast) ? cache.forecast[0] : null;
    rangeEl.textContent = today
      ? `${en ? 'Low' : 'Mín'} ${today.min}° · ${en ? 'High' : 'Máx'} ${today.max}°`
      : `${en ? 'Low' : 'Mín'} --° · ${en ? 'High' : 'Máx'} --°`;
  }
  if (updatedEl) {
    const observedDate = cache.observedAt ? new Date(cache.observedAt) : new Date(Number(cache.timestamp) || Date.now());
    const stamp = Number.isNaN(observedDate.getTime()) ? new Date(Number(cache.timestamp) || Date.now()) : observedDate;
    updatedEl.textContent = stamp.toLocaleTimeString(state.settings.lang === 'en' ? 'en-US' : 'es-MX', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  if (forecastList && cache.forecast) {
    let forecastHTML = '';
    cache.forecast.forEach((item, i) => {
      const delay = animate ? (i * 90) : 0;
      let day = item.day;
      if (item.date) {
        const parts = String(item.date).split('-');
        const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        const localized = date.toLocaleDateString(en ? 'en-US' : 'es-MX', { weekday: 'short' });
        day = localized.charAt(0).toUpperCase() + localized.slice(1).replace('.', '');
      }
      const details = Number.isFinite(Number(item.weatherCode)) ? getWeatherDetails(item.weatherCode, 1) : null;
      const emoji = details ? details.emoji : item.emoji;
      forecastHTML += `
        <div class="wx-forecast-row" style="display: flex; align-items: center; justify-content: space-between; font-size: 0.85rem; color: var(--text-secondary); animation-delay: ${delay}ms;">
          <span style="font-weight: 600; width: 60px;">${day}</span>
          <span class="wx-forecast-emoji" style="font-size: 1.1rem; text-align: center; width: 40px;">${emoji}</span>
          <span style="font-weight: 500; text-align: right; width: 80px;">${item.min}° / ${item.max}°</span>
        </div>
      `;
    });
    forecastList.innerHTML = forecastHTML;
  }

  // El briefing y el widget siempre se derivan de la misma instantánea. Antes,
  // el briefing quedaba con la caché anterior mientras el widget ya mostraba la
  // respuesta nueva, produciendo temperaturas y condiciones contradictorias.
  renderAssistantDigest();
}

let weatherFxResizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(weatherFxResizeTimer);
  weatherFxResizeTimer = setTimeout(() => {
    if (state.weatherCache) renderWeatherFromCache(false);
  }, 180);
}, { passive: true });

window.connectGoogle = connectGoogle;
window.disconnectGoogle = disconnectGoogle;
window.syncGoogleCalendar = syncGoogleCalendar;
window.sendSettingsToServer = sendSettingsToServer;
window.updateWeatherInfo = updateWeatherInfo;
window.fetchOpenClawStatus = fetchOpenClawStatus;
