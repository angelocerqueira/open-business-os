'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { deriveVariables, DEFAULTS } = require('../src/variables');

test('uses defaults when no inputs provided', () => {
  const vars = deriveVariables({});
  assert.equal(vars.empresa, DEFAULTS.empresa);
  assert.equal(vars.setor, DEFAULTS.setor);
  assert.equal(vars.fundador, DEFAULTS.fundador);
  assert.equal(vars.cofundador, DEFAULTS.cofundador);
  assert.equal(vars.produto_principal, DEFAULTS.produto_principal);
  assert.equal(vars.produto_secundario, DEFAULTS.produto_secundario);
  assert.equal(vars.mrr, DEFAULTS.mrr);
  assert.equal(vars.meta_mrr, DEFAULTS.meta_mrr);
  assert.equal(vars.num_pessoas, DEFAULTS.num_pessoas);
  assert.equal(vars.ticket_medio, DEFAULTS.ticket_medio);
});

test('overrides defaults with provided inputs', () => {
  const inputs = {
    empresa: 'Acme Corp',
    fundador: 'João Silva',
    mrr: '5.000',
    ticket_medio: '500',
  };
  const vars = deriveVariables(inputs);
  assert.equal(vars.empresa, 'Acme Corp');
  assert.equal(vars.fundador, 'João Silva');
  assert.equal(vars.mrr, '5.000');
  // Untouched defaults remain
  assert.equal(vars.cofundador, DEFAULTS.cofundador);
  assert.equal(vars.produto_principal, DEFAULTS.produto_principal);
});

test('calculates num_clientes correctly as MRR / ticket_medio', () => {
  const vars = deriveVariables({ mrr: '18.000', ticket_medio: '1.500' });
  // 18000 / 1500 = 12
  assert.equal(vars.num_clientes, '12');
});

test('calculates num_leads as 7 times num_clientes', () => {
  const vars = deriveVariables({ mrr: '18.000', ticket_medio: '1.500' });
  // 12 * 7 = 84 (rounded from 12.0 * 7)
  const expected = String(Math.round(18000 / 1500) * 7);
  assert.equal(vars.num_leads, expected);
});

test('num_clientes rounds correctly with non-integer result', () => {
  // 10000 / 1500 = 6.67 → rounds to 7
  const vars = deriveVariables({ mrr: '10.000', ticket_medio: '1.500' });
  assert.equal(vars.num_clientes, '7');
});

test('num_leads is 7x num_clientes for arbitrary values', () => {
  const vars = deriveVariables({ mrr: '30.000', ticket_medio: '1.000' });
  // 30000 / 1000 = 30, 30 * 7 = 210
  assert.equal(vars.num_clientes, '30');
  assert.equal(vars.num_leads, '210');
});
