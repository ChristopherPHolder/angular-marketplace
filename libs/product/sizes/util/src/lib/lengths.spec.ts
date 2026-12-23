import { cellIn } from './lengths';

describe(cellIn, () => {
  it.each([
    ['88-92', 'cm', 'in', '34.6–36.2'],
    ['52', 'mm', 'in', '2.05'],
    ['26.5', 'cm', 'cm', '26.5'],
    ['one size', 'cm', 'in', 'one size'],
    ['42', undefined, 'in', '42'],
  ] as const)('writes %s in %s as %s: %s', (cell, from, to, written) => {
    expect(cellIn(cell, from, to)).toBe(written);
  });
});
