import { matchesCode } from './match-code';

describe(matchesCode, () => {
  it.each([
    ['06A 115-561 B', '06a115561b', true],
    ['06A 115-561 B', '06a115561', false],
    ['X1, X2; X3', 'x 2', true],
    ['LR41*', 'LR41-A', true],
    ['LR41*', 'LR4', false],
    ['100-200', '150', false],
    ['*', '150', false],
    ['100', ' ', false],
  ])('knows part number %s from %s: %s', (written, asked, isSame) => {
    expect(matchesCode(written, asked, 'codes')).toBe(isSame);
  });

  it.each([
    ['10115-10999', '10405', true],
    ['10115 – 10999', '11000', false],
    ['10115-10999', '1040', false],
    ['1000-1299', '1072 AB', true],
    ['1000-1299', 'AB 1072', false],
    ['1072AA-1072CZ', '1072 BK', true],
    ['80*, 81*', '81541', true],
    ['SW1*', 'sw1a 1aa', true],
    ['4051', '4051', true],
  ])('knows whether %s has %s: %s', (written, asked, isInside) => {
    expect(matchesCode(written, asked, 'areas')).toBe(isInside);
  });
});
