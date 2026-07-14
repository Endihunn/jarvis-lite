const client = require('./openclaw_client');
console.log('Testing query to OpenClaw...');
client.queryGhostAgent(
  'Hola Ghost, responde con la palabra OK si puedes escucharme.',
  { sessionKey: 'test-session' },
  (delta) => process.stdout.write(delta),
  (err, final) => {
    if (err) {
      console.error('\nError:', err);
    } else {
      console.log('\nFinal response received successfully.');
    }
    process.exit(err ? 1 : 0);
  }
);
