/**
 * Writes the files around the code in `libs/`, and checks what its parts use.
 *
 *   npm run libraries                      refresh the files around every existing library
 *   npm run libraries -- orders/history/ui   also start a new part
 *   npm run libraries -- --check           change nothing, fail if something is out of step or used by nobody
 *
 * It never touches code, except in `<area>/registration`, which it writes from the
 * plan in `tools/map/map.json`. See `registry.mjs`.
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
import { map } from '../map/plan.mjs';
import { configFiles, importPathOf } from './config-files.mjs';
import { readAhead, remember, textOf } from './files.mjs';
import { findImports } from './imports.mjs';
import { findParts, packageOf } from './parts.mjs';
import { REGISTRY_FOLDERS, registryFiles } from './registry.mjs';
import { MAY_USE } from './type-rules.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const wanted = args.filter((arg) => !arg.startsWith('--'));

await readAhead(join(root, 'libs'));

const prettier = await resolveConfig(join(root, 'package.json'));
const outOfStep = [];
const imported = new Map();
/** The libraries whose code is in several parts, and those parts. */
const partsOf = new Map();
const problems = [];

/** What others build on. Areas and kinds of things mostly say how they differ, and are tested where they do more. */
const TESTED = ['core', 'design-system', 'toolkit', 'server', 'shell'];

// First, because it writes the code of the registrations.
await writeRegistry();

for (const path of wanted.filter(
  (one) => !existsSync(join(root, 'libs', one)),
)) {
  mkdirSync(join(root, 'libs', path, 'src'), { recursive: true });
  writeFileSync(join(root, 'libs', path, 'src/index.ts'), 'export {};\n');
}
// After the registrations, which are parts too.
const parts = findParts(root);

for (const { path, type, layer } of parts.values()) {
  if (!MAY_USE[type]) {
    problems.push(`Nobody knows what ${path} is, going by its name`);
    continue;
  }
  const imports = findImports(join(root, 'libs', path, 'src'));
  imported.set(path, imports);
  partsOf.set(packageOf(path), [...(partsOf.get(packageOf(path)) ?? []), path]);

  for (const name of imports.published) {
    const target = name.startsWith('@marketplace/') && name.slice(13);
    if (!target) continue;
    const used = parts.get(target);
    if (!used) problems.push(`${path} imports ${target}, which doesn't exist`);
    else if (!MAY_USE[type].includes(used.type))
      problems.push(
        `${path} is ${type}, so it can't use ${target}, which is ${used.type}`,
      );
  }
  if (type === 'ui' && imports.usesHttp)
    problems.push(`${path} is ui, so it can't ask a server for anything`);

  // Interfaces, lists that are written from the plan, routes the app tests all at
  // once, and helpers of tests.
  const isPlain = ['contract', 'registration', 'shell', 'testing'].includes(
    type,
  );
  if (imports.hasCode && !imports.tested && !isPlain && TESTED.includes(layer))
    problems.push(`${path} has no tests`);
}

for (const [name, own] of partsOf) await writePackage(name, own);
await writePaths();
tidyUp();

problems.push(
  ...findCircles((path) => path),
  ...findCircles(packageOf),
  ...findWrongSizes(),
);
if (checkOnly) problems.push(...findUnused());
for (const problem of problems) console.error(problem);
if (checkOnly)
  for (const file of outOfStep) console.error(`Out of step: ${file}`);
console.log(`${partsOf.size} libraries with ${parts.size} parts`);
if (problems.length || (checkOnly && outOfStep.length)) process.exitCode = 1;

/**
 * Libraries that need each other. Nx builds nothing at all then, and it counts
 * what tests import as well.
 */
function findCircles(projectOf) {
  const needs = new Map();
  for (const [path, { published, inSpecs }] of imported) {
    const project = projectOf(path);
    const all = needs.get(project) ?? new Set();
    for (const name of [...published, ...inSpecs]) {
      const target = name.startsWith('@marketplace/') && name.slice(13);
      if (imported.has(target) && projectOf(target) !== project)
        all.add(projectOf(target));
    }
    needs.set(project, all);
  }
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

/** Whether an area should be one library or one per domain. The numbers are in decision 28. */
function findWrongSizes() {
  return map.areas.flatMap(({ name, split }) => {
    const files = globSync(`libs/${name}/**/*.{ts,html,scss}`, { cwd: root });
    const lines = files
      .filter((file) => !file.endsWith('.spec.ts'))
      .reduce(
        (sum, file) =>
          sum + readFileSync(join(root, file), 'utf8').split('\n').length,
        0,
      );
    if (!split && lines > 20_000)
      return `${name} has ${lines} lines, too many for one library: "split": true`;
    if (split && lines < 15_000)
      return `${name} has only ${lines} lines, so it can be one library`;
    return [];
  });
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

/** Takes away the project files of what is a part now, and what is around nothing. */
function tidyUp() {
  const projects = new Set(partsOf.keys());
  for (const file of globSync('libs/**/project.json', {
    cwd: root,
    exclude: ['**/node_modules'],
  })) {
    const folder = dirname(file);
    const path = folder.slice('libs/'.length);
    if (projects.has(path)) continue;
    const leftovers = ['README.md', 'project.json', 'tsconfig.json'].filter(
      (name) => existsSync(join(root, folder, name)),
    );
    if (checkOnly) outOfStep.push(...leftovers.map((one) => join(folder, one)));
    else for (const one of leftovers) rmSync(join(root, folder, one));
  }
}

/** One library around the parts in a folder. */
async function writePackage(name, own) {
  const types = new Set(own.map((path) => parts.get(path).type));
  const library = {
    path: name,
    layer: parts.get(own[0]).layer,
    type: types.size > 1 ? 'domain' : [...types][0],
  };
  const about = {
    tested: own.some((path) => imported.get(path).tested),
    purpose: `One library with these parts. Import each by its own path, such as \`${importPathOf(own[0])}\`.\n\n${own.map((path) => `- \`${path.slice(name.length + 1)}\`: ${purposeOf(path)}`).join('\n')}`,
  };
  for (const [file, content] of Object.entries(configFiles(library, about))) {
    await write(join(root, 'libs', name, file), content);
  }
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

/**
 * Where TypeScript and Nx find every library by name. One line for all the
 * parts of a library: TypeScript goes through this list again and again, and
 * with a line for each part the biggest library took a third longer.
 */
async function writePaths() {
  const file = join(root, 'tsconfig.base.json');
  const config = JSON.parse(readFileSync(file, 'utf8'));
  // `*` stands for any number of folders.
  const lines = [...partsOf].map(([name, [first]]) =>
    first === name ? name : `${name}/*`,
  );
  config.compilerOptions.paths = Object.fromEntries(
    lines
      .sort()
      .map((path) => [importPathOf(path), [`./libs/${path}/src/index.ts`]]),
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
      // Presets are written by hand.
      if (registry.files[file] || file.endsWith('/presets.ts')) continue;
      if (checkOnly) outOfStep.push(file);
      else rmSync(join(root, file));
    }
  }
}
