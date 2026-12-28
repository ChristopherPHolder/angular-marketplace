/**
 * Times what the server sends for a page, without a browser: when the first
 * bytes arrive, when the `<head>` is complete, so that a browser could start on
 * the scripts and styles, and when the page is whole. Then how many of that
 * page it answers in a second.
 *
 *   npm run audit:server                              the pages below, each way of rendering
 *   npm run audit:server -- /solestead /farwharf      other pages
 *   npm run audit:server -- --rendering=server        only whole pages
 *   npm run audit:server -- --origin=before=http://localhost:4000
 *                                                     also a server that already runs
 *   npm run audit:server -- --slow=/reviews=500       as if reviews came from a slow system
 *   npm run audit:server -- --json=dist/audit/server.json  keeps the numbers
 *
 * Measures the last production build, so run `npx nx build marketplace` before.
 * It starts one server for each `--rendering`, which is what `RENDERING` tells
 * a server, and they take turns at every load: a computer is never as fast
 * for two minutes in a row as these numbers differ. The first one is what the
 * others are compared with. docs/rendering.md says how to read the numbers.
 */
import { once } from 'node:events';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createServer, get, request } from 'node:http';
import { dirname } from 'node:path';
import { performance } from 'node:perf_hooks';
import { parseArgs } from 'node:util';
import { startServer } from '../../apps/marketplace/built-server.mjs';

/** A page of each kind that people arrive on. */
const PAGES = [
  '/',
  '/solestead',
  '/solestead/listing/details/demo:38',
  '/solestead/discovery/categories/category/demo:6',
  '/farwharf',
  '/farwharf/listing/details/demo:38',
];
/** Each step with the ones before it. */
const EVERY_WAY = ['server', 'server,streaming', 'server,streaming,cache'];
const MEASURES = ['first byte ms', 'head ms', 'whole ms', 'pages a second'];

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    /** `name=http://…`, a server that runs. */
    origin: { type: 'string', multiple: true, default: [] },
    /** What a server of this build is started with. */
    rendering: { type: 'string', multiple: true },
    /** `/reviews=500`: what has this in its address answers so many ms later. */
    slow: { type: 'string', multiple: true, default: [] },
    json: { type: 'string' },
    /** How often each page is asked for, one after the other. */
    times: { type: 'string', default: '40' },
    /** For how many seconds each page is asked for by several at once. */
    seconds: { type: 'string', default: '5' },
    /** How many ask at once. */
    visitors: { type: 'string', default: '8' },
  },
});
const pages = positionals.length ? positionals : PAGES;
const times = Number(options.times);
const seconds = Number(options.seconds);
const visitors = Number(options.visitors);
const WARM_UP = 5;
const ASKS_PACKED = { accept: 'text/html', 'accept-encoding': 'gzip' };

const slow = options.slow.map((named) => {
  const [part, pause] = named.split('=');
  return { part, pause: Number(pause) };
});

const servers = [
  ...options.origin.map((named) => {
    const [name, ...origin] = named.split('=');
    return { name, origin: origin.join('='), stop: () => undefined };
  }),
];
for (const rendering of options.rendering ?? EVERY_WAY) {
  const between = slow.length ? await slowApi() : undefined;
  const server = await startServer({
    RENDERING: rendering,
    ...(between && { INTERNAL_ORIGIN: between.origin }),
  });
  between?.leadTo(server.origin);
  servers.push({
    name: rendering,
    origin: server.origin,
    async stop() {
      await server.stop();
      between?.stop();
    },
  });
}

const rows = [];
try {
  for (const page of pages) {
    console.log(`${page} …`);
    const loads = await timed(page);
    for (const [index, { name, origin }] of servers.entries()) {
      rows.push({
        page,
        server: name,
        ...loads[index],
        'kB packed': Math.round((await packedSizeOf(origin, page)) / 1000),
        ...(await underLoad(origin, page)),
      });
    }
  }
} finally {
  await Promise.all(servers.map((server) => server.stop()));
}

for (const page of pages) {
  const [first, ...others] = rows.filter((row) => row.page === page);
  console.log(`\n${page}`);
  console.table(
    Object.fromEntries(
      [first, ...others].map(({ page: _, server, ...row }) => [
        server,
        server === first.server ? row : { ...row, ...comparedWith(first, row) },
      ]),
    ),
  );
}
if (options.json) {
  mkdirSync(dirname(options.json), { recursive: true });
  writeFileSync(options.json, JSON.stringify(rows, null, 2));
}

/**
 * Stands between a page and the API of its server, which answers from memory:
 * nothing there takes as long as a system of somebody else.
 */
async function slowApi() {
  let target;
  const api = createServer(async (asked, answer) => {
    const pause = slow.find(({ part }) => asked.url.includes(part))?.pause;
    if (pause) await new Promise((resolve) => setTimeout(resolve, pause));
    const { method, headers } = asked;
    const passedOn = request(
      new URL(asked.url, target),
      { method, headers },
      (got) => {
        answer.writeHead(got.statusCode, got.headers);
        got.pipe(answer);
      },
    );
    passedOn.on('error', () => answer.destroy());
    asked.pipe(passedOn);
  }).listen(0, '127.0.0.1');
  await once(api, 'listening');
  return {
    origin: `http://127.0.0.1:${api.address().port}`,
    leadTo: (origin) => (target = origin),
    stop: () => api.close(),
  };
}

/** One visitor at a time, at each server in turn: the middle one of many loads. */
async function timed(page) {
  const loads = servers.map(() => []);
  for (let load = 0; load < WARM_UP + times; load++) {
    for (const [index, { origin }] of servers.entries()) {
      loads[index].push(await ask(origin, page));
    }
  }
  return loads.map((all) => {
    const counted = all.slice(WARM_UP);
    const middle = (read) => Math.round(median(counted.map(read)) * 10) / 10;
    return {
      status: counted[0].status,
      'first byte ms': middle((load) => load.firstByte),
      'head ms': middle((load) => load.head),
      'whole ms': middle((load) => load.whole),
      'kB html': Math.round(counted[0].bytes / 1000),
    };
  });
}

/** Several at once, for a while: what one process gets done. */
async function underLoad(origin, page) {
  const until = performance.now() + seconds * 1000;
  let answered = 0;
  await Promise.all(
    Array.from({ length: visitors }, async () => {
      while (performance.now() < until) {
        await ask(origin, page);
        answered++;
      }
    }),
  );
  return { 'pages a second': Math.round((answered / seconds) * 10) / 10 };
}

/** Asks as a browser does: packed, and read as it arrives. */
async function ask(origin, page) {
  const started = performance.now();
  const answer = await fetch(`${origin}${page}`, {
    headers: ASKS_PACKED,
    redirect: 'manual',
  });
  const since = () => performance.now() - started;
  const text = new TextDecoder();
  let html = '';
  let firstByte;
  let head;
  for await (const part of answer.body ?? []) {
    firstByte ??= since();
    html += text.decode(part, { stream: true });
    if (head === undefined && html.includes('</head>')) head = since();
  }
  const whole = since();
  return {
    status: answer.status,
    firstByte: firstByte ?? whole,
    head: head ?? whole,
    whole,
    bytes: Buffer.byteLength(html),
  };
}

/** `fetch` unpacks what it reads, so the bytes on the wire are counted apart. */
function packedSizeOf(origin, page) {
  return new Promise((resolve, reject) => {
    get(`${origin}${page}`, { headers: ASKS_PACKED }, (answer) => {
      let bytes = 0;
      answer.on('data', (part) => (bytes += part.length));
      answer.on('end', () => resolve(bytes));
    }).on('error', reject);
  });
}

function median(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

/** Each number with how far it is from the first server's. */
function comparedWith(first, row) {
  return Object.fromEntries(
    MEASURES.map((measure) => {
      const change = Math.round((row[measure] / first[measure] - 1) * 100);
      return [measure, `${row[measure]} (${change > 0 ? '+' : ''}${change}%)`];
    }),
  );
}
