// Smoke test — verify the engine returns expected shape.
const { decide } = require('../src/engine');
const r = decide({ intent: 'test' });
if (!r.ok || typeof r.confidence !== 'number') { console.error('FAIL', r); process.exit(1); }
console.log('SMOKE PASS', JSON.stringify(r));
