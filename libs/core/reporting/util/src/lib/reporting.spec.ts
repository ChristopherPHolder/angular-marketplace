import { breakDown } from './breakdown';
import { compareWith } from './comparison';
import { toCsv } from './csv';
import {
  comparedRange,
  daysIn,
  presetOf,
  previousRange,
  rangeOf,
} from './date-range';
import { MetricReport } from './metric-report';
import { grainFor, pointsOf } from './report-points';

describe(rangeOf, () => {
  it.each([
    ['last-7-days', '2026-03-03', '2026-03-09'],
    ['this-month', '2026-03-01', '2026-03-09'],
    ['last-month', '2026-02-01', '2026-02-28'],
    ['this-year', '2026-01-01', '2026-03-09'],
    ['next-2-weeks', '2026-03-10', '2026-03-23'],
    ['next-6-weeks', '2026-03-10', '2026-04-20'],
  ] as const)('knows %s', (preset, from, to) => {
    expect(rangeOf(preset, '2026-03-09')).toEqual({ from, to });
  });

  it('looks back into last year in January', () => {
    expect(rangeOf('last-month', '2026-01-15')).toEqual({
      from: '2025-12-01',
      to: '2025-12-31',
    });
  });
});

describe(presetOf, () => {
  it('recognizes a preset, and a range that is none', () => {
    const range = { from: '2026-03-03', to: '2026-03-09' };

    expect(presetOf(range, '2026-03-09')).toBe('last-7-days');
    expect(presetOf(range, '2026-03-10')).toBeUndefined();
  });
});

describe(previousRange, () => {
  it('takes as many days right before', () => {
    expect(previousRange({ from: '2026-03-01', to: '2026-03-07' })).toEqual({
      from: '2026-02-22',
      to: '2026-02-28',
    });
  });
});

describe(comparedRange, () => {
  it('compares a Saturday with a Saturday of last year', () => {
    const weekend = { from: '2026-03-07', to: '2026-03-08' };

    expect(comparedRange(weekend, 'last-year')).toEqual({
      from: '2025-03-08',
      to: '2025-03-09',
    });
  });
});

describe('others on the same days', () => {
  it('have the same range', () => {
    const range = { from: '2026-03-07', to: '2026-03-08' };

    expect(comparedRange(range, 'similar')).toEqual(range);
  });
});

describe(grainFor, () => {
  it.each([
    ['2026-03-31', 'day'],
    ['2026-08-31', 'week'],
    ['2027-12-31', 'month'],
  ])('until %s it counts by %s', (to, grain) => {
    expect(grainFor({ from: '2026-03-01', to })).toBe(grain);
  });
});

describe(pointsOf, () => {
  const report: MetricReport = {
    metric: 'orders',
    // A Friday to the Monday after.
    range: { from: '2026-03-06', to: '2026-03-09' },
    value: 9,
    before: 4,
    days: [2, null, 4, 3],
    daysBefore: [1, 1, 1, 1],
  };

  it('has one point for each day, also where nothing was measured', () => {
    expect(pointsOf(report, 'day').map(({ value }) => value)).toEqual([
      2,
      null,
      4,
      3,
    ]);
  });

  it('adds up weeks, which begin on Monday', () => {
    expect(pointsOf(report, 'week')).toEqual([
      { from: '2026-03-06', to: '2026-03-08', value: 6, before: 3 },
      { from: '2026-03-09', to: '2026-03-09', value: 3, before: 1 },
    ]);
  });

  it('takes the average of what doesn’t add up', () => {
    const [weekend] = pointsOf(report, 'week', true);

    expect(weekend).toMatchObject({ value: 3, before: 1 });
  });

  it('has nothing to compare with where the days before are missing', () => {
    const alone = { ...report, daysBefore: undefined };

    expect(pointsOf(alone, 'month')).toEqual([
      { from: '2026-03-06', to: '2026-03-09', value: 9, before: null },
    ]);
  });
});

describe(daysIn, () => {
  it('lists every day, over a change to summer time too', () => {
    expect(daysIn({ from: '2026-03-28', to: '2026-03-30' })).toEqual([
      '2026-03-28',
      '2026-03-29',
      '2026-03-30',
    ]);
  });
});

describe(compareWith, () => {
  it('says how much more', () => {
    expect(compareWith(150, 120)).toEqual({
      difference: 30,
      share: 0.25,
      direction: 'up',
    });
  });

  it('has no percentage when there was nothing before', () => {
    expect(compareWith(5, 0)).toMatchObject({
      share: undefined,
      direction: 'up',
    });
    expect(compareWith(0, 0)).toMatchObject({ share: 0, direction: 'same' });
  });
});

describe(breakDown, () => {
  it('puts the largest part first with its share', () => {
    const parts = [
      { label: 'Spain', value: 10 },
      { label: 'Italy', value: 30, before: 60 },
    ];

    expect(breakDown(parts)).toMatchObject([
      { label: 'Italy', share: 0.75, comparison: { share: -0.5 } },
      { label: 'Spain', share: 0.25, comparison: undefined },
    ]);
  });
});

describe(toCsv, () => {
  it('protects commas and quotes', () => {
    expect(toCsv(['Title', 'Views'], [['Lamp, "Comet"', 12]])).toBe(
      'Title,Views\r\n"Lamp, ""Comet""",12',
    );
  });

  it('never lets a text run as a formula', () => {
    expect(toCsv(['Title', 'Change'], [['=HYPERLINK(1)', -3]])).toBe(
      "Title,Change\r\n'=HYPERLINK(1),-3",
    );
  });
});
