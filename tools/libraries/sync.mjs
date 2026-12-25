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
import { map, packageOf, planLibraries } from '../map/libraries.mjs';
import { configFiles, importPathOf } from './config-files.mjs';
import { readAhead, remember, textOf } from './files.mjs';
import { findImports } from './imports.mjs';
import { originOf } from './origin.mjs';
import { REGISTRY_FOLDERS, registryFiles } from './registry.mjs';
import { MAY_USE } from './type-rules.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
// The generator runs this too, with arguments of its own.
const isMain = process.argv[1]?.endsWith('sync.mjs');
const wanted = isMain ? args.filter((arg) => !arg.startsWith('--')) : [];

await readAhead(join(root, 'libs'));

const plan = planLibraries();
const prettier = await resolveConfig(join(root, 'package.json'));
const outOfStep = [];
const imported = new Map();
/** The libraries whose code is in several parts, and those parts. */
const partsOf = new Map();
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
  const generated = originOf(path) === 'generated';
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
    else if (!MAY_USE[library.type].includes(plan.get(target).type))
      problems.push(
        `${path} is ${library.type}, so it can't use ${target}, which is ${plan.get(target).type}`,
      );
  }
  if (library.type === 'ui' && imports.usesHttp)
    problems.push(`${path} is ui, so it can't ask a server for anything`);

  // Interfaces, lists that are written from the plan, routes the app tests all at
  // once, and helpers of tests. For generated code see `tests.json` in tools/generate.
  const isPlain = ['contract', 'registration', 'shell', 'testing'].includes(
    library.type,
  );
  if (imports.hasCode && !imports.tested && !isPlain && !generated) {
    problems.push(`${path} has no tests`);
  }

  const name = packageOf(path);
  const isPart = name !== path;
  if (isPart) partsOf.set(name, [...(partsOf.get(name) ?? []), path]);
  if (!isPart) {
    await writeAround(library, {
      tested: imports.tested,
      purpose: purposeOf(path),
    });
  }
  if (!checkOnly && !existsSync(join(folder, 'src/index.ts'))) {
    mkdirSync(join(folder, 'src'), { recursive: true });
    writeFileSync(join(folder, 'src/index.ts'), 'export {};\n');
  }
}

for (const [name, parts] of partsOf) await writePackage(name, parts);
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
console.log(
  `${new Set(paths.map(packageOf)).size} libraries with ${paths.length} of ${plan.size} planned parts`,
);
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
  const projects = new Set([...plan.keys()].map(packageOf));
  for (const file of globSync('libs/**/project.json', {
    cwd: root,
    exclude: ['**/node_modules'],
  })) {
    const folder = dirname(file);
    const path = folder.slice('libs/'.length);
    if (projects.has(path)) continue;
    const isPart = plan.has(path);
    // What isn't in the plan at all may be on its way in, or a mistake to look at.
    if (!isPart && ![...plan.keys()].some((one) => one.startsWith(`${path}/`)))
      continue;
    const leftovers = ['README.md', 'project.json', 'tsconfig.json'].filter(
      (name) => existsSync(join(root, folder, name)),
    );
    if (checkOnly) outOfStep.push(...leftovers.map((one) => join(folder, one)));
    else for (const one of leftovers) rmSync(join(root, folder, one));
  }
}

/** One library around the parts in a folder. */
async function writePackage(name, parts) {
  const types = new Set(parts.map((path) => plan.get(path).type));
  await writeAround(
    {
      path: name,
      layer: plan.get(parts[0]).layer,
      type: types.size > 1 ? 'domain' : [...types][0],
    },
    {
      hasParts: true,
      tested: parts.some((path) => imported.get(path).tested),
      purpose: `One library with these parts. Import each by its own path, such as \`${importPathOf(parts[0])}\`.\n\n${parts.map((path) => `- \`${path.slice(name.length + 1)}\`: ${purposeOf(path)}`).join('\n')}`,
    },
  );
}

/** Everything around the code of a library. */
async function writeAround(library, about) {
  for (const [file, content] of Object.entries(configFiles(library, about))) {
    await write(join(root, 'libs', library.path, file), content);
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
  const found = globSync('libs/**/src/index.ts', {
    cwd: root,
    exclude: ['**/node_modules'],
  }).map((index) => index.slice('libs/'.length, -'/src/index.ts'.length));
  const lines = found
    .filter((path) => !partsOf.has(path))
    // `*` stands for any number of folders.
    .map((path) => (packageOf(path) === path ? path : `${packageOf(path)}/*`));
  config.compilerOptions.paths = Object.fromEntries(
    [...new Set(lines)]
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
      if (registry.files[file]) continue;
      if (checkOnly) outOfStep.push(file);
      else rmSync(join(root, file));
    }
  }
}
