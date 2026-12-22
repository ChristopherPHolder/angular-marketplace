import {
  PictureEdit,
  UNTOUCHED,
  coverScale,
  cropTo,
  focusAfterCrop,
  hasNewPixels,
  mirror,
  placePicture,
  turnRight,
  turnedSize,
} from './picture-edit';

const FILE = { width: 400, height: 200 };

describe(turnRight, () => {
  it('is back where it was after four', () => {
    const edit = edited();

    const around = [1, 2, 3, 4].reduce(turnRight, edit);

    expect(around).toEqual(edit);
  });

  it('takes along what is on it', () => {
    const turned = turnRight(edited());

    // What was at the top left is at the top right now.
    expect(turned.crop).toEqual({ x: 0.5, y: 0, width: 0.5, height: 0.25 });
    expect(turned.marks[0].tip).toEqual({ x: 1, y: 1 });
    expect(turned.focus).toEqual({ x: 0.75, y: 0 });
    expect(turnedSize(turned, FILE)).toEqual({ width: 200, height: 400 });
  });

  it('turns to the right for whoever looks at it, also when it is mirrored', () => {
    expect(turnRight({ ...UNTOUCHED, mirrored: true }).turn).toBe(3);
  });
});

describe(mirror, () => {
  it('swaps left and right, and twice is as before', () => {
    const edit = { ...edited(), straighten: 5 };

    const mirrored = mirror(edit);

    expect(mirrored).toMatchObject({
      mirrored: true,
      straighten: -5,
      crop: { x: 0.75 },
    });
    expect(mirror(mirrored)).toEqual(edit);
  });
});

describe(cropTo, () => {
  it('makes the largest square around what was chosen', () => {
    const crop = cropTo({ x: 0, y: 0, width: 0.2, height: 1 }, 1, FILE);

    expect(crop).toEqual({ x: 0, y: 0, width: 0.5, height: 1 });
  });

  it('stays inside of the picture', () => {
    const { x, width } = cropTo(
      { x: 0.9, y: 0, width: 0.1, height: 1 },
      1,
      FILE,
    );

    expect(x + width).toBe(1);
  });

  it('can be wider than the picture is', () => {
    expect(cropTo(UNTOUCHED.crop, 4, FILE)).toEqual({
      x: 0,
      y: 0.25,
      width: 1,
      height: 0.5,
    });
  });
});

describe(placePicture, () => {
  it('leaves a picture alone that nobody touched', () => {
    expect(placePicture(UNTOUCHED, FILE)).toBe(
      'translate(200 100) translate(-200 -100)',
    );
  });

  it('turns first, then mirrors, then straightens', () => {
    const edit = { turn: 1, mirrored: true, straighten: 10 } as const;

    expect(placePicture(edit, FILE)).toBe(
      'translate(100 200) rotate(10) scale(1.3321) scale(-1 1) rotate(90) translate(-200 -100)',
    );
  });
});

describe(coverScale, () => {
  it('makes a tilted picture just large enough', () => {
    expect(coverScale(0, FILE)).toBe(1);
    expect(coverScale(-45, { width: 1, height: 1 })).toBeCloseTo(Math.SQRT2);
  });
});

describe(focusAfterCrop, () => {
  it('counts from what is left', () => {
    const crop = { x: 0.5, y: 0, width: 0.5, height: 0.5 };

    expect(focusAfterCrop({ crop, focus: { x: 0.75, y: 0.25 } })).toEqual({
      x: 0.5,
      y: 0.5,
    });
    expect(focusAfterCrop({ crop, focus: { x: 0.1, y: 0.9 } })).toEqual({
      x: 0,
      y: 1,
    });
    expect(focusAfterCrop({ crop })).toBeUndefined();
  });
});

describe(hasNewPixels, () => {
  it('needs no new file for a focus alone', () => {
    expect(hasNewPixels({ ...UNTOUCHED, focus: { x: 0, y: 0 } })).toBe(false);
    expect(hasNewPixels(mirror(UNTOUCHED))).toBe(true);
    expect(hasNewPixels(edited())).toBe(true);
  });
});

function edited(): PictureEdit {
  return {
    ...UNTOUCHED,
    crop: { x: 0, y: 0, width: 0.25, height: 0.5 },
    marks: [
      {
        id: '1',
        kind: 'arrow',
        color: 'red',
        x: 0.1,
        y: 0.2,
        width: 0.3,
        height: 0.4,
        tip: { x: 1, y: 0 },
      },
    ],
    focus: { x: 0, y: 0.25 },
  };
}
