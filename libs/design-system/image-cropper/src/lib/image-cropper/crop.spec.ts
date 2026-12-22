import { largestCrop, moveCrop, resizeCrop } from './crop';

const BOTTOM_RIGHT = { right: true, bottom: true };
const TOP_LEFT = { right: false, bottom: false };

describe(largestCrop, () => {
  it('fills the picture in one direction and is centered in the other', () => {
    expect(largestCrop(0.5)).toEqual({ x: 0.25, y: 0, width: 0.5, height: 1 });
  });
});

describe(moveCrop, () => {
  it('stops at the side of the picture', () => {
    const crop = { x: 0.25, y: 0.25, width: 0.5, height: 0.5 };

    expect(moveCrop(crop, 0.9, -0.9)).toMatchObject({ x: 0.5, y: 0 });
  });
});

describe(resizeCrop, () => {
  const crop = { x: 0.25, y: 0.25, width: 0.5, height: 0.5 };

  it('leaves the opposite corner where it is', () => {
    expect(resizeCrop(crop, TOP_LEFT, 0.25, 0.125)).toEqual({
      x: 0.5,
      y: 0.375,
      width: 0.25,
      height: 0.375,
    });
  });

  it('keeps the shape, even when one side has no more room', () => {
    const tall = { x: 0, y: 0.5, width: 0.25, height: 0.25 };

    expect(resizeCrop(tall, BOTTOM_RIGHT, 0.75, 0, 1)).toEqual({
      x: 0,
      y: 0.5,
      width: 0.5,
      height: 0.5,
    });
  });
});
