#!/usr/bin/env node
/**
 * Fails the build if any generated file would shadow a protected short link.
 * Cloudflare Redirect Rules run before static assets, so a page at /meets would
 * never be served — but it signals a mistake, and would break if rules were removed.
 */
import { existsSync, readFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/content/profile.ts', import.meta.url), 'utf8');
const m = src.match(/PROTECTED_ROUTES\s*=\s*\[([^\]]+)\]/);
if (!m) { console.error('check-routes: PROTECTED_ROUTES not found'); process.exit(1); }
const routes = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
const dist = new URL('../dist', import.meta.url).pathname;
const clashes = routes.flatMap((r) => [`${r}.html`, `${r}/index.html`, r].filter((p) => existsSync(dist + p)));
if (clashes.length) {
  console.error(`✗ Protected short links shadowed by built files: ${clashes.join(', ')}`);
  process.exit(1);
}
console.log(`✓ ${routes.length} protected short links are free: ${routes.join(' ')}`);
