#!/usr/bin/env node
/**
 * Build script: reads all content files from the repo root (one level up from generator/),
 * applies Nova Safra → {{placeholder}} substitutions, and writes to generator/templates/.
 *
 * Also copies static files unchanged (LICENSE, .gitignore, .mcp.json.example, memory/.gitkeep).
 *
 * Run from the generator/ directory:
 *   node scripts/build-templates.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

// ─── Paths ───────────────────────────────────────────────────────────────────
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const TMPL_ROOT = path.resolve(__dirname, '..', 'templates');

// ─── Substitution map (order matters — longer/more-specific first) ────────────
// Each entry: { pattern: RegExp, replacement: string }
const SUBS = [
  // Sector/market — multiple forms
  { pattern: /SaaS B2B — Gestão para Restaurantes e Foodservice/g, replacement: '{{setor}}' },
  { pattern: /SaaS de gestão para restaurantes e food service/g, replacement: '{{setor}}' },
  { pattern: /SaaS B2B para foodservice/g, replacement: '{{setor}}' },
  { pattern: /SaaS para foodservice/g, replacement: '{{setor}}' },
  { pattern: /SaaS B2B foodservice/g, replacement: '{{setor}}' },

  // Product descriptions (before product names to avoid partial replacement)
  { pattern: /Plataforma SaaS que unifica cardápio, estoque, fornecedores e delivery/g, replacement: '{{produto_principal_desc}}' },
  { pattern: /Gerador de cardápios otimizados por IA/g, replacement: '{{produto_secundario_desc}}' },

  // MRR values — specific monetary amounts first
  { pattern: /R\$\s*18\.000/g, replacement: 'R${{mrr}}' },
  { pattern: /R\$\s*150\.000/g, replacement: 'R${{meta_mrr}}' },
  { pattern: /R\$\s*1\.500\/mês/g, replacement: 'R${{ticket_medio}}/mês' },
  { pattern: /R\$\s*1\.500\/restaurante\/mês/g, replacement: 'R${{ticket_medio}}/restaurante/mês' },

  // People count
  { pattern: /6 pessoas/g, replacement: '{{num_pessoas}} pessoas' },
  { pattern: /time de 6/g, replacement: 'time de {{num_pessoas}}' },

  // Client count (avoid replacing in generic contexts)
  { pattern: /12 restaurantes/g, replacement: '{{num_clientes}} restaurantes' },
  { pattern: /12 clientes/g, replacement: '{{num_clientes}} clientes' },

  // Lead count
  { pattern: /85 leads/g, replacement: '{{num_leads}} leads' },

  // Founders (full names before partial)
  { pattern: /Lucas Mendes \(CTO\)/g, replacement: '{{fundador}} (CTO)' },
  { pattern: /Lucas Mendes \(CTO\) \+ Marina Costa \(CEO\)/g, replacement: '{{fundador}} (CTO) + {{cofundador}} (CEO)' },
  { pattern: /Marina Costa \(CEO\) \+ Lucas Mendes \(CTO\)/g, replacement: '{{cofundador}} (CEO) + {{fundador}} (CTO)' },
  { pattern: /Marina Costa \(CEO\)/g, replacement: '{{cofundador}} (CEO)' },
  { pattern: /Lucas Mendes/g, replacement: '{{fundador}}' },
  { pattern: /Marina Costa/g, replacement: '{{cofundador}}' },

  // Product names (before company name to avoid cascade)
  { pattern: /Cozinha Digital/g, replacement: '{{produto_principal}}' },
  { pattern: /Menu IA/g, replacement: '{{produto_secundario}}' },

  // Company name
  { pattern: /Nova Safra Digital/g, replacement: '{{empresa}}' },
  { pattern: /Nova Safra/g, replacement: '{{empresa}}' },
];

// ─── Static files to copy unchanged ──────────────────────────────────────────
const STATIC_FILES = [
  'LICENSE',
  '.gitignore',
  '.mcp.json.example',
];

// ─── Directories to include (content files) ──────────────────────────────────
const CONTENT_DIRS = [
  'advisory-board',
  'comercial',
  'customer-success',
  'decisions',
  'financeiro',
  'gestao',
  'lideranca',
  'marketing',
  'produto',
  'state',
  'templates',
  'workflows',
  'memory',
  'CLAUDE.md',
  'context.example.md',
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function walkDir(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function applySubstitutions(content) {
  let result = content;
  for (const { pattern, replacement } of SUBS) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

// ─── Main ─────────────────────────────────────────────────────────────────────
let processed = 0;
let copied = 0;

// 1. Process content files
for (const entry of CONTENT_DIRS) {
  const srcPath = path.join(REPO_ROOT, entry);

  if (!fs.existsSync(srcPath)) {
    console.warn(`  WARN: not found — ${entry}`);
    continue;
  }

  const stat = fs.statSync(srcPath);

  if (stat.isFile()) {
    // Single file (like CLAUDE.md, context.example.md)
    const destPath = path.join(TMPL_ROOT, entry);
    ensureDir(destPath);
    const raw = fs.readFileSync(srcPath, 'utf8');
    fs.writeFileSync(destPath, applySubstitutions(raw), 'utf8');
    console.log(`  ✓ ${entry}`);
    processed++;
  } else {
    // Directory — walk recursively
    for (const filePath of walkDir(srcPath)) {
      const ext = path.extname(filePath).toLowerCase();
      const relative = path.relative(REPO_ROOT, filePath);
      const destPath = path.join(TMPL_ROOT, relative);
      ensureDir(destPath);

      if (ext === '.md' || ext === '.yaml' || ext === '.yml') {
        const raw = fs.readFileSync(filePath, 'utf8');
        fs.writeFileSync(destPath, applySubstitutions(raw), 'utf8');
        console.log(`  ✓ ${relative}`);
        processed++;
      } else {
        // Copy other files (e.g. .gitkeep) unchanged
        fs.copyFileSync(filePath, destPath);
        console.log(`  → ${relative} (copied as-is)`);
        copied++;
      }
    }
  }
}

// 2. Copy static files unchanged
for (const f of STATIC_FILES) {
  const srcPath = path.join(REPO_ROOT, f);
  if (!fs.existsSync(srcPath)) {
    console.warn(`  WARN: static file not found — ${f}`);
    continue;
  }
  const destPath = path.join(TMPL_ROOT, f);
  ensureDir(destPath);
  fs.copyFileSync(srcPath, destPath);
  console.log(`  → ${f} (static)`);
  copied++;
}

console.log(`\nDone. Processed: ${processed} | Copied as-is: ${copied} | Total: ${processed + copied}`);
