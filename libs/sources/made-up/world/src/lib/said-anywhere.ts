/** Something any kind of listing may say, with a value that shows how. */
export interface SaidAnywhere {
  readonly name: string;
  readonly options?: readonly string[];
  readonly example?: unknown;
}

/** What the pages about a listing look for in it, whatever a market's catalog asks. */
export const SAID_ANYWHERE: readonly SaidAnywhere[] = [
  {
    name: 'documents',
    example: [
      'Bill of sale | Who bought it first, and when | 2',
      'Manual | Everything it can do, in four languages | 148',
      'Warranty card | Covered until March 2028 | 1',
      'Inspection report | 42 points, two small remarks | 6',
    ],
  },
  {
    name: 'ownership',
    example: [
      '2017-04-12 | First owner | Bought new, used on weekends',
      '2020-09-03 | Second owner | Daily use in the city',
      '2023-06-21 | The seller | Hardly used, kept indoors',
    ],
  },
  {
    name: 'service-history',
    example: [
      '2025-11-08 | Yearly service | Harlow & Pike | 240',
      '2025-02-19 | Worn parts replaced | Harlow & Pike | 385',
      '2023-10-30 | Yearly service | Tidewater Workshop | 210',
      '2022-03-14 | Repair after a scratch | Tidewater Workshop | 95',
    ],
  },
  { name: 'market-price', example: 1000 },
  {
    name: 'price-history',
    example: [
      'January | 2490',
      'February | 2490',
      'March | 2350',
      'April | 2290',
      'May | 2290',
      'June | 2190',
    ],
  },
  {
    name: 'viewing-times',
    example: [
      '2026-03-14 | 10:00; 10:30; 11:00',
      '2026-03-16 | 17:00; 17:45; 18:30; 19:15',
      '2026-03-17 | 08:30; 12:15',
      '2026-03-21 | 10:00; 14:00; 15:30',
    ],
  },
  {
    name: 'condition',
    options: ['For parts', 'Used', 'Good', 'Like new', 'New'],
    example: 'Good',
  },
  {
    name: 'checks',
    example: [
      'Inspected on 42 points | Two small remarks, nothing that needs repair | Orrin Test House | 2026-02-11',
      'Serial number checked | Not reported as stolen | Orrin Test House | 2026-02-11',
      'Safe to use | Passed the electrical test | Harlow & Pike | 2026-01-20',
    ],
  },
  {
    name: 'taken-days',
    example: ['2026-03-12 | 2026-03-16', '2026-03-27 | 2026-03-29'],
  },
  {
    name: 'variants',
    example: [
      'Colour=Moss #6b7d4f; Size=M | 4 | 1',
      'Colour=Moss #6b7d4f; Size=L | 0 | 1',
      'Colour=Sand #d8c3a5; Size=M | 2 | 2',
      'Colour=Sand #d8c3a5; Size=L | 7 | 2',
      'Colour=Ink #26313f; Size=M | 3 | 3',
    ],
  },
  {
    name: 'around-here',
    example: [
      'Central station | 1.2 | Trains every ten minutes',
      'Old market | 0.6 | Parking next to it',
      'Ring road | 3.4 | Exit 12',
    ],
  },
  {
    name: 'delivers-to',
    example: [
      'Northford 48100 | Brought to your door, 2 to 3 days',
      'Eastmere 48220 | Brought to your door, 3 to 4 days',
      'Lower Quay 48900 | Only to pick up, about 25 km from here',
    ],
  },
];
