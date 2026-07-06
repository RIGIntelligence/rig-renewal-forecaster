# rig-renewal-forecaster

> Subscription renewal risk score with intervention playbook

[![RIG OS Agency](https://img.shields.io/badge/rig--os--agency-operator--grade-5a3a8a)](#)
[![Build: PASS](https://img.shields.io/badge/build-PASS-5ab896)](#)
[![License: UNLICENSED](https://img.shields.io/badge/license-UNLICENSED-9c9c9c)](#)

---

## What this is

`rig-renewal-forecaster` is one of 188+ modular components in the **RIGIntelligence / RIG OS Agency** stack.
It ships **operator-grade, proof-backed, deterministic-before-agentic** — the same doctrine
that powers the $10M-ARR RIG OS Agency production app.

## Quick start

```bash
git clone https://github.com/RIGIntelligence/rig-renewal-forecaster.git
cd rig-renewal-forecaster
node src/engine.js
```

## Inputs / outputs

```js
const { decide } = require('./src/engine');
const result = decide({ intent: 'qualify a $50K dental client in Austin' });
// -> { ok: true, engine: 'sigma-1', antiGeneric: 0.83, rigL: 0.71, confidence: 0.78, artifacts: [...] }
```

## Doctrine

- **Anti-Generic Force ≥ 80** internal / **≥ 85** public-facing
- **RIG-L** deviation engines (40) run Physics → Cognitive → Nature → RIG-L → Detonation
- **Code owns decisions; LLM assists transformation; gates decide if it ships; ProofPacket or it did not happen**
- **No source, no number. No mechanism, no claim. No gate JSON, no ship.**

## License

UNLICENSED — internal RIGIntelligence module. Not for redistribution.
