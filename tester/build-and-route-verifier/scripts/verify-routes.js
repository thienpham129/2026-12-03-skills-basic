#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const args = process.argv.slice(2);
if (args.includes('--help')) {
  console.log('Usage: node verify-routes.js [project-root] [--route /path ...]\nChecks expected App Router page files without starting a server.');
  process.exit(0);
}
const rootArg = args.length && !args[0].startsWith('--') ? args[0] : '.';
const expected = [];
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--route' && args[i + 1]) expected.push(args[i + 1]), i += 1;
}
const root = path.resolve(rootArg);
const app = fs.existsSync(path.join(root, 'src', 'app')) ? path.join(root, 'src', 'app') : path.join(root, 'app');
const extensions = ['.js', '.jsx', '.ts', '.tsx'];
let failed = false;
for (const route of expected) {
  if (!route.startsWith('/') || route.includes('..')) {
    console.error(`Invalid route path: ${route}`);
    failed = true;
    continue;
  }
  const segments = route.split('/').filter(Boolean).map((part) => part.startsWith('*') ? `[...${part.slice(1)}]` : part.startsWith(':') ? `[${part.slice(1)}]` : part);
  const dir = path.join(app, ...segments);
  const file = segments.length ? extensions.map((ext) => path.join(dir, `page${ext}`)).find(fs.existsSync) : extensions.map((ext) => path.join(app, `page${ext}`)).find(fs.existsSync);
  console.log(`${file ? 'OK' : 'MISSING'} ${route}${file ? ` -> ${path.relative(root, file)}` : ''}`);
  if (!file) failed = true;
}
if (!expected.length) console.log('No expected routes supplied; pass --route /path for each required page.');
if (failed) process.exitCode = 1;
