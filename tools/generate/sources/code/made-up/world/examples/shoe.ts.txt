import type { Examples } from './examples';

/** A road runner, an old favourite, a trail shoe, and one nobody measured. */
export const SHOE: Examples = {
  weight: [
    { value: 248, unit: 'g' },
    { value: 385, unit: 'g' },
    { value: 312, unit: 'g' },
    { value: 340, unit: 'g' },
  ],
  features: [
    ['Reflective', 'Insole comes out'],
    ['Can be resoled'],
    ['Waterproof', 'Reflective', 'Insole comes out'],
    undefined,
  ],
  cushioning: [9, 4, 6, undefined],
  grip: [6, 5, 9, undefined],
  support: [6, 3, 8, undefined],
  bend: [8, 7, 4, undefined],
  tread: [
    { value: 4.4, unit: 'mm' },
    { value: 1.8, unit: 'mm' },
    { value: 3.6, unit: 'mm' },
    undefined,
  ],
  'foam-pressed': [8, 36, 19, undefined],
  included: [
    ['Original box', 'Spare laces', 'Receipt', 'Paper stuffing'],
    ['Spare laces'],
    ['Original box', 'Second insoles'],
    ['Original box'],
  ],
  'fits-like': ['Smaller', 'True to size', 'Larger', undefined],
  'worn-by': [
    [
      'Sold it after a month | 26 | 42 | A size more than my others, and right',
      'Runs three times a week | 27 | 43 | With thick socks, too',
    ],
    ['Wore it twice | 24.5 | 39 | As always'],
    undefined,
    undefined,
  ],
};
