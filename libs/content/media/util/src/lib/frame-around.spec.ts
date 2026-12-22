import { frameAround } from './frame-around';

const ALL = { x: 0, y: 0, width: 1, height: 1 };
const WIDE = { width: 400, height: 200 };

describe(frameAround, () => {
  it('cuts the sides off a wide picture, around its focus', () => {
    expect(frameAround(1, ALL, WIDE)).toEqual({
      x: 0.25,
      y: 0,
      width: 0.5,
      height: 1,
    });
    expect(frameAround(1, ALL, WIDE, { x: 1, y: 0 }).x).toBe(0.5);
  });

  it('cuts the top and bottom off for a banner', () => {
    expect(frameAround(4, ALL, WIDE, { x: 0, y: 0 })).toEqual({
      x: 0,
      y: 0,
      width: 1,
      height: 0.5,
    });
  });

  it('stays inside of what was not cut off', () => {
    const part = { x: 0.5, y: 0.5, width: 0.5, height: 0.5 };

    expect(frameAround(1, part, WIDE)).toEqual({
      x: 0.625,
      y: 0.5,
      width: 0.25,
      height: 0.5,
    });
  });
});
