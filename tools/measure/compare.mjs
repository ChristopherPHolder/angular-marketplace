/**
 * Compares the setup from before with Vite and vite-plugin-ngp: what a developer
 * and CI wait for, in a real Chrome, and the memory it takes. Both compile the
 * same sources. `serve-legacy`, `build-legacy` and `test-legacy` are from before.
 *
 *   npm run compare                              everything, 5 rounds
 *   npm run compare -- serve --rounds=3
 *   npm run compare -- test --projects=design-system,account
 *   npm run compare -- build --only=legacy       the baseline by itself
 *   npm run compare -- suite --part=2/8          every test once, or a part of it
 *   npm run compare -- test --variants=legacy,jsdom,vmForks
 *                                                ways to run the tests with Vite
 *   npm run compare -- report results/*.json     one table from several runs
 *
 * The two take turns, and swap who goes first every round, so a slow moment of
 * the machine lands on both. It empties caches and edits a template (and puts it
 * back), so run it with nothing else going on. Results go to `tmp/compare`.
 */
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism, cpus, totalmem } from 'node:os';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import {
  CHROME,
  openBrowser,
} from '../../apps/marketplace/browser-tests/browser.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const folder = join(root, 'tmp/compare');
const args = process.argv.slice(2);
const option = (name, fallback) =>
  args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3) ??
  fallback;
const rounds = Number(option('rounds', 5));
/** Where to start counting, for rounds that are spread over machines. */
const firstRound = Number(option('first-round', 1));
const edits = Number(option('edits', 5));
const projects = option('projects', 'design-system,account,purchase');
const only = option('only');
const parallel = option('parallel', 3);
const part = option('part', '1/1');
const wanted = args.filter((arg) => !arg.startsWith('--'));

const PAGE = 'http://localhost:4200/solestead';
const TITLE = 'Sneakers, checked by hand';
/** The template of a component that is on that page. */
const TEMPLATE = 'libs/shell/market/src/lib/market-header/market-header.html';

/** Everything that either of them keeps from one run to the next. */
const CACHES = [
  '.angular',
  'node_modules/.vite',
  'node_modules/.cache',
  'node_modules/.vitest-cache',
  'dist',
];
const legacy = {
  name: 'Legacy (Angular CLI)',
  id: 'legacy',
  suffix: '-legacy',
};
const vite = { name: 'Vite + ngp', id: 'vite', suffix: '' };
/** Those in vitest.variants.mts, for the scenarios with tests. `vite` is the target as it is. */
const tools =
  option('variants')
    ?.split(',')
    .map(
      (id) =>
        [legacy, vite].find((target) => target.id === id) ?? {
          name: `Vite + ngp, ${id}`,
          id,
          suffix: '',
          variant: id,
        },
    ) ?? [legacy, vite].filter(({ id }) => !only || id === only);

/** Longer than anything here should take, so what hangs doesn't hold up the rest. */
const LIMIT = 45 * 60_000;
const results = [];
const failures = [];
const running = new Set();
for (const signal of ['SIGINT', 'SIGTERM'])
  process.once(signal, () => {
    for (const { stop } of running) stop();
    process.exit(1);
  });

const NX = join(root, 'node_modules/nx/dist/bin/nx.js');
const SHARD = join(root, 'tools/ci/shard.mjs');

const scenarios = {
  /** From the command to a page that answers clicks, and from saving a template to seeing it. */
  async serve(turns) {
    for (const tool of turns) {
      await attempt(tool, 'dev server', async () => {
        await session(tool, 'cold');
        await session(tool, 'restart', edits);
      });
    }
  },

  async build(turns) {
    for (const tool of turns) {
      await attempt(tool, 'production build', async () => {
        const command = [NX, `build${tool.suffix}`, 'marketplace'];
        record(tool, 'production build, cold', await done(tool, command));
        rmSync(join(root, 'dist'), { recursive: true, force: true });
        record(tool, 'production build, again', await done(tool, command));
      });
    }
  },

  async test(turns) {
    for (const tool of turns) {
      await attempt(tool, 'tests', async () => {
        const command = [NX, 'run-many', '-t', `test${tool.suffix}`];
        command.push('-p', projects, `--parallel=${parallel}`);
        record(tool, 'tests, cold', await done(tool, command));
        record(tool, 'tests, again', await done(tool, command));
      });
    }
  },

  /** Takes long, so only when asked for. The parts are those of tools/ci/shard.mjs. */
  async suite(turns) {
    for (const tool of turns) {
      await attempt(tool, `whole suite, part ${part}`, async () => {
        const command = [SHARD, `test${tool.suffix}`, part];
        command.push(`--parallel=${parallel}`);
        const values = await done(tool, command);
        record(tool, `whole suite, part ${part}`, {
          ...values,
          part,
          round: firstRound,
        });
      });
    }
  },
};

if (wanted[0] === 'report') {
  report(wanted.slice(1).map((file) => JSON.parse(readFileSync(file, 'utf8'))));
} else {
  await measure();
}

async function measure() {
  const unknown = wanted.filter((name) => !scenarios[name]);
  if (unknown.length)
    fail(`There is no ${unknown}. Try ${Object.keys(scenarios)}.`);
  if (!CHROME) fail('This needs a Chrome: set CHROME to its path.');
  try {
    for (let round = firstRound; round < firstRound + rounds; round++) {
      const first = (round - 1) % tools.length;
      const turns = [...tools.slice(first), ...tools.slice(0, first)];
      for (const [name, scenario] of Object.entries(scenarios)) {
        if (wanted.length ? wanted.includes(name) : name !== 'suite')
          await scenario(turns);
      }
    }
  } finally {
    // What was measured before something failed still counts.
    if (results.length) save();
  }
  if (failures.length) process.exitCode = 1;
}

/** Starts from nothing. When one of them fails, the other still gets its turn. */
async function attempt(tool, what, task) {
  empty();
  try {
    await task();
  } catch (error) {
    failures.push({ tool: tool.name, what });
    console.error(`${tool.name}, ${what}: ${error.message}`);
  }
}

/** One start of the dev server, and what somebody does with it. */
async function session(tool, start, edits = 0) {
  const path = join(root, TEMPLATE);
  const original = readFileSync(path, 'utf8');
  const server = run(tool, [NX, `serve${tool.suffix}`, 'marketplace']);
  const browser = await openBrowser();
  try {
    const { answered, ready } = await shown(browser, server);
    record(tool, `dev server, ${start}: first answer`, { seconds: answered });
    record(tool, `dev server, ${start}: page ready`, { seconds: ready });
    await sleep(5000);
    record(tool, `dev server, ${start}`, {
      memory: server.memory(),
      peak: server.peak(),
    });
    await browser.evaluate('void (window.stayed = true)');
    for (let count = 0; count < edits; count++) {
      const mark = `m${Date.now()}`;
      const start = performance.now();
      writeFileSync(path, `<i data-mark="${mark}"></i>${original}`);
      await until(
        () =>
          browser.evaluate(
            `Boolean(document.querySelector('[data-mark="${mark}"]'))`,
          ),
        server,
      );
      const seconds = since(start);
      const reloaded = !(await browser.evaluate('window.stayed === true'));
      await browser.evaluate('void (window.stayed = true)');
      record(
        tool,
        count ? 'template edit, later ones' : 'template edit, first',
        {
          seconds,
          reloaded,
        },
      );
      await sleep(2000);
    }
    if (edits)
      record(tool, 'dev server, after the edits', {
        memory: server.memory(),
        peak: server.peak(),
      });
  } finally {
    writeFileSync(path, original);
    await browser.close();
    await server.stop();
  }
}

/** Opens the page as soon as it is there, and waits until Angular took it over. */
async function shown(browser, server) {
  await until(async () => {
    const response = await fetch(PAGE, {
      headers: { accept: 'text/html' },
      signal: AbortSignal.timeout(300_000),
    }).catch(() => undefined);
    await response?.body?.cancel();
    return response?.ok;
  }, server);
  const answered = server.seconds();
  await browser.evaluate(`void (location.href = '${PAGE}')`);
  await until(
    () =>
      browser.evaluate(
        `document.querySelector('h1')?.textContent.includes('${TITLE}') && !document.querySelector('[ngh]')`,
      ),
    server,
  );
  return { answered, ready: server.seconds() };
}

async function until(isTrue, server) {
  const giveUpAt = Date.now() + LIMIT;
  while (Date.now() < giveUpAt) {
    if (server.hasStopped()) fail(`It stopped:\n${server.said()}`);
    // While a page loads there is nothing to ask.
    if (await isTrue().catch(() => false)) return;
    await sleep(25);
  }
  fail(`Nothing after ${LIMIT / 60_000} minutes:\n${server.said()}`);
}

async function done(tool, command) {
  const task = run(tool, [
    ...command,
    '--skip-nx-cache',
    '--outputStyle=static',
    ...(tool.variant
      ? ['--args=--config=tools/measure/vitest.variants.mts']
      : []),
  ]);
  const late = setTimeout(() => task.stop(), LIMIT);
  const code = await task.exit;
  clearTimeout(late);
  running.delete(task);
  // A failed run is quicker than a good one, so its time says nothing.
  if (code) {
    // The end of it rarely says which test it was.
    const log = join(folder, `${tool.id}-failed-${Date.now()}.log`);
    mkdirSync(folder, { recursive: true });
    writeFileSync(log, task.saidAll());
    fail(`${tool.name} failed, see ${log}:\n${task.said()}`);
  }
  return { seconds: task.seconds(), peak: task.peak() };
}

function run({ id, variant }, command) {
  const start = performance.now();
  const state = join(folder, 'nx', id);
  const output = [];
  let peak = 0;
  let stopped;
  const child = spawn(process.execPath, command, {
    cwd: root,
    detached: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      VARIANT: variant,
      // The CLI keeps no cache of its own when it thinks it is on CI.
      CI: undefined,
      FORCE_COLOR: '0',
      NODE_OPTIONS: process.env.NODE_OPTIONS ?? '--max-old-space-size=20480',
      NX_DAEMON: 'false',
      NX_TUI: 'false',
      NX_CACHE_DIRECTORY: join(state, 'cache'),
      NX_WORKSPACE_DATA_DIRECTORY: join(state, 'data'),
    },
  });
  for (const stream of [child.stdout, child.stderr])
    stream.on('data', (chunk) => output.push(chunk));
  const memory = () => memoryOf(child.pid);
  const watching = setInterval(() => (peak = Math.max(peak, memory())), 500);
  const exit = once(child, 'exit').then(([code]) => {
    clearInterval(watching);
    stopped = since(start);
    return code ?? 1;
  });
  const task = {
    exit,
    memory,
    peak: () => peak,
    said: () => Buffer.concat(output).toString().slice(-6000),
    saidAll: () => Buffer.concat(output),
    seconds: () => stopped ?? since(start),
    hasStopped: () => stopped !== undefined,
    async stop() {
      running.delete(task);
      if (stopped === undefined) {
        // Only what this started: it is a group of its own.
        process.kill(-child.pid, 'SIGTERM');
        await exit;
      }
      await sleep(1500);
    },
  };
  running.add(task);
  return task;
}

/** What a process and all it started hold, in GB. What they share counts for each. */
function memoryOf(pid) {
  const children = new Map();
  const sizes = new Map();
  for (const line of execFileSync('ps', ['-Ao', 'pid=,ppid=,rss='], {
    encoding: 'utf8',
    maxBuffer: 2 ** 26,
  }).split('\n')) {
    const [id, parent, size] = line.trim().split(/\s+/).map(Number);
    if (!id) continue;
    sizes.set(id, size);
    children.set(parent, [...(children.get(parent) ?? []), id]);
  }
  const sum = (id) =>
    (sizes.get(id) ?? 0) +
    (children.get(id) ?? []).reduce((total, child) => total + sum(child), 0);
  return sum(pid) / 1024 ** 2;
}

function empty() {
  for (const cache of CACHES)
    rmSync(join(root, cache), { recursive: true, force: true });
}

function since(start) {
  return (performance.now() - start) / 1000;
}

function record(tool, what, values) {
  const result = { tool: tool.name, what, ...values };
  results.push(result);
  console.log(JSON.stringify(result));
}

function save() {
  const machine = `${cpus()[0].model}, ${availableParallelism()} cores, ${Math.round(totalmem() / 1024 ** 3)} GB, ${process.platform}`;
  mkdirSync(folder, { recursive: true });
  const file = join(
    folder,
    `${new Date().toISOString().replace(/\W/g, '-')}.json`,
  );
  const run = { machine, node: process.versions.node, results, failures };
  writeFileSync(file, JSON.stringify(run, null, 2));
  report([run]);
  console.log(`\nWritten to ${file}`);
}

/** The middle of all rounds, with the lowest and the highest. */
function report(runs) {
  const all = runs.flatMap((one) => one.results);
  all.push(...wholeSuites(all));
  const valuesOf = (name, what, key) =>
    all
      .filter((one) => one.tool === name && one.what === what && key in one)
      .map((one) => one[key])
      .sort((a, b) => a - b);
  const middle = (sorted) => {
    const half = sorted.length >> 1;
    return sorted.length % 2
      ? sorted[half]
      : (sorted[half - 1] + sorted[half]) / 2;
  };
  const names = [...new Set(all.map(({ tool }) => tool))].sort();
  const lines = [
    `| | ${names.join(' | ')} | Difference |`,
    `| --- | ${names.map(() => '---:').join(' | ')} | ---: |`,
  ];
  const whats = [...new Set(all.map(({ what }) => what))];
  for (const [key, unit, more] of [
    ['seconds', 's', ''],
    ['memory', 'GB', ': memory'],
    ['peak', 'GB', ': most memory'],
  ]) {
    for (const what of whats) {
      const values = names.map((name) => valuesOf(name, what, key));
      if (!values.some(({ length }) => length)) continue;
      const cells = values.map((sorted) => {
        if (!sorted.length) return '';
        const show = (value) => value.toFixed(sorted.at(-1) < 10 ? 2 : 1);
        return `${show(middle(sorted))} ${unit} (${show(sorted[0])}–${show(sorted.at(-1))}, n=${sorted.length})`;
      });
      const [legacy, vite] = values.map((sorted) => middle(sorted));
      const times =
        values.length === 2 && legacy && vite
          ? legacy >= vite
            ? `${(legacy / vite).toFixed(1)}x less`
            : `${(vite / legacy).toFixed(1)}x more`
          : '';
      lines.push(`| ${what}${more} | ${cells.join(' | ')} | ${times} |`);
    }
  }
  const reloads = names.map((name) => {
    const edited = all.filter((one) => one.tool === name && 'reloaded' in one);
    return `${name}: ${edited.filter((one) => one.reloaded).length} of ${edited.length}`;
  });
  const failed = runs
    .flatMap((one) => one.failures ?? [])
    .map(({ tool, what }) => `${tool}, ${what}`);
  const machines = [...new Set(runs.map((one) => one.machine))];
  console.log(
    `The middle of all rounds (lowest–highest, how many)\n\n${lines.join('\n')}\n\nEdits that reloaded the page: ${reloads.join(', ')}.\nFailed: ${failed.join('; ') || 'nothing'}.\nMachines: ${machines.join('; ')}.`,
  );
}

/** The parts of a suite added up, for each round in which somebody ran all of them. */
function wholeSuites(all) {
  const rounds = Map.groupBy(
    all.filter(({ part }) => part),
    ({ tool, round = 1 }) => `${tool} ${round}`,
  );
  return [...rounds.values()].flatMap((parts) => {
    const count = Number(parts[0].part.split('/')[1]);
    const different = new Set(parts.map(({ part }) => part)).size;
    if (different !== count || parts.length !== count) return [];
    return [
      {
        tool: parts[0].tool,
        what: `whole suite, all ${count} parts`,
        seconds: parts.reduce((sum, { seconds }) => sum + seconds, 0),
        // Each has a machine of its own, so this is what the machine needs.
        peak: Math.max(...parts.map(({ peak }) => peak)),
      },
    ];
  });
}

/** Throws instead of exiting, so the template is put back. */
function fail(message) {
  throw new Error(message);
}
