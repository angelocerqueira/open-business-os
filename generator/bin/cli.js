#!/usr/bin/env node
const { run } = require('../src/index');
run(process.argv.slice(2)).catch((err) => {
  console.error('Erro:', err.message);
  process.exit(1);
});
