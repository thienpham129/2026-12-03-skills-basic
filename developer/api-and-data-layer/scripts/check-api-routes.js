#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
if (process.argv.includes('--help')) {
  console.log('Usage: node check-api-routes.js [project-root]\nChecks App Router API route files for named HTTP method exports.');
  process.exit(0);
}
const app = fs.existsSync(path.join(root, 'src', 'app')) ? path.join(root, 'src', 'app') : path.join(root, 'app');
const api = path.join(app, 'api');
const files = [];
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full);
    else if (/^route\.(js|jsx|ts|tsx)$/.test(item.name)) files.push(full);
  }
}
walk(api);
if (!fs.existsSync(api)) {
  console.log('No app/api directory found.');
  process.exit(0);
}
const methods = /\bexport\s+(?:async\s+)?function\s+(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\b|\bexport\s+(?:const|let)\s+(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\s*=/g;
let failed = false;
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const found = new Set([...source.matchAll(methods)].map((match) => match[1] || match[2]));
  const ok = found.size > 0;
  console.log(`${ok ? 'OK' : 'CHECK'} ${path.relative(root, file)}${ok ? ` (${[...found].join(', ')})` : ' — no named HTTP method export found'}`);
  if (!ok) failed = true;
}
if (files.length === 0) console.log('No route handler files found.');
if (failed) process.exitCode = 1;
