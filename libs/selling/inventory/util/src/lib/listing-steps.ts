import { NextStep } from '@marketplace/core/processes/util';
import { ListingStatus } from '@marketplace/entities/listing/model';

/** What a seller calls each step. Not all of them are theirs to take. */
const WORDS: Readonly<Partial<Record<ListingStatus, string>>> = {
  review: 'Send for review',
  live: 'Put online',
  reserved: 'Reserve',
  paused: 'Pause',
  sold: 'Mark as sold',
  draft: 'Back to the drafts',
};

/** As buttons, in the order the statuses came in. */
export function listingSteps(
  statuses: readonly ListingStatus[],
): readonly NextStep<ListingStatus>[] {
  return statuses.flatMap((value) => {
    const label = WORDS[value];
    return label ? [{ value, label, isFinal: value === 'sold' }] : [];
  });
}
