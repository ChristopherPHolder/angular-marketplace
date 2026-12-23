/**
 * What one sees of the start pages, at the widths people have: things a server
 * can't know and jsdom has no layout for. Needs the build and a Chrome. Run with
 * `nx test-browser marketplace`.
 */
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { startServer } from '../built-server.mjs';
import { CHROME, openBrowser } from './browser.mjs';
import { findProblems } from './find-problems.mjs';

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
    server = await startServer();
    browser = await openBrowser();
  });

  after(async () => {
    await browser?.close();
    await server?.stop();
  });

  for (const { width, height } of SCREENS) {
    test(`show every title and control whole, ${width} pixels wide`, async () => {
      await browser.resize(width, height);
      const problems = {};
      for (const market of await readMarkets(server.origin)) {
        await browser.open(`${server.origin}/${market}`);
        const found = await browser.evaluate(`(${findProblems})()`);
        if (found.length) problems[market] = found;
      }

      assert.deepEqual(problems, {});
    });
  }
});

async function readMarkets(origin) {
  const response = await fetch(`${origin}/api/markets`);
  return (await response.json()).map(({ market }) => market);
}
