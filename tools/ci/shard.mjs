/**
 * Runs one part of a target's projects, so that CI can spread them over several
 * machines.
 *
 *   node tools/ci/shard.mjs test 2/8 --parallel=4
 *
 * Every machine works out the same parts on its own: the biggest project goes
 * first, each to the part with the least in it. What follows the part is given
 * to Nx.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** What a project costs before its first line, in lines. */
const STARTING = 1000;

const [target, part, ...options] = process.argv.slice(2);
const [index, count] = (part ?? '').split('/').map(Number);
if (!target || !(index >= 1 && index <= count)) {
  console.error('Usage: node tools/ci/shard.mjs <target> <part>/<parts>');
  process.exit(1);
}

const nx = (...args) =>
  execFileSync('npx', ['nx', ...args], {
    encoding: 'utf8',
    maxBuffer: 2 ** 28,
  });
const { graph } = JSON.parse(nx('graph', '--print'));

const sizeOf = (root) =>
  globSync(join(root, '**/*.{ts,html,scss}'), {
    exclude: ['**/node_modules/**'],
  }).reduce(
    (lines, file) => lines + readFileSync(file, 'utf8').split('\n').length,
    STARTING,
  );

const projects = Object.values(graph.nodes)
  .filter(({ data }) => data.targets?.[target])
  .map(({ name, data }) => ({ name, size: sizeOf(data.root) }))
  .sort((a, b) => b.size - a.size || a.name.localeCompare(b.name));

const parts = Array.from({ length: count }, () => ({ size: 0, names: [] }));
for (const { name, size } of projects) {
  const least = parts.reduce((a, b) => (b.size < a.size ? b : a));
  least.size += size;
  least.names.push(name);
}

const { names, size } = parts[index - 1];
console.log(
  `Part ${part} of ${target}: ${names.length} of ${projects.length} projects, ${size} lines`,
);
if (!names.length) process.exit(0);
const { status } = spawnSync(
  'npx',
  ['nx', 'run-many', '-t', target, `--projects=${names.join(',')}`, ...options],
  { stdio: 'inherit' },
);
process.exit(status ?? 1);
