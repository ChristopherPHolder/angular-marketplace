import type { Examples } from './examples';

/** A dress watch, a diver, a chronograph, one for pilots and one for soldiers. */
export const WATCH: Examples = {
  style: ['Dress', 'Diver', 'Chronograph', 'Pilot', 'Field'],
  year: [1964, 2019, 1972, 2008, 1943],
  diameter: [
    { value: 34, unit: 'mm' },
    { value: 42, unit: 'mm' },
    { value: 38, unit: 'mm' },
    { value: 44, unit: 'mm' },
    { value: 36, unit: 'mm' },
  ],
  thickness: [
    { value: 7.2, unit: 'mm' },
    { value: 13.4, unit: 'mm' },
    { value: 12.1, unit: 'mm' },
    { value: 14, unit: 'mm' },
    { value: 9.8, unit: 'mm' },
  ],
  water: [
    { value: 0, unit: 'm' },
    { value: 300, unit: 'm' },
    { value: 30, unit: 'm' },
    { value: 60, unit: 'm' },
    undefined,
  ],
  movement: [
    'Hand-wound',
    'Automatic',
    'Hand-wound',
    'Automatic',
    'Hand-wound',
  ],
  reserve: [
    { value: 38, unit: 'h' },
    { value: 70, unit: 'h' },
    { value: 46, unit: 'h' },
    { value: 48, unit: 'h' },
    { value: 36, unit: 'h' },
  ],
  deviation: [
    { value: 12, unit: 's' },
    { value: 3, unit: 's' },
    { value: 8, unit: 's' },
    { value: 5, unit: 's' },
    undefined,
  ],
  features: [
    undefined,
    ['Shows the date', 'Glows in the dark'],
    ['Stops time'],
    ['Shows a second time zone', 'Glows in the dark', 'Shows its movement'],
    ['Glows in the dark'],
  ],
  included: [
    ['Papers'],
    ['Box', 'Papers', 'Spare links'],
    ['Box', 'Invoice'],
    ['Box', 'Papers', 'Second strap'],
    undefined,
  ],
  'service-book': [
    [
      '2024-05-14 | Opened, cleaned and oiled | Atelier Morrow',
      '2011-09-02 | New crystal and crown | Atelier Morrow',
      '1988-03-21 | Mainspring replaced | Somebody in Lyon',
    ],
    ['2024-11-20 | Seals replaced, tested to 300 m | The maker'],
    [
      '2023-02-08 | Pushers and chronograph overhauled | Halden & Son',
      '2015-06-30 | Opened, cleaned and oiled | Halden & Son',
    ],
    ['2021-10-11 | Opened, cleaned and oiled | The maker'],
    undefined,
  ],
};
