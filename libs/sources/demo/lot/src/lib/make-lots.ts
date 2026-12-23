import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  AUCTION_SALES,
  draw,
} from '@marketplace/sources/made-up/world';
import type { Lot } from '@marketplace/entities/lot/model';

/** Without what is worked out each time: names that follow from the rest. */
export type LotRecord = Omit<Lot, 'saleName' | 'listingName'>;

const THINGS = [
  ['Station clock', 'It runs. One glass has a small chip.'],
  ['Six oak chairs', 'Sturdy, with new seats.'],
  ['Map of the coast', 'Framed, a little yellow at the edges.'],
  ['Box of tin toys', 'Most of them still wind up.'],
  ['Writing desk', 'All drawers open. One key is missing.'],
] as const;

/** Lots on the first day, the same ones every time the server starts. */
export function makeLots(
  demo: DemoStart,
  chance: Chance,
): readonly LotRecord[] {
  return count(120, (number) => {
    const sale = (number - 1) % AUCTION_SALES.length;
    const [title, description] = chance.pick(THINGS);
    const estimate = chance.between(60, 3_000);
    const status = (
      [
        'open',
        'open',
        'draft',
        'draft',
        'draft',
        'sold',
        'settled',
        'unsold',
        'withdrawn',
      ] as const
    )[sale % 9];
    const hasBids =
      status === 'open' || status === 'sold' || status === 'settled';
    return {
      id: `demo:${number}`,
      status,
      number: Math.floor((number - 1) / AUCTION_SALES.length) + 1,
      title,
      description,
      picture: draw({ motif: 'box', hue: (number * 37) % 360, alt: title }),
      saleId: `demo:${sale + 1}`,
      listingId: undefined,
      estimate: demo.money(estimate),
      startingPrice: demo.money(Math.round(estimate * 0.5)),
      reserve: chance.happens(0.4)
        ? demo.money(Math.round(estimate * 0.7))
        : undefined,
      highest: hasBids
        ? demo.money(Math.round(estimate * (0.75 + chance.next() * 0.5)))
        : undefined,
      bids: hasBids ? chance.between(1, 25) : 0,
      closesAt: demo.at(
        status === 'open' || status === 'draft'
          ? chance.between(1, 30)
          : -chance.between(1, 40),
      ),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
