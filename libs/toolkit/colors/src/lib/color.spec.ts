import { mix, parseHex, toHex } from './color';

describe(parseHex, () => {
  it('reads short and long colors', () => {
    const blue = { red: 0, green: 170, blue: 255, alpha: 1 };

    expect(parseHex('#0af')).toEqual(blue);
    expect(parseHex('00AAFF')).toEqual(blue);
    expect(parseHex('#00aaff00')).toEqual({ ...blue, alpha: 0 });
  });

  it.each(['', '#12', '#12345', 'red', '#gggggg'])('refuses "%s"', (text) => {
    expect(parseHex(text)).toBeUndefined();
  });
});

describe(toHex, () => {
  it('writes transparency only when there is any', () => {
    expect(toHex({ red: 0, green: 170, blue: 300, alpha: 1 })).toBe('#00aaff');
    expect(toHex({ red: 0, green: 170, blue: 255, alpha: 0.5 })).toBe(
      '#00aaff80',
    );
  });
});

describe(mix, () => {
  it('blends by share', () => {
    expect(mix('#000000', '#ffffff', 0.2)).toBe('#333333');
    expect(mix('#ff0000', '#0000ff', 1)).toBe('#0000ff');
  });

  it('says which color it does not understand', () => {
    expect(() => mix('red', '#fff', 0.5)).toThrow('"red" isn\'t a color');
  });
});
