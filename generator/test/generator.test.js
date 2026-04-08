'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { replaceVars } = require('../src/generator');

test('replaces a simple variable', () => {
  const result = replaceVars('Olá, {{empresa}}!', { empresa: 'Acme' });
  assert.equal(result, 'Olá, Acme!');
});

test('replaces multiple occurrences of the same variable', () => {
  const result = replaceVars('{{empresa}} é a melhor. Sério, {{empresa}}.', {
    empresa: 'Acme',
  });
  assert.equal(result, 'Acme é a melhor. Sério, Acme.');
});

test('replaces multiple different variables', () => {
  const result = replaceVars(
    'Fundado por {{fundador}} e {{cofundador}} na {{empresa}}.',
    { fundador: 'João', cofundador: 'Maria', empresa: 'Acme' }
  );
  assert.equal(result, 'Fundado por João e Maria na Acme.');
});

test('does not alter text without variables', () => {
  const input = 'Texto sem nenhum placeholder aqui.';
  const result = replaceVars(input, { empresa: 'Acme' });
  assert.equal(result, input);
});

test('leaves unknown placeholders intact', () => {
  const result = replaceVars('Olá {{nome}} de {{empresa}}', {
    empresa: 'Acme',
  });
  assert.equal(result, 'Olá {{nome}} de Acme');
});

test('handles empty vars object', () => {
  const result = replaceVars('{{empresa}}', {});
  assert.equal(result, '{{empresa}}');
});
