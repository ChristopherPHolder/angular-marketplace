/**
 * Keeps the libraries in `libs/` in step with the plan in `tools/map/map.json`.
 *
 *   npm run libraries                      refresh the files around every existing library
 *   npm run libraries -- core/ toolkit/    also create the planned ones whose path starts like this
 *   npm run libraries -- --check           change nothing, fail if something is out of step or used by nobody
 *
 * It never touches `src` once that exists, except in `<area>/registration`,
 * which it writes itself. See `registry.mjs`.
 */
import {
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import { purposeOf } from '../map/purpose.mjs';
import { planLibraries } from '../map/libraries.mjs';
import { VERSION, configFiles, importPathOf } from './config-files.mjs';
import { readAhead, remember, textOf } from './files.mjs';
import { findImports } from './imports.mjs';
import { REGISTRY_FOLDERS, registryFiles } from './registry.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
// The generator runs this too, with arguments of its own.
const isMain = process.argv[1]?.endsWith('sync.mjs');
const wanted = isMain ? args.filter((arg) => !arg.startsWith('--')) : [];

await readAhead(join(root, 'libs'));

const plan = planLibraries();
const packages = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const prettier = await resolveConfig(join(root, 'package.json'));
const outOfStep = [];
const imported = new Map();
const problems = [];

// First, because it writes the code of the registrations.
await writeRegistry();

const paths = [...plan.keys()].filter(
  (path) =>
    existsSync(join(root, 'libs', path, 'src')) ||
    wanted.some((start) => path.startsWith(start)),
);

for (const path of paths) {
  const library = plan.get(path);
  const folder = join(root, 'libs', path);
  const generated = isGenerated(folder);
  const imports = findImports(join(folder, 'src'));
  imported.set(path, imports);

  for (const name of imports.published) {
    const target = name.startsWith('@marketplace/') && name.slice(13);
    if (!target) continue;
    const free = /^(toolkit|design-system)\//.test(target);
    if (!plan.has(target))
      problems.push(`${path} imports ${target}, which isn't in the map`);
    else if (!free && !library.imports.includes(target))
      problems.push(`${path} imports ${target}, but the map doesn't say so`);
  }

  // Interfaces, and lists that are written from the plan.
  const isPlain = ['contract', 'registration'].includes(library.type);
  if (imports.hasCode && !imports.tested && !isPlain) {
    problems.push(`${path} has no tests`);
  }

  const files = configFiles(library, {
    dependencies: Object.fromEntries(
      [...imports.published].sort().map((name) => [name, versionOf(name)]),
    ),
    generated,
    tested: imports.tested,
    purpose: purposeOf(path),
  });
  for (const [name, content] of Object.entries(files)) {
    await write(join(folder, name), content);
  }
  if (!checkOnly && !existsSync(join(folder, 'src/index.ts'))) {
    mkdirSync(join(folder, 'src'), { recursive: true });
    writeFileSync(join(folder, 'src/index.ts'), 'export {};\n');
  }
}

await writePaths();

problems.push(...findCircles());
if (checkOnly) problems.push(...findUnused());
for (const problem of problems) console.error(problem);
if (checkOnly)
  for (const file of outOfStep) console.error(`Out of step: ${file}`);
console.log(`${paths.length} of ${plan.size} planned libraries exist`);
if (problems.length || (checkOnly && outOfStep.length)) process.exitCode = 1;

/**
 * Libraries that need each other. Nx builds nothing at all then, and it counts
 * what tests import as well.
 */
function findCircles() {
  const needs = new Map(
    [...imported].map(([path, { published, inSpecs }]) => [
      path,
      [...published, ...inSpecs]
        .filter((name) => name.startsWith('@marketplace/'))
        .map((name) => name.slice('@marketplace/'.length))
        .filter((name) => name !== path && imported.has(name)),
    ]),
  );
  const done = new Set();
  const circles = [];
  const follow = (path, way) => {
    const start = way.indexOf(path);
    if (start >= 0) {
      const circle = [...way.slice(start), path].join(' → ');
      circles.push(`${circle}: they need each other, in code or in tests`);
    } else if (!done.has(path)) {
      for (const next of needs.get(path)) follow(next, [...way, path]);
      done.add(path);
    }
  };
  for (const path of needs.keys()) follow(path, []);
  return circles;
}

/**
 * Libraries nobody needs. Being used in a test doesn't count, unless it is a
 * library for tests. Write what you need, not what somebody might need one day.
 */
function findUnused() {
  const inCode = new Set(findImports(join(root, 'apps')).published);
  const inTests = new Set();
  for (const [path, { published, inSpecs }] of imported) {
    for (const name of published)
      (isForTests(path) ? inTests : inCode).add(name);
    for (const name of inSpecs) {
      // Its own tests use it through a relative path, or not at all.
      if (name !== importPathOf(path)) inTests.add(name);
    }
  }
  return [...imported.keys()]
    .filter((path) => {
      const name = importPathOf(path);
      return isForTests(path) ? !inTests.has(name) : !inCode.has(name);
    })
    .map((path) =>
      inTests.has(importPathOf(path))
        ? `${path} is only used by tests`
        : `${path} is used by nobody`,
    );
}

/** `toolkit/testing` as well, which only has functions. */
function isForTests(path) {
  return path.endsWith('/testing');
}

/** Generated libraries say so in their tags. Taking the tag away makes the code yours. */
function isGenerated(folder) {
  const file = join(folder, 'project.json');
  return textOf(file)?.includes('origin:generated') ?? false;
}

function versionOf(name) {
  if (name.startsWith('@marketplace/')) return VERSION;
  const version = packages.dependencies[name] ?? packages.devDependencies[name];
  if (!version) throw new Error(`${name} isn't in package.json`);
  return version.replace(/^~(\d+\.\d+)\.\d+$/, '^$1.0');
}

async function write(file, content) {
  const formatted = /\.(json|md|ts)$/.test(file)
    ? await format(content, { ...prettier, filepath: file })
    : content;
  if (textOf(file) === formatted) return;
  if (checkOnly) {
    outOfStep.push(file.slice(root.length));
    return;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, formatted);
  remember(file, formatted);
}

/** Every library with an `index.ts`, so TypeScript and Nx can find it by name. */
async function writePaths() {
  const file = join(root, 'tsconfig.base.json');
  const config = JSON.parse(readFileSync(file, 'utf8'));
  const found = globSync('libs/**/src/index.ts', {
    cwd: root,
    exclude: ['**/node_modules'],
  });
  config.compilerOptions.paths = Object.fromEntries(
    found
      .sort()
      .map((index) => [
        importPathOf(index.slice('libs/'.length, -'/src/index.ts'.length)),
        [`./${index}`],
      ]),
  );
  await write(file, JSON.stringify(config));
}

/** What is loaded by name. Also takes away what is no longer in the plan. */
async function writeRegistry() {
  const registry = registryFiles(root);
  problems.push(...registry.problems);
  for (const [file, content] of Object.entries(registry.files)) {
    await write(join(root, file), content);
  }
  // An area that waits for later has nothing to say, not even in its settings.
  for (const folder of globSync('libs/*/registration', { cwd: root })) {
    const isNeeded = Object.keys(registry.files).some((file) =>
      file.startsWith(`${folder}/`),
    );
    if (isNeeded) continue;
    if (checkOnly) outOfStep.push(folder);
    else rmSync(join(root, folder), { recursive: true });
  }
  for (const folder of REGISTRY_FOLDERS) {
    for (const file of globSync(`${folder}/**/*.ts`, { cwd: root })) {
      if (registry.files[file]) continue;
      if (checkOnly) outOfStep.push(file);
      else rmSync(join(root, file));
    }
  }
}
