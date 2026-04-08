'use strict';

const path = require('path');
const { collectInputs } = require('./prompts');
const { deriveVariables } = require('./variables');
const { generate } = require('./generator');

/**
 * Converts a company name to a URL/directory-safe slug.
 * E.g. "Nova Safra Digital" → "nova-safra-digital"
 */
function toSlug(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Main entry point — called from bin/cli.js.
 *
 * @param {string[]} args - CLI arguments (process.argv.slice(2))
 */
async function run(args) {
  const useDefaults = args.includes('--defaults');

  console.log('\n🚀  Business OS Generator\n');

  let inputs = {};
  if (!useDefaults) {
    inputs = await collectInputs();
  } else {
    console.log('Usando dados padrão da Nova Safra Digital (--defaults)\n');
  }

  const vars = deriveVariables(inputs);

  const slug = toSlug(vars.empresa);
  const outputDir = path.join(process.cwd(), `${slug}-os`);

  console.log(`\nGerando Business OS para "${vars.empresa}"...`);
  console.log(`Destino: ${outputDir}\n`);

  generate(vars, outputDir);

  console.log(`
✅  Business OS gerado com sucesso!

Próximos passos:
  1. cd ${slug}-os
  2. Copie context.example.md para context.md e preencha com os dados reais da sua empresa
  3. Abra o projeto no Claude Code (claude .) para começar a usar os agentes
  4. Leia o CLAUDE.md na raiz para entender o sistema de agentes

Documentação: https://github.com/angelocerqueira/business-os
`);
}

module.exports = { run };
