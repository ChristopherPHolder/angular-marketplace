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

    const QUESTION = 'account-consent-banner-widget button';
    /** It comes a moment after the page. */
    const isAsked = async (within = 2000) => {
      const isThere = () =>
        browser.evaluate(`Boolean(document.querySelector('${QUESTION}'))`);
      for (let waited = 0; waited < within; waited += 50) {
        if (await isThere()) return true;
        await sleep(50);
      }
      return false;
    };
    const answer = () =>
      browser.evaluate(`document.querySelector('${QUESTION}').click()`);
    const answered = new Set();
    const answerOnce = async (market) => {
      if (!answered.has(market) && (await isAsked())) await answer();
      answered.add(market);
    };

    for (const { width, height } of SCREENS) {
      test(`show every title and control whole, ${width} pixels wide`, async () => {
        await browser.resize(width, height);
        const problems = {};
        for (const page of await readPages(server.origin)) {
          await browser.open(`${server.origin}/${page}`);
          await answerOnce(page.split('/')[0]);
          const found = await browser.evaluate(`(${findProblems})()`);
          if (found.length) problems[page] = found;
        }

        assert.deepEqual(problems, {});
      });
    }

    // What somebody looked at is only known here, and comes in between the rest.
    test('stay where they are for who was here before', async () => {
      await browser.resize(1440, 900);
      const moved = {};
      for (const page of await readPages(server.origin)) {
        const [market, listing] = page.split('/listing/details/');
        if (!listing) continue;
        await browser.open(`${server.origin}/api/session`);
        await browser.evaluate(`(() => {
          const keep = (key, value) =>
            localStorage.setItem('marketplace:' + key, JSON.stringify(value));
          keep('consent/${market}', { allowed: ['suggestions'], version: 1 });
          keep('seen:${market}', ['${listing}']);
        })()`);
        await browser.open(`${server.origin}/${market}`);
        const shift = await browser.evaluate(`(${readShift})()`);
        if (shift > 0.02) moved[market] = shift;
      }
      await browser.evaluate('localStorage.clear()');

      assert.deepEqual(moved, {});
    });

    // No page has this question in it, so nothing else would miss it.
    test('ask once what a visit may be used for, over the page and without making it longer', async () => {
      await browser.resize(390, 844);
      await browser.open(`${server.origin}/harbour-lane`);
      await browser.evaluate('localStorage.clear()');
      await browser.open(`${server.origin}/harbour-lane`);
      assert.ok(await isAsked());

      // Nothing but the page's own ground may show below its last line.
      const endsWithThePage = await browser.evaluate(`(() => {
        const end = document.querySelector('mkt-market-footer').closest('footer');
        const { bottom } = end.getBoundingClientRect();
        return Math.round(bottom + scrollY) === document.documentElement.scrollHeight;
      })()`);
      assert.ok(endsWithThePage);

      await answer();
      await browser.open(`${server.origin}/harbour-lane/search/results`);
      assert.equal(await isAsked(500), false);
    });

    // The look of the next page breaks the one before it, for as long as it shows.
    for (const { from, shown, link, next } of [
      {
        from: '',
        shown: 'mkt-start-page h1',
        link: 'a[href="/solestead"]',
        next: 'mkt-market-footer',
      },
      {
        from: 'solestead',
        shown: 'mkt-market-footer',
        link: 'mkt-market-footer a[href="/"]',
        next: 'mkt-start-page',
      },
    ]) {
      test(`keep their own look on the way from /${from} until the next is there`, async () => {
        await browser.resize(1440, 900);
        await browser.open(`${server.origin}/${from}`);
        await browser.evaluate(`(() => {
          const shown = document.querySelector('${shown}');
          const readLook = () => {
            const { fontFamily, color } = getComputedStyle(shown);
            return fontFamily + color;
          };
          const look = readLook();
          sessionStorage.setItem('look', 'kept');
          const watch = () => {
            if (!shown.isConnected) return;
            if (readLook() !== look) sessionStorage.setItem('look', 'lost');
            requestAnimationFrame(watch);
          };
          watch();
          document.querySelector('${link}').click();
        })()`);

        const hasArrived = () =>
          browser
            .evaluate(`Boolean(document.querySelector('${next}'))`)
            // The page it asks may just be going.
            .catch(() => false);
        for (let tries = 0; tries < 100 && !(await hasArrived()); tries++)
          await sleep(50);
        assert.ok(await hasArrived());
        assert.equal(
          await browser.evaluate(`sessionStorage.getItem('look')`),
          'kept',
        );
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

/** Runs in the page. How far things moved since it opened: https://web.dev/articles/cls */
function readShift() {
  return new Promise((resolve) => {
    let shift = 0;
    new PerformanceObserver((list) => {
      for (const { value } of list.getEntries()) shift += value;
    }).observe({ type: 'layout-shift', buffered: true });
    setTimeout(() => resolve(shift), 100);
  });
}

async function readPages(origin) {
  const read = async (path) => (await fetch(`${origin}/api/${path}`)).json();
  const pages = (await read('markets')).map(async ({ market }) => {
    const { items } = await read(`markets/${market}/listings?pageSize=1`);
    return [market, `${market}/listing/details/${items[0].id}`];
  });
  return (await Promise.all(pages)).flat();
}
