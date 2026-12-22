import { asSeenWith, colorDistance } from './vision';

describe('eyes that see colors differently', () => {
  it('leaves grays as they are', () => {
    for (const vision of ['protanopia', 'deuteranopia', 'tritanopia'] as const)
      expect(
        colorDistance(asSeenWith(vision, '#808080'), '#808080'),
      ).toBeLessThan(0.02);
  });

  it('brings red and green together where people mix them up', () => {
    const [red, green] = ['#b3261e', '#4f7a1c'];
    const seen = (color: string) => asSeenWith('deuteranopia', color);

    expect(colorDistance(red, green)).toBeGreaterThan(0.2);
    expect(colorDistance(seen(red), seen(green))).toBeLessThan(0.1);
  });

  it('knows that black and white are far apart', () => {
    expect(colorDistance('#000000', '#ffffff')).toBeCloseTo(1, 2);
    expect(colorDistance('#123456', '#123456')).toBe(0);
  });
});
