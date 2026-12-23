import type { Examples } from './examples';

/** One of each kind, as big and as heavy as such a thing is. */
export const FURNITURE: Examples = {
  kind: ['Seating', 'Tables', 'Storage', 'Beds', 'Desks', 'Outdoor'],
  dimensions: [
    { width: 210, height: 82, depth: 94, unit: 'cm' },
    { width: 180, height: 75, depth: 90, unit: 'cm' },
    { width: 120, height: 198, depth: 58, unit: 'cm' },
    { width: 168, height: 95, depth: 212, unit: 'cm' },
    { width: 140, height: 76, depth: 70, unit: 'cm' },
    { width: 62, height: 88, depth: 66, unit: 'cm' },
  ],
  weight: [
    { value: 64, unit: 'kg' },
    { value: 38, unit: 'kg' },
    { value: 71, unit: 'kg' },
    { value: 55, unit: 'kg' },
    { value: 29, unit: 'kg' },
    { value: 6, unit: 'kg' },
  ],
  included: [
    ['Cushions', 'Spare fabric'],
    ['Screws and tools', 'Assembly guide'],
    ['Screws and tools'],
    undefined,
    ['Screws and tools', 'Assembly guide'],
    ['Cushions'],
  ],
  apart: [false, true, true, true, true, false],
  carry: [2, 2, 3, 2, 2, 1],
};
