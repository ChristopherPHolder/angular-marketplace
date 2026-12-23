import type { Subjects } from '@marketplace/core/configuration/util';
import type { Group } from './personal-book';

/** Listings everybody can see, in the markets that place the picks. */
const PICKS: Readonly<Record<string, readonly string[]>> = {
  solestead: ['demo:123', 'demo:103', 'demo:117', 'demo:2'],
  wohnhafen: ['demo:10', 'demo:70', 'demo:16', 'demo:65'],
};

/**
 * So there is something to see in the demo. Ada, who buys, is a regular and
 * sees picks. Whoever sells for the demo buys at a trade price.
 */
export function firstGroups(market: string): readonly Group[] {
  const listings = PICKS[market];
  return [
    {
      id: 'regulars',
      label: 'Regulars',
      members: ['demo:1'],
      values: listings
        ? { 'content:picks': { heading: 'Picked for regulars', listings } }
        : ({} as Subjects),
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
