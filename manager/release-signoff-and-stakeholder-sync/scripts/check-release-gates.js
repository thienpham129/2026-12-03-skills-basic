#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const file = process.argv[2];
if (!file || process.argv.includes('--help')) {
  console.log('Usage: node check-release-gates.js <release.json>\nJSON: {"requirements":true,"build":true,"routes":true,"openBlockers":[]}');
  process.exit(file ? 0 : 2);
}
try {
  const report = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8').replace(/^\uFEFF/, ''));
  const missing = ['requirements', 'build', 'routes'].filter((gate) => report[gate] !== true);
  const blockers = Array.isArray(report.openBlockers) ? report.openBlockers : ['openBlockers must be an array'];
  const result = { ready: missing.length === 0 && blockers.length === 0, incompleteGates: missing, openBlockers: blockers };
  console.log(JSON.stringify(result, null, 2));
  if (!result.ready) process.exitCode = 1;
} catch (error) {
  console.error(`Cannot read release report: ${error.message}`);
  process.exit(2);
}
