import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber } from '@marketplace/sources/made-up/stand-in';
import { Image, toOwnId } from './formats';

/** Products somebody put together. */
export interface Lookbook {
  readonly id: string;
  readonly status: string;
  readonly title: string;
  readonly description: string | null;
  readonly image: Image | null;
  readonly curator: string;
  readonly source: string;
  readonly product_ids: readonly string[];
  readonly followers: number;
  readonly featured: boolean;
  readonly updated_at: string;
}

/** What can be said about one. The rest is up to them. */
export type LookbookInput = Omit<Lookbook, 'id' | 'followers' | 'updated_at'>;

const THEMES = [
  'Shop favourites',
  'New this week',
  'Under the counter',
  'Ready to give',
  'Last pieces',
  'Made nearby',
];
/** What is there on the first day. */
export function firstLookbooks({
  world,
  chance,
  at,
}: Book): readonly Lookbook[] {
  return Array.from({ length: 24 }, (_, index) => index).map((_, index) => {
    return {
      id: `look_${index + 1}`,
      status: chance.weighted({ PUBLISHED: 6, DRAFT: 1 }),
      title: `${THEMES[index % THEMES.length]}${index < THEMES.length ? '' : ` ${Math.ceil((index + 1) / THEMES.length)}`}`,
      description: chance.happens(0.6)
        ? chance.pick([
            'Picked by hand, renewed every week.',
            'For people who start from nothing.',
          ])
        : null,
      image: null,
      curator: chance.pick(['The editors', 'Ada Field']),
      source: chance.pick(['EDITORIAL', 'AUTOMATIC', 'SEASONAL']),
      product_ids: chance
        .some(world.listings, 6)
        .map(({ id }) => ownNumber(id))
        .map((number) => `prod_${number}`)
        .map(toOwnId),
      followers: chance.between(3, 5000),
      featured: chance.happens(0.6),
      updated_at: at(-chance.mostlyLow(0, 60)),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newLookbook(
  input: LookbookInput,
  id: string,
  { at }: Book,
): Lookbook {
  return { followers: 0, updated_at: at(0), ...input, id };
}
