import { clockTime, endAt, lanesOf, moveTo } from './schedule';

const at = (start: number, end: number) => ({ column: 'hall', start, end });
const DAY = { from: 480, to: 1200, step: 15 };

describe(lanesOf, () => {
  it('gives the whole width to what happens alone', () => {
    const lanes = lanesOf([at(600, 660), at(660, 720)]);

    expect(lanes.map(({ lane, lanes }) => [lane, lanes])).toEqual([
      [0, 1],
      [0, 1],
    ]);
  });

  it('shares it among everything that overlaps, and uses a lane again', () => {
    const lanes = lanesOf([at(600, 720), at(615, 660), at(660, 700)]);

    expect(lanes.map(({ lane, lanes }) => [lane, lanes])).toEqual([
      [0, 2],
      [1, 2],
      [1, 2],
    ]);
  });
});

describe(moveTo, () => {
  it('stops at a step and at the end of the day', () => {
    expect(moveTo(at(600, 660), DAY, 611)).toEqual(at(615, 675));
    expect(moveTo(at(600, 660), DAY, 1190)).toEqual(at(1140, 1200));
  });
});

describe(endAt, () => {
  it('leaves at least one step', () => {
    expect(endAt(at(600, 660), DAY, 100)).toEqual(at(600, 615));
  });
});

describe(clockTime, () => {
  it('goes on after midnight', () => {
    expect([570, 1500].map(clockTime)).toEqual(['09:30', '01:00']);
  });
});
