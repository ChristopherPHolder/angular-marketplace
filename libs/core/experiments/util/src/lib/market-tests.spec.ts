import {
  MarketTest,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { runningTests, versionFor, withTests } from './market-tests';

const BLUE: MarketTest = {
  name: 'blue',
  label: 'Blue buttons',
  goal: 'order.placed',
  state: 'running',
  share: 50,
  versions: [
    { name: 'as-it-is', label: 'As it is', changes: {} },
    {
      name: 'blue',
      label: 'Blue',
      changes: { theme: { 'color-primary': '#1f5eff' } },
    },
  ],
};
const VISITORS = Array.from({ length: 2000 }, (_, index) => `visitor-${index}`);

describe(versionFor, () => {
  it('takes as many visitors as somebody wants, evenly', () => {
    const seen = VISITORS.map((one) => versionFor(BLUE, one)?.name);
    const count = (name?: string) => seen.filter((one) => one === name).length;

    expect(count(undefined)).toBeGreaterThan(900);
    expect(count(undefined)).toBeLessThan(1100);
    expect(count('blue')).toBeGreaterThan(420);
    expect(count('as-it-is')).toBeGreaterThan(420);
  });

  it('never changes for somebody when more take part', () => {
    for (const one of VISITORS.slice(0, 200)) {
      const before = versionFor(BLUE, one)?.name;
      const after = versionFor({ ...BLUE, share: 100 }, one)?.name;
      if (before) expect(after).toBe(before);
    }
  });

  it('shows the market as it is until it knows somebody', () => {
    expect(versionFor(BLUE, undefined)).toBeUndefined();
  });
});

describe(withTests, () => {
  it('changes only what the version is about', () => {
    const market = mergeConfiguration({
      name: 'Shoes',
      theme: { radius: '4px' },
      tests: [{ ...BLUE, share: 100 }],
    });
    const inBlue = VISITORS.find(
      (one) => versionFor({ ...BLUE, share: 100 }, one)?.name === 'blue',
    );

    expect(withTests(market, inBlue)).toMatchObject({
      name: 'Shoes',
      theme: { radius: '4px', 'color-primary': '#1f5eff' },
    });
    expect(withTests(market, undefined)).toBe(market);
  });
});

describe(runningTests, () => {
  it('starts and ends on its days', () => {
    const july = { ...BLUE, from: '2026-07-01', until: '2026-07-31' };

    expect(runningTests([july], '2026-06-30')).toEqual([]);
    expect(runningTests([july], '2026-07-01')).toEqual([july]);
    expect(runningTests([july], '2026-07-31')).toEqual([july]);
    expect(runningTests([july], '2026-08-01')).toEqual([]);
    expect(runningTests([{ ...BLUE, state: 'draft' }], '2026-07-01')).toEqual(
      [],
    );
  });
});
