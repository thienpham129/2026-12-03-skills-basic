#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const file = process.argv[2];
if (!file || process.argv.includes('--help')) {
  console.log('Usage: node format-bug-handoff.js <bug.json>\nRequired fields: title, steps (array), expected, actual.');
  process.exit(file ? 0 : 2);
}
try {
  const bug = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8').replace(/^\uFEFF/, ''));
  const missing = ['title', 'steps', 'expected', 'actual'].filter((key) => !bug[key] || (key === 'steps' && (!Array.isArray(bug.steps) || bug.steps.length === 0)));
  if (missing.length) throw new Error(`Missing or invalid fields: ${missing.join(', ')}`);
  console.log(JSON.stringify({
    id: bug.id || 'UNASSIGNED',
    title: bug.title,
    requirementId: bug.requirementId || null,
    severity: bug.severity || 'needs-triage',
    environment: bug.environment || 'not provided',
    steps: bug.steps,
    expected: bug.expected,
    actual: bug.actual,
    evidence: bug.evidence || [],
  }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
