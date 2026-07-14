// Prueba del guard de upgrade WS: Origin de navegador => 403; cliente nativo (sin Origin) => challenge.
const WebSocket = require('ws');

function probe(name, opts, expectOpen) {
  return new Promise((resolve) => {
    const ws = new WebSocket('ws://127.0.0.1:8081', opts);
    const done = (result) => { try { ws.terminate(); } catch (e) {} resolve(`${name}: ${result}`); };
    const t = setTimeout(() => done('TIMEOUT'), 5000);
    ws.on('open', () => { clearTimeout(t); done(expectOpen ? 'CONECTADO (esperado)' : 'CONECTADO (¡NO esperado!)'); });
    ws.on('error', (err) => { clearTimeout(t); done((expectOpen ? '¡RECHAZADO (NO esperado)!: ' : 'rechazado (esperado): ') + err.message); });
  });
}

(async () => {
  console.log(await probe('1. Sin Origin (cliente nativo)', {}, true));
  console.log(await probe('2. Origin malicioso', { headers: { Origin: 'http://evil.example.com' } }, false));
  console.log(await probe('3. Origin local legítimo', { headers: { Origin: 'http://localhost:8081' } }, true));
  console.log(await probe('4. Host spoofeado', { headers: { Host: 'evil.example.com' } }, false));
  process.exit(0);
})();
