/**
 * What one sees of every market's start page and of something it sells, at the
 * widths people have: things a server
 * can't know and jsdom has no layout for. Needs the build and a Chrome. Run with
 * `nx test-browser marketplace`.
 */
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { setTimeout as sleep } from 'node:timers/promises';
import { startServer } from '../built-server.mjs';
import { CHROME, openBrowser } from './browser.mjs';
import { findProblems } from './find-problems.mjs';

const SCREENS = [
  { width: 320, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

describe(
  'the pages people arrive on',
  { skip: !CHROME && 'needs Chrome' },
  () => {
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
        for (const page of await readPages(server.origin)) {
          await browser.open(`${server.origin}/${page}`);
          const found = await browser.evaluate(`(${findProblems})()`);
          if (found.length) problems[page] = found;
        }

        assert.deepEqual(problems, {});
      });
    }

    // jsdom has no layout and no scrolling that could take the finger away.
    test('turn the pictures of a card under a finger', async () => {
      await browser.resize(390, 844);
      await browser.open(`${server.origin}/solestead/search/results`);
      const { x, y } = await browser.evaluate(`(() => {
        const card = document.querySelector('entity-listing-card-picture');
        card.scrollIntoView({ block: 'center' });
        const { x, y, width, height } = card.getBoundingClientRect();
        return { x: x + width - 20, y: y + height * 0.7 };
      })()`);

      const touch = (type, touchPoints = []) =>
        browser.send('Input.dispatchTouchEvent', { type, touchPoints });
      await touch('touchStart', [{ x, y }]);
      for (let moved = 10; moved <= 100; moved += 10)
        await touch('touchMove', [{ x: x - moved, y }]);
      await touch('touchEnd');

      const readPicture = () =>
        browser.evaluate(
          `document.querySelector('entity-listing-card-picture .track').style.getPropertyValue('--at')`,
        );
      for (let tries = 0; tries < 20 && (await readPicture()) !== '1'; tries++)
        await sleep(50);
      assert.equal(await readPicture(), '1');
    });
  },
);

async function readPages(origin) {
  const read = async (path) => (await fetch(`${origin}/api/${path}`)).json();
  const pages = (await read('markets')).map(async ({ market }) => {
    const { items } = await read(`markets/${market}/listings?pageSize=1`);
    return [market, `${market}/listing/details/${items[0].id}`];
  });
  return (await Promise.all(pages)).flat();
}
