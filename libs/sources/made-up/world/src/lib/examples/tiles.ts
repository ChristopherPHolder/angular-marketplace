import type { Examples } from './examples';

/** Large ones, small ones for a wall, stone for outdoors, and some without steps. */
export const TILES: Examples = {
  material: ['Porcelain', 'Ceramic', 'Natural stone', 'Cement'],
  covers: [
    { value: 1.44, unit: 'm²' },
    { value: 1, unit: 'm²' },
    { value: 0.72, unit: 'm²' },
    { value: 0.48, unit: 'm²' },
  ],
  size: [
    { width: 60, height: 60, depth: 1, unit: 'cm' },
    { width: 10, height: 10, depth: 0.7, unit: 'cm' },
    { width: 60, height: 40, depth: 2, unit: 'cm' },
    { width: 20, height: 20, depth: 1.6, unit: 'cm' },
  ],
  thickness: [
    { value: 9, unit: 'mm' },
    { value: 7, unit: 'mm' },
    { value: 20, unit: 'mm' },
    { value: 16, unit: 'mm' },
  ],
  slip: ['R10', 'R9', 'R12', undefined],
  hardness: ['Class 4', 'Class 2', 'Class 5', 'Class 3'],
  outdoors: [true, false, true, false],
  heating: [true, true, false, true],
  'box-weight': [
    { value: 31, unit: 'kg' },
    { value: 14, unit: 'kg' },
    { value: 38, unit: 'kg' },
    { value: 17, unit: 'kg' },
  ],
  'price-steps': [
    ['10 | -8%', '40 | -18%'],
    ['20 | -12%'],
    ['8 | -5%', '24 | -12%', '40 | -20%'],
    undefined,
  ],
};
