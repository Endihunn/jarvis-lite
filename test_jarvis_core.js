const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('./jarvis_core');

test('normaliza texto y busca en todos los módulos', () => {
  const state = {
    tasks: [{ id: 't1', text: 'Revisión médica', category: 'Personal', priority: 'high' }],
    savings: [{ id: 's1', name: 'Viaje a Japón', current: 500, target: 2000 }]
  };
  assert.equal(core.normalizeText('  MÉXICO  '), 'mexico');
  assert.equal(core.searchState(state, 'revision')[0].id, 't1');
  assert.equal(core.searchState(state, 'japon')[0].view, 'savings');
});

test('clasifica fechas límite sin depender de UTC', () => {
  const now = new Date(2026, 6, 12, 9, 0, 0);
  assert.equal(core.taskDueStatus({ dueDate: '2026-07-11' }, now), 'overdue');
  assert.equal(core.taskDueStatus({ dueDate: '2026-07-12' }, now), 'today');
  assert.equal(core.taskDueStatus({ dueDate: '2026-07-13' }, now), 'tomorrow');
  assert.equal(core.taskDueStatus({ dueDate: '2026-07-12', completed: true }, now), 'none');
});

test('construye la banda operativa en orden útil', () => {
  const now = new Date(2026, 6, 12, 9, 0, 0);
  const strip = core.buildAgendaStrip({
    tasks: [
      { id: 'late', text: 'Enviar reporte', priority: 'high', dueDate: '2026-07-11', completed: false },
      { id: 'today', text: 'Llamar al banco', priority: 'medium', dueDate: '2026-07-12', completed: false }
    ],
    events: [
      { id: 'meet', title: 'Reunión', date: '2026-07-12', time: '11:30' },
      { id: 'flight', title: 'Vuelo', date: '2026-07-15', time: '08:00' }
    ]
  }, now, 'es');
  assert.deepEqual(strip.map(item => item.id), ['late', 'meet', 'flight']);
  assert.equal(strip[0].tone, 'alert');
});

test('exporta sin secretos y fusiona sin sobrescribir datos actuales', () => {
  const current = {
    tasks: [{ id: 'same', text: 'Versión actual' }],
    settings: { theme: 'stark', apiKey: 'secret', telegramToken: 'token' },
    googleAuth: { email: 'darth@example.com', accessToken: 'access', refreshToken: 'refresh' }
  };
  const imported = {
    tasks: [{ id: 'same', text: 'Versión antigua' }, { id: 'new', text: 'Recuperada' }],
    settings: { theme: 'ocean' }
  };
  const merged = core.mergeImportedState(current, imported);
  assert.deepEqual(merged.tasks.map(item => item.text), ['Versión actual', 'Recuperada']);
  assert.equal(merged.settings.theme, 'stark');
  assert.equal(merged.settings.apiKey, undefined);

  const backup = core.createBackup(current, '2026-07-12T12:00:00.000Z');
  assert.equal(backup.state.settings.apiKey, undefined);
  assert.deepEqual(backup.state.googleAuth, { email: 'darth@example.com', reconnectRequired: true });
});

test('describe cielo despejado según día o noche', () => {
  assert.equal(core.currentWeatherLabel(0, 1, 'es'), 'Soleado');
  assert.equal(core.currentWeatherLabel(0, 0, 'es'), 'Despejado');
  assert.equal(core.currentWeatherLabel(0, false, 'en'), 'Clear');
  assert.equal(core.currentWeatherLabel(63, 0, 'es'), 'Lluvia moderada');
  assert.equal(core.currentWeatherLabel(56, 0, 'es'), 'Llovizna helada ligera');
  assert.equal(core.currentWeatherLabel(67, 1, 'en'), 'Heavy freezing rain');
  assert.equal(core.currentWeatherLabel(999, 0, 'es'), 'Condición no disponible');
});
