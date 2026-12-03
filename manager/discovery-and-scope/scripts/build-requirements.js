#!/usr/bin/env node
'use strict';

const args = process.argv.slice(2);
const project = { name: '', audience: '', pages: [], features: [], openQuestions: [] };

for (let i = 0; i < args.length; i += 1) {
  const flag = args[i];
  if (flag === '--help') {
    console.log('Usage: node build-requirements.js --name NAME [--audience TEXT] [--page NAME] [--feature NAME]');
    process.exit(0);
  }
  if (!['--name', '--audience', '--page', '--feature'].includes(flag) || !args[i + 1]) {
    console.error(`Invalid or incomplete argument: ${flag}`);
    process.exit(2);
  }
  const value = args[++i];
  if (flag === '--name') project.name = value;
  if (flag === '--audience') project.audience = value;
  if (flag === '--page') project.pages.push(value);
  if (flag === '--feature') project.features.push(value);
}

if (!project.name) {
  console.error('A project name is required. Use --help for usage.');
  process.exit(2);
}
project.requirements = [...project.pages.map((item, index) => ({ id: `PAGE-${index + 1}`, kind: 'page', item })),
  ...project.features.map((item, index) => ({ id: `FEAT-${index + 1}`, kind: 'feature', item }))];
project.openQuestions = ['Confirm acceptance checks and unresolved assumptions with the user.'];
console.log(JSON.stringify(project, null, 2));
