#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function parseArgs(argv) {
  const options = {
    projectName: 'my-nextjs-app',
    useSrc: true,
    typescript: true,
    tailwind: true,
    eslint: true,
    runInstall: false,
    ensureDirs: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--name' && argv[i + 1]) {
      options.projectName = argv[i + 1];
      i += 1;
    } else if (arg === '--no-src') {
      options.useSrc = false;
    } else if (arg === '--js') {
      options.typescript = false;
    } else if (arg === '--no-tailwind') {
      options.tailwind = false;
    } else if (arg === '--run') {
      options.runInstall = true;
    } else if (arg === '--ensure-dirs') {
      options.ensureDirs = true;
    }
  }

  return options;
}

function buildCreateNextAppCommand(options) {
  const parts = ['npx create-next-app@latest', options.projectName];

  parts.push(options.typescript ? '--ts' : '--js');
  parts.push(options.tailwind ? '--tailwind' : '--no-tailwind');
  parts.push('--eslint');
  parts.push('--app');
  parts.push(options.useSrc ? '--src-dir' : '--no-src-dir');
  parts.push('--import-alias "@/*"');

  if (!options.runInstall) {
    parts.push('--no-install');
  }

  return parts.join(' ');
}

function getPlannedDirectories(options) {
  const base = options.useSrc ? `${options.projectName}/src` : options.projectName;

  return [
    `${options.projectName}/public`,
    `${base}/app`,
    `${base}/app/api/health`,
    `${base}/components/ui`,
    `${base}/lib`,
    `${base}/types`,
  ];
}

function buildDirectoryTree(options) {
  const root = options.projectName;
  const prefix = options.useSrc ? 'src/' : '';

  return [
    `${root}/`,
    `├── ${prefix}app/`,
    `│   ├── api/`,
    `│   │   └── health/`,
    `│   │       └── route.ts`,
    `│   ├── layout.tsx`,
    `│   ├── page.tsx`,
    `│   └── globals.css`,
    `├── ${prefix}components/`,
    `│   └── ui/`,
    `├── ${prefix}lib/`,
    `│   └── db.ts`,
    `├── ${prefix}types/`,
    `├── public/`,
    `├── .env.local.example`,
    `└── package.json`,
  ].join('\n');
}

function ensureDirectories(targetRoot, options) {
  const dirs = getPlannedDirectories(options).map((entry) =>
    entry.replace(`${options.projectName}/`, '')
  );

  for (const relDir of dirs) {
    const fullPath = path.join(targetRoot, relDir);
    fs.mkdirSync(fullPath, { recursive: true });
  }
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const command = buildCreateNextAppCommand(options);
  const tree = buildDirectoryTree(options);

  console.log('=== Next.js Setup Plan ===');
  console.log('Command:', command);
  console.log('\nProposed Directory Structure:\n');
  console.log(tree);

  if (options.runInstall) {
    console.log('\nRunning create-next-app...');
    execSync(command, { stdio: 'inherit' });
  }

  if (options.ensureDirs) {
    const projectRoot = path.resolve(process.cwd(), options.projectName);
    if (!fs.existsSync(projectRoot)) {
      fs.mkdirSync(projectRoot, { recursive: true });
    }
    ensureDirectories(projectRoot, options);
    console.log('\nEnsured full-stack directories at:', projectRoot);
  }
}

main();