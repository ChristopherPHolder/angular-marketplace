import { swipeDirection } from './swipe';

describe(swipeDirection, () => {
  it.each([
    [{ x: -80, y: 10 }, 'left'],
    [{ x: 80, y: 10 }, 'right'],
    [{ x: 10, y: -80 }, 'up'],
    [{ x: 10, y: 80 }, 'down'],
  ])('follows the longest side of %o', (offset, direction) => {
    expect(swipeDirection(offset, 500)).toBe(direction);
  });

  it('accepts a short movement when it is quick', () => {
    expect(swipeDirection({ x: -30, y: 0 }, 50)).toBe('left');
  });

  it('ignores a slow, short movement', () => {
    expect(swipeDirection({ x: -30, y: 0 }, 500)).toBeUndefined();
  });
});
