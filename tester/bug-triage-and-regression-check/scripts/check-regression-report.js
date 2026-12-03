#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const file = process.argv[2];
if (!file || process.argv.includes('--help')) {
  console.log('Usage: node check-regression-report.js <report.json>\nRequired: title, steps (non-empty array), expected, actual, environment.');
  process.exit(file ? 0 : 2);
}
try {
  const report = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8').replace(/^\uFEFF/, ''));
  const required = ['title', 'steps', 'expected', 'actual', 'environment'];
  const missing = required.filter((key) => !report[key] || (key === 'steps' && (!Array.isArray(report.steps) || report.steps.length === 0)));
  const result = { validForHandoff: missing.length === 0, missingFields: missing, requirementId: report.requirementId || null, severity: report.severity || 'unassigned' };
  console.log(JSON.stringify(result, null, 2));
  if (missing.length) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
