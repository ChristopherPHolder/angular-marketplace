/**
 * What one sees of the start pages, at the widths people have: things a server
 * can't know and jsdom has no layout for. Needs the build and a Chrome. Run with
 * `nx test-browser marketplace`.
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { CHROME, openBrowser } from './browser.mjs';
import { findProblems } from './find-problems.mjs';

const SERVER = fileURLToPath(
  new URL('../../../dist/apps/marketplace/server/server.mjs', import.meta.url),
);
const PORT = 4391;
const ORIGIN = `http://localhost:${PORT}`;
const SCREENS = [
  { width: 320, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

describe('the start pages', { skip: !CHROME && 'needs Chrome' }, () => {
  let server;
  let browser;

  before(async () => {
    server = spawn(process.execPath, [SERVER], {
      env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    await once(server.stdout, 'data');
    browser = await openBrowser();
  });

  after(async () => {
    await browser?.close();
    server.kill('SIGTERM');
    await once(server, 'exit');
  });

  for (const { width, height } of SCREENS) {
    test(`show every title and control whole, ${width} pixels wide`, async () => {
      await browser.resize(width, height);
      const problems = {};
      for (const market of await readMarkets()) {
        await browser.open(`${ORIGIN}/${market}`);
        const found = await browser.evaluate(`(${findProblems})()`);
        if (found.length) problems[market] = found;
      }

      assert.deepEqual(problems, {});
    });
  }
});

async function readMarkets() {
  const response = await fetch(`${ORIGIN}/api/markets`);
  return (await response.json()).map(({ market }) => market);
}
