import { fitInto, fitThrough } from './fit-in';

const SOFA = { width: 210, height: 85, depth: 95 };
const FREELY = { turns: true, gap: 0 };
const UPRIGHT = { turns: false, gap: 0 };

describe(fitInto, () => {
  it.each([
    ['as it is', { width: 220, height: 200, depth: 100 }, 5, 'depth', false],
    ['turned', { width: 100, height: 200, depth: 212 }, 2, 'depth', true],
    [
      'not at all',
      { width: 200, height: 200, depth: 200 },
      -10,
      'width',
      false,
    ],
  ] as const)('stands %s', (_, space, left, tightest, isTurned) => {
    expect(fitInto(SOFA, space, UPRIGHT)).toMatchObject({
      left,
      tightest,
      isTurned,
    });
  });

  it('needs its free space on both sides', () => {
    const space = { width: 220, height: 200, depth: 100 };

    expect(fitInto(SOFA, space, { turns: false, gap: 5 }).left).toBe(-5);
  });

  it('may only lie down where that is allowed', () => {
    const boot = { width: 100, height: 60, depth: 150 };
    const lamp = { width: 40, height: 140, depth: 40 };

    expect(fitInto(lamp, boot, UPRIGHT).left).toBe(-80);
    expect(fitInto(lamp, boot, FREELY)).toMatchObject({
      left: 10,
      as: { depth: 140 },
    });
  });
});

describe(fitThrough, () => {
  const door = { width: 90, height: 200 };

  it('does not mind how long something is', () => {
    expect(fitThrough({ ...SOFA, depth: 85 }, door, UPRIGHT)).toMatchObject({
      left: 5,
      as: { width: 85, depth: 210 },
    });
  });

  it('carries it through on its back when that is the only way', () => {
    expect(fitThrough(SOFA, door, UPRIGHT).left).toBe(-5);
    expect(fitThrough(SOFA, door, FREELY)).toMatchObject({
      left: 5,
      as: { width: 85, height: 95 },
    });
  });
});
