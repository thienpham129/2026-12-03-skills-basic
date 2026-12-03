#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const file = process.argv[2];
if (!file || process.argv.includes('--help')) {
  console.log('Usage: node audit-requirements.js <audit.json>\nJSON: {"requirements":[{"id":"R1","status":"pass","evidence":"..." }]}');
  process.exit(file ? 0 : 2);
}
try {
  const data = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8').replace(/^\uFEFF/, ''));
  if (!Array.isArray(data.requirements)) throw new Error('requirements must be an array.');
  const allowed = new Set(['pass', 'partial', 'fail', 'not-tested']);
  const invalid = data.requirements.filter((r) => !r.id || !allowed.has(r.status));
  const incomplete = data.requirements.filter((r) => r.status !== 'pass');
  const noEvidence = data.requirements.filter((r) => r.status === 'pass' && !r.evidence);
  console.log(JSON.stringify({ total: data.requirements.length, incomplete, invalid, passingWithoutEvidence: noEvidence }, null, 2));
  if (invalid.length || incomplete.length || noEvidence.length) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
