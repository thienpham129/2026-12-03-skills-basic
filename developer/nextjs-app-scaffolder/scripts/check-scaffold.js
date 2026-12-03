#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
if (process.argv.includes('--help')) {
  console.log('Usage: node check-scaffold.js [project-root]\nChecks common App Router files and package scripts without modifying files.');
  process.exit(0);
}
const app = fs.existsSync(path.join(root, 'src', 'app')) ? path.join(root, 'src', 'app') : path.join(root, 'app');
const checks = [
  ['package.json', fs.existsSync(path.join(root, 'package.json'))],
  ['App Router directory', fs.existsSync(app)],
  ['page entry (page.js/tsx/ts/jsx)', ['page.tsx', 'page.ts', 'page.jsx', 'page.js'].some((f) => fs.existsSync(path.join(app, f)))],
  ['root layout (layout.js/tsx/ts/jsx)', ['layout.tsx', 'layout.ts', 'layout.jsx', 'layout.js'].some((f) => fs.existsSync(path.join(app, f)))],
];
let scripts = {};
try {
  scripts = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).scripts || {};
} catch (error) {
  if (checks[0][1]) console.error(`Cannot parse package.json: ${error.message}`);
}
checks.push(['dev script', Boolean(scripts.dev)], ['build script', Boolean(scripts.build)]);
checks.forEach(([name, ok]) => console.log(`${ok ? 'OK' : 'MISSING'} ${name}`));
if (checks.some(([, ok]) => !ok)) process.exitCode = 1;
