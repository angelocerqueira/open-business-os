'use strict';

const fs = require('fs');
const path = require('path');

/**
 * Replaces all {{key}} occurrences in content with the corresponding var value.
 *
 * @param {string} content - raw template content
 * @param {Object} vars - key/value map of variables
 * @returns {string} content with placeholders replaced
 */
function replaceVars(content, vars) {
  return content.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : match;
  });
}

/**
 * Recursively lists all files under a directory.
 *
 * @param {string} dir - absolute path to scan
 * @returns {string[]} array of absolute file paths
 */
function walkDir(dir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

/**
 * Reads all files from templatesDir, substitutes vars, and writes to outputDir.
 * Preserves the directory structure relative to templatesDir.
 *
 * @param {Object} vars - template variables
 * @param {string} outputDir - destination directory (created if absent)
 * @param {string} [templatesDir] - source templates directory
 */
function generate(vars, outputDir, templatesDir) {
  const tmplDir = templatesDir || path.join(__dirname, '..', 'templates');

  if (!fs.existsSync(tmplDir)) {
    throw new Error(`Diretório de templates não encontrado: ${tmplDir}`);
  }

  const files = walkDir(tmplDir);

  for (const srcPath of files) {
    const relative = path.relative(tmplDir, srcPath);
    const destPath = path.join(outputDir, relative);

    // Ensure destination directory exists
    const destDir = path.dirname(destPath);
    fs.mkdirSync(destDir, { recursive: true });

    const raw = fs.readFileSync(srcPath, 'utf8');
    const processed = replaceVars(raw, vars);

    fs.writeFileSync(destPath, processed, 'utf8');
    console.log(`  ✓ ${relative}`);
  }
}

module.exports = { replaceVars, walkDir, generate };
