import type { Goods } from './goods';

/** How sellers send things. Not everybody fills it in, and not everybody sends it far. */
const HABITS: readonly Readonly<Record<string, unknown>>[] = [
  {
    'ships-to': [
      'home | 4.9 | 1 | 3',
      'neighbours | 9.9 | 2 | 5',
      'europe | 14.9 | 4 | 8',
    ],
    'ships-free-from': 100,
  },
  { 'ships-to': ['home | 0 | 2 | 4', 'neighbours | 12 | 3 | 6'] },
  {
    'ships-to': [
      'home | 3.5 | 1 | 2',
      'neighbours | 8 | 2 | 4',
      'europe | 13 | 3 | 7',
      'world | 29 | 7 | 14',
    ],
    'ships-free-from': 60,
  },
  {},
];

/** From here on nobody puts it in a parcel. */
const TOO_LARGE = 900;
const NEVER_SENT: readonly Goods['motif'][] = ['paw', 'ticket', 'person'];

/** @param who number of the seller, who does the same with everything they sell */
export function sendingOf(
  { nature, motif, from }: Goods,
  who: number,
): Readonly<Record<string, unknown>> {
  const isSent =
    nature === 'thing' && from < TOO_LARGE && !NEVER_SENT.includes(motif);
  return isSent ? HABITS[who % HABITS.length] : {};
}
