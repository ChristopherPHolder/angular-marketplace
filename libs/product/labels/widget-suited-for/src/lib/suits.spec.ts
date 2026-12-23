import { keepsRule, whatDecides } from './suits';

describe(keepsRule, () => {
  it.each([
    [900, 'at-least', '750', true],
    [{ value: 35, unit: 'dB' }, 'at-most', '40', true],
    [55, 'at-most', '40', false],
    ['Oily', 'one-of', 'Oily, Mixed', true],
    [['Snow', 'Rain'], 'one-of', 'Dry', false],
    [['Snow', 'Rain'], 'none-of', 'Dry', true],
    [false, 'one-of', 'yes', false],
    ['Loud', 'at-most', '40', undefined],
    [900, 'at-least', 'a lot', undefined],
    [undefined, 'none-of', 'Dry', undefined],
  ] as const)('%j is %s %s: %s', (value, is, than, keeps) => {
    expect(keepsRule(value, { is, than })).toBe(keeps);
  });
});

describe(whatDecides, () => {
  it.each([
    [['Waterproof', 'Warm'], 'Waterproof, Windproof', ['Waterproof']],
    [['Warm'], 'Waterproof', ['Warm']],
    [71, '80', 71],
  ])('of %j and %j is %j', (value, than, decides) => {
    expect(whatDecides(value, { than })).toEqual(decides);
  });
});
