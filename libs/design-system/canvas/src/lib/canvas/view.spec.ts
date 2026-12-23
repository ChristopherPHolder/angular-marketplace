import {
  fitView,
  gridGap,
  keepInFrame,
  readView,
  reveal,
  toContent,
  zoomAround,
} from './view';

const FRAME = { width: 448, height: 248 };
const HALL = { width: 40, height: 10 };

describe(fitView, () => {
  it('puts everything in the middle, as large as it fits', () => {
    expect(fitView(FRAME, HALL)).toEqual({ zoom: 10, x: 24, y: 74 });
  });
});

describe(readView, () => {
  it('stays small enough for a few things, in the middle', () => {
    expect(readView(FRAME, HALL, [1, 5])).toEqual({ zoom: 5, x: 124, y: 99 });
  });

  it('shows the top of what is too long to read at once', () => {
    const list = { width: 40, height: 900 };

    expect(readView(FRAME, list, [1, 5])).toEqual({ zoom: 1, x: 204, y: 0 });
  });
});

describe(zoomAround, () => {
  it('leaves the point under the pointer where it is', () => {
    const view = { zoom: 10, x: 24, y: 74 };
    const pointer = { x: 124, y: 94 };

    const closer = zoomAround(view, pointer, 25);

    expect(toContent(closer, pointer)).toEqual(toContent(view, pointer));
  });
});

describe(keepInFrame, () => {
  it('leaves a bit to grab', () => {
    const away = { zoom: 10, x: -9000, y: 9000 };

    expect(keepInFrame(away, FRAME, HALL)).toEqual({
      zoom: 10,
      x: -352,
      y: 200,
    });
  });
});

describe(reveal, () => {
  it('moves only as far as it has to', () => {
    const view = { zoom: 10, x: 0, y: 0 };

    expect(reveal(view, FRAME, { x: 42, y: 10 })).toEqual({
      zoom: 10,
      x: -20,
      y: 0,
    });
  });
});

describe(gridGap, () => {
  it('leaves out lines that would be too close', () => {
    expect(gridGap(1, 20)).toBe(20);
    expect(gridGap(1, 2)).toBe(10);
  });
});
