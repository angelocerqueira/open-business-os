'use strict';

const prompts = require('prompts');

/**
 * Interactively collects company data from the user.
 * Returns an object with the 8 inputs, or throws if cancelled.
 */
async function collectInputs() {
  const questions = [
    {
      type: 'text',
      name: 'empresa',
      message: 'Nome da empresa',
      validate: (v) => v.trim().length > 0 || 'Obrigatório',
    },
    {
      type: 'text',
      name: 'setor',
      message: 'Setor / mercado de atuação',
      validate: (v) => v.trim().length > 0 || 'Obrigatório',
    },
    {
      type: 'text',
      name: 'produto_principal',
      message: 'Nome do produto principal',
      validate: (v) => v.trim().length > 0 || 'Obrigatório',
    },
    {
      type: 'text',
      name: 'produto_principal_desc',
      message: 'Descrição curta do produto principal (1 frase)',
      validate: (v) => v.trim().length > 0 || 'Obrigatório',
    },
    {
      type: 'number',
      name: 'num_pessoas',
      message: 'Tamanho do time (número de pessoas)',
      initial: 2,
      validate: (v) => (v > 0) || 'Deve ser maior que 0',
    },
    {
      type: 'text',
      name: 'mrr',
      message: 'MRR atual em R$ (ex: 18.000)',
      validate: (v) => v.trim().length > 0 || 'Obrigatório',
    },
    {
      type: 'text',
      name: 'meta_mrr',
      message: 'Meta de MRR em 12 meses em R$ (ex: 150.000)',
      validate: (v) => v.trim().length > 0 || 'Obrigatório',
    },
    {
      type: 'text',
      name: 'ticket_medio',
      message: 'Ticket médio mensal em R$ (ex: 1.500)',
      validate: (v) => v.trim().length > 0 || 'Obrigatório',
    },
  ];

  const response = await prompts(questions, {
    onCancel: () => {
      throw new Error('Operação cancelada pelo usuário.');
    },
  });

  // Convert num_pessoas back to string for consistency with template vars
  response.num_pessoas = String(response.num_pessoas);

  return response;
}

module.exports = { collectInputs };
