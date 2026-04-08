'use strict';

const DEFAULTS = {
  empresa: 'Nova Safra Digital',
  setor: 'SaaS de gestão para restaurantes e food service',
  fundador: 'Lucas Mendes',
  cofundador: 'Marina Costa',
  produto_principal: 'Cozinha Digital',
  produto_principal_desc: 'Plataforma SaaS que unifica cardápio, estoque, fornecedores e delivery',
  produto_secundario: 'Menu IA',
  produto_secundario_desc: 'Gerador de cardápios otimizados por IA',
  mrr: '18.000',
  meta_mrr: '150.000',
  num_pessoas: '6',
  ticket_medio: '1.500',
};

/**
 * Derives all template variables from user inputs, merging with defaults.
 * Calculates derived values: num_clientes and num_leads.
 *
 * @param {Object} inputs - partial or full set of user inputs
 * @returns {Object} complete variables object ready for template substitution
 */
function deriveVariables(inputs) {
  const vars = Object.assign({}, DEFAULTS, inputs);

  // Normalise MRR and ticket_medio: strip dots/commas for calculation
  const mrrRaw = String(vars.mrr).replace(/\./g, '').replace(',', '.');
  const ticketRaw = String(vars.ticket_medio).replace(/\./g, '').replace(',', '.');

  const mrrNum = parseFloat(mrrRaw) || 0;
  const ticketNum = parseFloat(ticketRaw) || 1;

  const numClientes = Math.round(mrrNum / ticketNum);
  const numLeads = numClientes * 7;

  vars.num_clientes = String(numClientes);
  vars.num_leads = String(numLeads);

  return vars;
}

module.exports = { DEFAULTS, deriveVariables };
