import { Listing } from '@marketplace/entities/listing/model';
import {
  Desk,
  HouseRules,
  hintsFor,
} from '@marketplace/operations/moderation/util';

/** One line of the queue, with what helps to pick the next. */
export interface Waiting {
  readonly listing: Listing;
  readonly serious: number;
  readonly others: number;
  /** Who has it open right now, unless it is the one who looks at the queue. */
  readonly openedBy?: string;
  /** Somebody asked for a second look. */
  readonly question?: string;
}

export type WaitingShown = 'all' | 'serious' | 'asked';
export type WaitingSort = 'waiting' | 'serious';

export function readWaiting(
  listings: readonly Listing[],
  rules: HouseRules,
  { looks, secondLooks }: Desk,
): readonly Waiting[] {
  return listings.map((listing) => {
    const hints = hintsFor(listing, rules);
    const serious = hints.filter(({ isSerious }) => isSerious).length;
    const isThis = (one: { readonly listingId: string }) =>
      one.listingId === listing.id;
    return {
      listing,
      serious,
      others: hints.length - serious,
      openedBy: looks.find((look) => isThis(look) && !look.isMine)?.personName,
      question: secondLooks.find(isThis)?.question,
    };
  });
}

export function arrangeWaiting(
  all: readonly Waiting[],
  show: WaitingShown,
  sort: WaitingSort,
): readonly Waiting[] {
  const shown = all.filter(
    ({ serious, question }) =>
      show === 'all' || (show === 'serious' ? serious > 0 : Boolean(question)),
  );
  return shown.toSorted(
    (a, b) =>
      (sort === 'serious' ? b.serious - a.serious : 0) ||
      a.listing.publishedAt.localeCompare(b.listing.publishedAt),
  );
}
