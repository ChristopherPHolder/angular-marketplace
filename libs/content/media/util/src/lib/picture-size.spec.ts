import { UNTOUCHED } from './picture-edit';
import { cutSize, nameFor, savedSize } from './picture-size';

describe(cutSize, () => {
  it('is what is left, in pixels', () => {
    const crop = { x: 0, y: 0, width: 0.5, height: 1 };

    expect(cutSize({ turn: 1, crop }, { width: 301, height: 200 })).toEqual({
      width: 100,
      height: 301,
    });
    expect(cutSize(UNTOUCHED, { width: 301, height: 200 })).toEqual({
      width: 301,
      height: 200,
    });
  });
});

describe(savedSize, () => {
  it('makes it smaller, but never larger', () => {
    const size = { width: 1000, height: 500 };

    expect(savedSize(size, 400)).toEqual({ width: 400, height: 200 });
    expect(savedSize(size, 4000)).toEqual(size);
    expect(savedSize(size)).toEqual(size);
  });
});

describe(nameFor, () => {
  it('has the ending of what is in it', () => {
    expect(nameFor('front.svg', 'image/webp')).toBe('front.webp');
    expect(nameFor('v1.2 final', 'image/jpeg')).toBe('v1.2 final.jpg');
    expect(nameFor('front', 'image/png')).toBe('front.png');
  });
});
