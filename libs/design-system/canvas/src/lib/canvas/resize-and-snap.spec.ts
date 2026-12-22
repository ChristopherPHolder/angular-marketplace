import { Grip, resizeBox } from './resize';
import { guidesOf, snapBox } from './snap';

const box = { x: 20, y: 20, width: 40, height: 20 };
const room = { width: 100, height: 100 };

describe(resizeBox, () => {
  const pull = (grip: Grip, x: number, y: number, ratio?: number) =>
    resizeBox(box, grip, { x, y }, { room, least: 10, ratio });

  it('keeps the other side where it is', () => {
    expect(pull({ x: 1, y: 1 }, 10, 5)).toEqual({
      x: 20,
      y: 20,
      width: 50,
      height: 25,
    });
    expect(pull({ x: -1, y: -1 }, -10, -5)).toEqual({
      x: 10,
      y: 15,
      width: 50,
      height: 25,
    });
  });

  it('changes one direction at an edge', () => {
    expect(pull({ x: 1, y: 0 }, 10, 50)).toEqual({ ...box, width: 50 });
  });

  it('stops at the end of the room and before nothing is left', () => {
    expect(pull({ x: 1, y: 0 }, 500, 0).width).toBe(80);
    expect(pull({ x: -1, y: 0 }, -500, 0)).toMatchObject({ x: 0, width: 60 });
    expect(pull({ x: -1, y: 0 }, 500, 0)).toMatchObject({ x: 50, width: 10 });
  });

  it('keeps the ratio, whichever way was pulled', () => {
    expect(pull({ x: 1, y: 1 }, 20, 0, 2)).toMatchObject({
      width: 60,
      height: 30,
    });
    expect(pull({ x: 1, y: 1 }, 0, 20, 2)).toMatchObject({
      width: 80,
      height: 40,
    });
    // An edge grows to both sides of the other direction.
    expect(pull({ x: 1, y: 0 }, 20, 0, 2)).toEqual({
      x: 20,
      y: 15,
      width: 60,
      height: 30,
    });
  });

  it('never leaves the room to keep a ratio', () => {
    const wide = pull({ x: 1, y: 0 }, 500, 0, 1);

    expect(wide).toEqual({ x: 20, y: 0, width: 60, height: 60 });
  });
});

describe(snapBox, () => {
  const guides = guidesOf([{ x: 50, y: 0, width: 20, height: 20 }]);

  it('goes to the nearest line in reach, with an edge or the middle', () => {
    expect(snapBox({ ...box, x: 9 }, guides, 2)).toEqual({
      x: 10,
      y: 20,
      guides: [{ x: 50 }, { y: 20 }],
    });
    expect(snapBox({ ...box, x: 41, y: 60 }, guides, 2)).toEqual({
      x: 40,
      y: 60,
      guides: [{ x: 60 }],
    });
  });

  it('leaves alone what is far away', () => {
    expect(snapBox({ ...box, y: 60, x: 0 }, guides, 2)).toEqual({
      x: 0,
      y: 60,
      guides: [],
    });
  });
});
