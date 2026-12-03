#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const file = process.argv[2];
if (!file || process.argv.includes('--help')) {
  console.log('Usage: node rank-work.js <items.json>\nJSON: [{"id":"R1","value":5,"effort":2,"risk":1}] (scores 1-5)');
  process.exit(file ? 0 : 2);
}

try {
  const items = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8').replace(/^\uFEFF/, ''));
  if (!Array.isArray(items) || items.some((x) => !x.id || ['value', 'effort', 'risk'].some((k) => !Number.isFinite(x[k]) || x[k] < 1 || x[k] > 5))) {
    throw new Error('Expected an array of items with id and value/effort/risk scores from 1 to 5.');
  }
  const ranked = items.map((item) => ({ ...item, discussionScore: item.value * 2 - item.effort - item.risk }))
    .sort((a, b) => b.discussionScore - a.discussionScore);
  console.log(JSON.stringify(ranked, null, 2));
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
