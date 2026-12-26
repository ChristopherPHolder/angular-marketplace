import { squarify } from './partition';
import {
  areaPath,
  bridgePath,
  columnPath,
  linePath,
  onCircle,
  ringPath,
} from './paths';
import { bandScale, extentOf, linearScale, niceTicks } from './scales';
import { foldSmall, runningTotal, stack } from './stack';
import { histogramBins, spreadOf } from './statistics';

describe(niceTicks, () => {
  it.each([
    [
      [0, 1732],
      [0, 500, 1000, 1500, 2000],
    ],
    [
      [-3, 9],
      [-5, 0, 5, 10],
    ],
    [
      [0, 0.3],
      [0, 0.1, 0.2, 0.3],
    ],
    [
      [0, 0],
      [0, 0.25, 0.5, 0.75, 1],
    ],
    [
      [20, 20],
      [0, 5, 10, 15, 20],
    ],
  ] as const)('encloses %j with round numbers', (values, ticks) => {
    expect(niceTicks(values)).toEqual(ticks);
  });
});

describe(linearScale, () => {
  it('turns values into places, also upside down', () => {
    expect(linearScale([0, 10], [100, 0])(4)).toBe(60);
  });

  it('survives values that are all the same', () => {
    expect(linearScale([5, 5], [0, 100])(5)).toBe(0);
  });
});

describe(bandScale, () => {
  it('centers a bar in its place, however wide it may get', () => {
    const { start, center, width } = bandScale(2, [0, 100], 0.5, 10);

    expect([start(1), center(1), width]).toEqual([70, 75, 10]);
  });
});

describe(extentOf, () => {
  it('ignores gaps and can include zero', () => {
    expect(extentOf([4, null, 9])).toEqual([4, 9]);
    expect(extentOf([4, null, 9], { fromZero: true })).toEqual([0, 9]);
  });
});

describe(linePath, () => {
  it('lifts the pen at a gap', () => {
    const points = [{ x: 0, y: 1 }, null, { x: 2, y: 3 }, { x: 4, y: 5 }];

    expect(linePath(points)).toBe('M0 1M2 3L4 5');
  });
});

describe(bridgePath, () => {
  it('spans gaps, and not what comes before or after everything', () => {
    const points = [null, { x: 1, y: 1 }, null, null, { x: 4, y: 5 }, null];

    expect(bridgePath(points)).toBe('M1 1L4 5');
    expect(
      bridgePath([
        { x: 0, y: 0 },
        { x: 1, y: 1 },
      ]),
    ).toBe('');
  });
});

describe(areaPath, () => {
  it('fills each stretch on its own', () => {
    const top = [{ x: 0, y: 1 }, null, { x: 2, y: 1 }];
    const base = [
      { x: 0, y: 9 },
      { x: 1, y: 9 },
      { x: 2, y: 9 },
    ];

    expect(areaPath(top, base)).toBe('M0 1L0 9ZM2 1L2 9Z');
  });
});

describe(columnPath, () => {
  it('is flat at the base and round at the value', () => {
    expect(columnPath(0, 20, 100, 40)).toBe(
      'M0 100V44Q0 40 4 40H16Q20 40 20 44V100Z',
    );
  });

  it('hangs below the base for a negative value', () => {
    expect(columnPath(0, 20, 100, 140)).toContain('V136Q0 140');
  });
});

describe(onCircle, () => {
  it('counts turns from the top, clockwise', () => {
    const { x, y } = onCircle({ x: 0, y: 0 }, 10, 0.25);

    expect([Math.round(x), Math.round(y)]).toEqual([10, 0]);
  });
});

describe(ringPath, () => {
  it('draws a whole circle, which one arc can not', () => {
    const ring = { center: { x: 0, y: 0 }, inner: 0, outer: 10 };

    expect(ringPath(ring, 0, 1).match(/A/g)).toHaveLength(2);
  });
});

describe(stack, () => {
  it('puts values on top of each other, and negative ones below', () => {
    const series = [
      { name: 'a', values: [2, -1] },
      { name: 'b', values: [3, -4] },
      { name: 'c', values: [null, 5] },
    ];

    expect(stack(series)).toEqual([
      [
        [0, 2],
        [0, -1],
      ],
      [
        [2, 5],
        [-1, -5],
      ],
      [
        [5, 5],
        [0, 5],
      ],
    ]);
  });
});

describe(runningTotal, () => {
  it('starts each change where the last one ended', () => {
    expect(runningTotal([10, -4])).toEqual([
      [0, 10],
      [10, 6],
    ]);
  });
});

describe(foldSmall, () => {
  it('adds up what is too small to tell apart', () => {
    const slices = [1, 5, 2, 3].map((value) => ({ label: `${value}`, value }));

    expect(foldSmall(slices, 3, 'Other')).toEqual([
      { label: '5', value: 5 },
      { label: '3', value: 3 },
      { label: 'Other', value: 3 },
    ]);
  });
});

describe(histogramBins, () => {
  it('counts every value once, the highest too', () => {
    const counts = histogramBins([0, 1, 5, 9, 10], 2).map(({ count }) => count);

    expect(counts).toEqual([2, 3]);
  });
});

describe(spreadOf, () => {
  it('finds the middle and what lies far outside', () => {
    expect(spreadOf([1, 2, 3, 4, 5, 60])).toMatchObject({
      low: 1,
      median: 3.5,
      high: 5,
      outliers: [60],
    });
  });
});

describe(squarify, () => {
  it('fills the box, each as large as its value', () => {
    const slices = [6, 3, 1].map((value) => ({ label: `${value}`, value }));

    const areas = squarify(slices, { x: 0, y: 0, width: 20, height: 10 }).map(
      ({ width, height }) => Math.round(width * height),
    );

    expect(areas).toEqual([120, 60, 20]);
  });
});
