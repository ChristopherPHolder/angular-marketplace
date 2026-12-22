import { fitInside, keepInside, overlapOf, visibleShareOf } from './rectangles';

const screen = { x: 0, y: 0, width: 400, height: 800 };

describe('rectangles', () => {
  it('finds the shared part', () => {
    const card = { x: 300, y: 700, width: 200, height: 200 };

    expect(overlapOf(card, screen)).toEqual({
      x: 300,
      y: 700,
      width: 100,
      height: 100,
    });
    expect(visibleShareOf(card, screen)).toBe(0.25);
  });

  it('shares nothing when only the edges touch', () => {
    const below = { x: 0, y: 800, width: 400, height: 100 };

    expect(overlapOf(below, screen)).toBeUndefined();
    expect(visibleShareOf(below, screen)).toBe(0);
  });

  it('centers a wide picture', () => {
    expect(fitInside({ width: 1600, height: 800 }, screen)).toEqual({
      x: 0,
      y: 300,
      width: 400,
      height: 200,
    });
  });

  it('moves a pop-up into view, and shows the start of a large one', () => {
    expect(
      keepInside({ x: 350, y: -20, width: 100, height: 100 }, screen),
    ).toEqual({ x: 300, y: 0, width: 100, height: 100 });
    expect(
      keepInside({ x: 50, y: 0, width: 500, height: 100 }, screen),
    ).toMatchObject({ x: 0 });
  });
});
