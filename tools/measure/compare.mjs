/**
 * Compares the Angular CLI with Vite and vite-plugin-ngp on this app: what a
 * developer waits for, in a real Chrome, and the memory it takes.
 *
 *   git worktree add ../before <the commit before the migration> && (cd ../before && npm ci)
 *   npm run compare -- --before=../before                     everything, 5 rounds
 *   npm run compare -- --before=../before start edit --runs=3
 *   npm run compare -- --before=../before test --projects=design-system,account
 *
 * The two take turns, so a busy moment of the machine lands on both. It empties
 * their caches and edits a template (and puts it back). Results: `tmp/compare`.
 */
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { availableParallelism, cpus, loadavg, totalmem } from 'node:os';
import { join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import {
  CHROME,
  openBrowser,
} from '../../apps/marketplace/browser-tests/browser.mjs';

const here = fileURLToPath(new URL('../..', import.meta.url));
const folder = join(here, 'tmp/compare');
const args = process.argv.slice(2);
const option = (name, fallback) =>
  args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3) ??
  fallback;
const runs = Number(option('runs', 5));
const edits = Number(option('edits', 5));
const before = option('before');
const projects = option('projects', 'design-system,account,purchase');
const only = option('only');
const wanted = args.filter((arg) => !arg.startsWith('--'));

const PAGE = 'http://localhost:4200/solestead';
const TITLE = 'Sneakers, checked by hand';
/** The template of a component that is on that page. */
const TEMPLATE = 'libs/shell/market/src/lib/market-header/market-header.html';

if (!before) fail('Say where the app is from before: --before=<folder>');
if (!CHROME) fail('This needs a Chrome: set CHROME to its path.');

const tools = [
  {
    name: 'Angular CLI',
    root: resolve(before),
    caches: ['.angular', 'node_modules/.cache', 'dist'],
  },
  {
    name: 'Vite + ngp',
    root: resolve(here),
    caches: ['node_modules/.vite', 'node_modules/.cache', 'dist'],
  },
].filter(({ name }) => !only || name.includes(only));

const results = [];
const running = new Set();
for (const signal of ['SIGINT', 'SIGTERM'])
  process.once(signal, () => {
    for (const { stop } of running) stop();
    process.exit(1);
  });

const scenarios = {
  /** From the command to a page that answers clicks: with empty caches, then again. */
  async start() {
    for (const tool of tools) {
      for (const when of ['cold', 'again']) {
        if (when === 'cold') empty(tool);
        const server = run(tool, ['serve', 'marketplace']);
        const browser = await openBrowser();
        try {
          record(tool, `dev server, ${when}`, await shown(browser, server));
          await sleep(3000);
          record(tool, `dev server, ${when}: memory after the page`, {
            memory: server.memory(),
          });
        } finally {
          await browser.close();
          await server.stop();
        }
      }
    }
  },

  /** From saving a template to seeing it in the page. */
  async edit() {
    for (const tool of tools) {
      const path = join(tool.root, TEMPLATE);
      const original = readFileSync(path, 'utf8');
      const server = run(tool, ['serve', 'marketplace']);
      const browser = await openBrowser();
      try {
        await shown(browser, server);
        await sleep(3000);
        await browser.evaluate('window.stayed = true');
        for (let count = 0; count <= edits; count++) {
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
          await browser.evaluate('window.stayed = true');
          record(tool, count ? 'template edit' : 'template edit, the first', {
            seconds,
            reloaded,
          });
          await sleep(1500);
        }
        record(tool, 'dev server, after the edits: memory', {
          memory: server.memory(),
        });
      } finally {
        writeFileSync(path, original);
        await browser.close();
        await server.stop();
      }
    }
  },

  async build() {
    for (const tool of tools) {
      empty(tool);
      record(tool, 'production build, cold', await done(tool, ['build']));
      rmSync(join(tool.root, 'dist'), { recursive: true, force: true });
      record(tool, 'production build, again', await done(tool, ['build']));
    }
  },

  async test() {
    const command = ['run-many', '-t', 'test', '-p', projects, '--parallel=3'];
    for (const tool of tools) {
      empty(tool);
      record(tool, 'tests, cold', await done(tool, command));
      record(tool, 'tests, again', await done(tool, command));
    }
  },
};

const unknown = wanted.filter((name) => !scenarios[name]);
if (unknown.length)
  fail(`There is no ${unknown}. Try ${Object.keys(scenarios)}.`);

for (let count = 1; count <= runs; count++) {
  for (const [name, measure] of Object.entries(scenarios)) {
    if (!wanted.length || wanted.includes(name)) await measure();
  }
}
report();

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
  const served = server.seconds();
  await browser.evaluate(`void (location.href = '${PAGE}')`);
  await until(
    () =>
      browser.evaluate(
        `document.querySelector('h1')?.textContent.includes('${TITLE}') && !document.querySelector('[ngh]')`,
      ),
    server,
  );
  return { seconds: server.seconds(), served, peak: server.peak() };
}

async function until(isTrue, server) {
  const giveUpAt = Date.now() + 20 * 60_000;
  while (Date.now() < giveUpAt) {
    if (server.hasStopped()) fail(`It stopped:\n${server.said()}`);
    // While a page loads there is nothing to ask.
    if (await isTrue().catch(() => false)) return;
    await sleep(25);
  }
  fail(`Nothing after 20 minutes:\n${server.said()}`);
}

async function done(tool, command) {
  const full = command[0] === 'build' ? ['build', 'marketplace'] : [...command];
  const task = run(tool, [...full, '--skip-nx-cache', '--outputStyle=static']);
  const code = await task.exit;
  running.delete(task);
  // A failed run is quicker than a good one, so its time says nothing.
  if (code) fail(`${tool.name} failed:\n${task.said()}`);
  return { seconds: task.seconds(), peak: task.peak() };
}

function run({ root, name }, command) {
  const start = performance.now();
  const state = join(folder, 'nx', name.replace(/\W+/g, '-'));
  let output = '';
  let peak = 0;
  let stopped;
  const child = spawn(
    process.execPath,
    [join(root, 'node_modules/nx/dist/bin/nx.js'), ...command],
    {
      cwd: root,
      detached: true,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: {
        ...process.env,
        // The CLI keeps no cache of its own when it thinks it is on CI.
        CI: undefined,
        FORCE_COLOR: '0',
        NODE_OPTIONS: '--max-old-space-size=20480',
        NX_DAEMON: 'false',
        NX_TUI: 'false',
        NX_CACHE_DIRECTORY: join(state, 'cache'),
        NX_WORKSPACE_DATA_DIRECTORY: join(state, 'data'),
      },
    },
  );
  for (const stream of [child.stdout, child.stderr])
    stream.on('data', (chunk) => (output = (output + chunk).slice(-6000)));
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
    said: () => output,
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

function empty({ root, caches }) {
  for (const cache of caches)
    rmSync(join(root, cache), { recursive: true, force: true });
}

function since(start) {
  return (performance.now() - start) / 1000;
}

function record(tool, what, values) {
  const result = { tool: tool.name, what, load: loadavg()[0], ...values };
  results.push(result);
  console.log(JSON.stringify(result));
}

function report() {
  const middle = (numbers) => {
    const sorted = numbers.toSorted((a, b) => a - b);
    const half = sorted.length >> 1;
    return sorted.length % 2
      ? sorted[half]
      : (sorted[half - 1] + sorted[half]) / 2;
  };
  const show = (name, what, key, unit) => {
    const values = results
      .filter((one) => one.tool === name && one.what === what && key in one)
      .map((one) => one[key]);
    if (!values.length) return '';
    const digits = Math.max(...values) < 2 ? 2 : 1;
    const [low, high] = [Math.min(...values), Math.max(...values)];
    return `${middle(values).toFixed(digits)} ${unit} (${low.toFixed(digits)}–${high.toFixed(digits)})`;
  };
  const lines = [
    `| | ${tools.map(({ name }) => name).join(' | ')} |`,
    `| --- | ${tools.map(() => '---:').join(' | ')} |`,
  ];
  for (const what of new Set(results.map((one) => one.what))) {
    for (const [key, unit, label] of [
      ['seconds', 's', what],
      ['peak', 'GB', `${what}: most memory`],
      ['memory', 'GB', what],
    ]) {
      const cells = tools.map(({ name }) => show(name, what, key, unit));
      if (cells.some(Boolean))
        lines.push(`| ${label} | ${cells.join(' | ')} |`);
    }
  }
  const machine = `${cpus()[0].model}, ${availableParallelism()} cores, ${Math.round(totalmem() / 1024 ** 3)} GB, ${process.platform}, Node ${process.versions.node}`;
  mkdirSync(folder, { recursive: true });
  const file = join(
    folder,
    `${new Date().toISOString().replace(/\W/g, '-')}.json`,
  );
  writeFileSync(
    file,
    JSON.stringify({ machine, runs, edits, results }, null, 2),
  );
  console.log(
    `\nMedian of ${runs} rounds (lowest–highest) on ${machine}\n\n${lines.join('\n')}\n\nWritten to ${file}`,
  );
}

/** Throws instead of exiting, so the template is put back. */
function fail(message) {
  throw new Error(message);
}
