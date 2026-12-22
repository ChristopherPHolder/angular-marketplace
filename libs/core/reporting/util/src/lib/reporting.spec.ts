import { breakDown } from './breakdown';
import { compareWith } from './comparison';
import { toCsv } from './csv';
import { daysIn, presetOf, previousRange, rangeOf } from './date-range';

describe(rangeOf, () => {
  it.each([
    ['last-7-days', '2026-03-03', '2026-03-09'],
    ['this-month', '2026-03-01', '2026-03-09'],
    ['last-month', '2026-02-01', '2026-02-28'],
    ['this-year', '2026-01-01', '2026-03-09'],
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
