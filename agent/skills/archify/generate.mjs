#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root = path.dirname(fileURLToPath(import.meta.url));
const [type, sourceArg, outputArg] = process.argv.slice(2);
if (!type || !sourceArg || !outputArg || process.argv.length !== 5) throw new Error('Usage: node generate.mjs <type> <source.json> <output.html>');
const source = path.resolve(sourceArg), output = path.resolve(outputArg);
if (!output.endsWith('.html')) throw new Error('Output must end in .html');
const spec = JSON.parse(fs.readFileSync(source, 'utf8'));
if (!['none', 'trace'].includes(spec.meta?.animation)) throw new Error('Set meta.animation explicitly: none by default; trace only when requested.');
const result = spawnSync(process.execPath, [path.join(root, 'bin/archify.mjs'), 'render', type, source, output], { stdio: 'inherit', env: { ...process.env, ARCHIFY_UPDATE_CHECK_DISABLED: '1' } });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
console.log(output);
