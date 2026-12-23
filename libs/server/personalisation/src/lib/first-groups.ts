import type { Group } from './personal-book';

/**
 * So there is something to see in the demo. Ada, who buys, is a regular and
 * sees picks. Whoever sells for the demo buys at a trade price.
 */
export function firstGroups(): readonly Group[] {
  return [
    {
      id: 'regulars',
      label: 'Regulars',
      members: ['demo:1'],
      values: {
        'content:picks': {
          heading: 'Picked for regulars',
          listings: ['demo:1', 'demo:2', 'demo:3', 'demo:4'],
        },
      },
    },
    {
      id: 'trade',
      label: 'Trade buyers',
      members: ['demo:2'],
      values: {
        prices: { percentOff: 5, label: 'Trade price' },
        display: { density: 'compact' },
      },
    },
  ];
}
