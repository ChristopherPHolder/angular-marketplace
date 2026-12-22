import type { Book } from './book';

import { Localized, toLocalized } from './formats';

/** Listings an editor picked. */
export interface Selection {
  readonly id: string;
  readonly status: string;
  readonly headline: Localized;
  readonly teaser: string | null;
  readonly heroImage: string | null;
  readonly byline: string;
  readonly contentType: string;
  readonly references: readonly string[];
  readonly subscriberCount: number;
  readonly pinned: boolean;
  readonly modifiedDate: string;
}

/** What can be said about one. The rest is up to them. */
export type SelectionInput = Omit<
  Selection,
  'id' | 'subscriberCount' | 'modifiedDate'
>;

/** What is there on the first day. */
export function firstSelections({
  world,
  chance,
  at,
}: Book): readonly Selection[] {
  return Array.from({ length: 30 }, (_, index) => index).map((_, index) => {
    return {
      id: `sel-${index + 1}`,
      status: chance.weighted({ live: 8, draft: 1 }),
      headline: toLocalized(
        `${chance.pick(['Picked this week', 'Under the radar', 'Made to last', 'Quiet beauties'])}, no. ${index + 1}`,
      ),
      teaser: chance.happens(0.6)
        ? chance.pick([
            'Picked by hand, renewed every week.',
            'For people who start from nothing.',
          ])
        : null,
      heroImage: null,
      byline: chance.pick(['The editors', 'Ada Field']),
      contentType: chance.pick(['editorial', 'automatic', 'seasonal']),
      references: chance.some(world.listings, 6).map(({ id }) => id),
      subscriberCount: chance.between(3, 5000),
      pinned: index < 3,
      modifiedDate: at(-chance.between(0, 60)),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newSelection(
  input: SelectionInput,
  id: string,
  { at }: Book,
): Selection {
  return { subscriberCount: 0, modifiedDate: at(0), ...input, id };
}
