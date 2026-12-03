#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
if (process.argv.includes('--help')) {
  console.log('Usage: node list-app-routes.js [project-root]\nLists App Router page files as URL paths; route groups are omitted.');
  process.exit(0);
}
const app = fs.existsSync(path.join(root, 'src', 'app')) ? path.join(root, 'src', 'app') : path.join(root, 'app');
const extensions = new Set(['.js', '.jsx', '.ts', '.tsx']);
const pages = [];
function walk(dir, segments) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('@') && !entry.name.startsWith('_')) walk(full, entry.name.startsWith('(') ? segments : [...segments, entry.name]);
    } else if (entry.name.startsWith('page.') && extensions.has(path.extname(entry.name))) {
      pages.push('/' + segments.map((part) => {
        const catchAll = part.match(/^\[\.\.\.(.+)\]$/);
        if (catchAll) return `*${catchAll[1]}`;
        return part.startsWith('[') ? `:${part.slice(1, -1)}` : part;
      }).join('/'));
    }
  }
}
walk(app, []);
if (!fs.existsSync(app)) {
  console.error(`App Router directory not found under ${root}`);
  process.exit(1);
}
console.log([...new Set(pages)].sort().join('\n') || '(no page routes found)');
