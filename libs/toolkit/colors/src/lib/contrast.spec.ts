import { contrastRatio, makeReadable, readableTextOn } from './contrast';

describe(contrastRatio, () => {
  it('gives the values of WCAG in any order', () => {
    expect(contrastRatio('#000', '#fff')).toBeCloseTo(21);
    expect(contrastRatio('#fff', '#767676')).toBeCloseTo(4.54, 2);
  });
});

describe(readableTextOn, () => {
  it('picks white or black by the background', () => {
    expect(readableTextOn('#1d4ed8')).toBe('#ffffff');
    expect(readableTextOn('#facc15')).toBe('#000000');
  });

  it('picks from the colors of a market', () => {
    expect(readableTextOn('#ffffff', ['#fde68a', '#1e3a8a'])).toBe('#1e3a8a');
  });
});

describe(makeReadable, () => {
  it('leaves a color alone that is readable already', () => {
    expect(makeReadable('#1d4ed8', '#ffffff')).toBe('#1d4ed8');
  });

  it('darkens yellow until it can be read on white', () => {
    const color = makeReadable('#facc15', '#ffffff');

    expect(contrastRatio(color, '#ffffff')).toBeGreaterThanOrEqual(4.5);
    expect(color).not.toBe('#000000');
  });
});
