/**
 * Follows somebody through a market and measures every step with Lighthouse:
 * the first page load, and each click inside the app after it.
 *
 *   npm run audit                                 Solestead and Farwharf, on a phone and a desktop
 *   npm run audit -- harbour-lane                 other markets
 *   npm run audit -- --phone                      or --desktop: only one of the two
 *   npm run audit -- --origin=https://my.example  a server that already runs
 *
 * Prints a table, writes the reports to dist/audit, and fails above a budget.
 * Measures the last production build, so run `npx nx build marketplace` before.
 * docs/builds.md says how to read the numbers.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { softNavigationConfig } from '@push-based/lighthouse-soft-navigation';
import { desktopConfig, startFlow } from 'lighthouse';
import puppeteer from 'puppeteer-core';
import { CHROME } from '../../apps/marketplace/browser-tests/browser.mjs';
import { startServer } from '../../apps/marketplace/built-server.mjs';
import { BUDGETS } from './budgets.mjs';
import { STEPS } from './steps.mjs';

const REPORTS = fileURLToPath(new URL('../../dist/audit/', import.meta.url));

const DEVICES = {
  phone: { extends: 'lighthouse:default' },
  desktop: desktopConfig,
};

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    phone: { type: 'boolean' },
    desktop: { type: 'boolean' },
    origin: { type: 'string' },
  },
});
const markets = positionals.length ? positionals : ['solestead', 'farwharf'];
const only = Object.keys(DEVICES).filter((device) => options[device]);
const devices = only.length ? only : Object.keys(DEVICES);

const server = options.origin
  ? { origin: options.origin, stop: async () => {} }
  : await startServer();
const rows = [];
try {
  for (const market of markets) {
    for (const device of devices) {
      console.log(`${market} on a ${device} …`);
      rows.push(...(await audit(market, device)));
    }
  }
} finally {
  await server.stop();
}

console.table(
  rows.map(({ tooMuch, ...row }) => ({
    ...row,
    'above budget': tooMuch.join(', '),
  })),
);
console.log(`Reports: ${REPORTS}`);
if (rows.some(({ tooMuch }) => tooMuch.length)) process.exitCode = 1;

async function audit(market, device) {
  // A browser of its own for each, or the second one finds everything in the cache.
  const browser = await puppeteer.launch({ executablePath: CHROME });
  try {
    const page = await browser.newPage();
    const flow = await startFlow(page, {
      name: `${market}, ${device}`,
      config: softNavigationConfig({
        ...DEVICES[device],
        settings: {
          ...DEVICES[device].settings,
          // The estimate Lighthouse makes otherwise starts from the request of a
          // document, and a click inside the app has none.
          throttlingMethod: 'devtools',
          // What is prepared after the first page keeps a slow network busy, and
          // Lighthouse has to see it end to know how long the page was blocked.
          maxWaitForLoad: 120_000,
          onlyCategories: ['performance', 'accessibility', 'best-practices'],
        },
      }),
    });

    for (const { name, click, onlyIfThere } of STEPS) {
      if (!click) {
        await flow.navigate(`${server.origin}/${market}`, { name });
        continue;
      }
      const wanted = click.replaceAll('$market', `/${market}`);
      if (onlyIfThere && !(await isThere(page, wanted))) continue;
      // Lighthouse doesn't wait for the click, so it can't say what went wrong with it.
      let problem;
      const step = flow.navigate(
        () => follow(page, wanted).catch((error) => (problem = error)),
        { name },
      );
      await step.catch((error) => (problem ??= error));
      if (problem) {
        throw new Error(`“${name}” on ${page.url()}`, { cause: problem });
      }
    }

    mkdirSync(REPORTS, { recursive: true });
    writeFileSync(
      `${REPORTS}${market}-${device}.html`,
      await flow.generateReport(),
    );
    const { steps } = await flow.createFlowResult();
    return steps.map((step) => rowOf(step, market, device));
  } finally {
    await browser.close();
  }
}

function isThere(page, selector) {
  return page.$$eval(selector, (links) =>
    links.some((one) => one.checkVisibility()),
  );
}

/** Clicks a link, as somebody would. */
async function follow(page, selector) {
  const link = await resting(page, selector);
  const [href, asksFirst] = await link.evaluate((one) => [
    one.getAttribute('href'),
    one.ariaHasPopup === 'dialog',
  ]);
  await link.click();
  // Some markets show a listing in a sheet first, which leads on to its page.
  if (asksFirst) {
    await (await resting(page, `dialog[open] a[href="${href}"]`)).click();
  }
}

/**
 * The first link somebody could click right now: a carousel takes some away, and
 * a sheet slides in, so it is chosen anew until it stays where it is.
 */
function resting(page, selector) {
  return page.waitForFunction(
    async (wanted) => {
      const link = [...document.querySelectorAll(wanted)].find(
        (one) => one.checkVisibility() && !one.closest('[inert]'),
      );
      link?.scrollIntoView({ block: 'center', behavior: 'instant' });
      const before = link?.getBoundingClientRect();
      for (let frame = 0; frame < 5; frame++) {
        await new Promise(requestAnimationFrame);
      }
      const now = link?.getBoundingClientRect();
      return before?.x === now?.x && before?.y === now?.y && link;
    },
    { timeout: 10_000 },
    selector,
  );
}

function rowOf({ name, lhr }, market, device) {
  const { audits, categories } = lhr;
  const isSoft = audits['soft-navigation']?.scoreDisplayMode === 'informative';
  const measured = {
    LCP: audits['largest-contentful-paint'].numericValue,
    TBT: audits['total-blocking-time'].numericValue,
    CLS: audits['cumulative-layout-shift'].numericValue,
  };
  const budget = BUDGETS[device][isSoft ? 'click' : 'load'];

  return {
    market,
    device,
    step: name,
    kind: isSoft ? 'click' : 'load',
    performance: percent(categories.performance),
    accessibility: percent(categories.accessibility),
    'best practices': percent(categories['best-practices']),
    'LCP ms': Math.round(measured.LCP),
    'TBT ms': Math.round(measured.TBT),
    CLS: Number(measured.CLS?.toFixed(3)),
    // Not measured is too much as well: the step went wrong.
    tooMuch: Object.keys(measured).filter(
      (metric) => !(measured[metric] <= budget[metric]),
    ),
  };
}

function percent({ score }) {
  return Math.round(score * 100);
}
