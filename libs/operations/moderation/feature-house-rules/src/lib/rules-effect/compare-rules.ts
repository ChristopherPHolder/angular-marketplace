import { Listing } from '@marketplace/entities/listing/model';
import {
  HouseRules,
  PolicyHint,
  hintsFor,
} from '@marketplace/operations/moderation/util';

/** A listing that other rules see in another way. */
export interface ChangedListing {
  readonly listing: Listing;
  /** What is found now and wasn't before, or the other way round. */
  readonly hints: readonly PolicyHint[];
}

export interface RulesEffectResult {
  /** So many have something serious with the new rules. */
  readonly serious: number;
  readonly newlyFound: readonly ChangedListing[];
  readonly noLongerFound: readonly ChangedListing[];
}

/** What would be different if a market changed its rules, listing by listing. */
export function compareRules(
  listings: readonly Listing[],
  saved: HouseRules,
  draft: HouseRules,
): RulesEffectResult {
  const read = listings.map((listing) => {
    // A price is odd compared with others of its kind.
    const others = listings.filter(
      (one) => one.categoryId === listing.categoryId && one.id !== listing.id,
    );
    return {
      listing,
      before: hintsFor(listing, saved, others),
      after: hintsFor(listing, draft, others),
    };
  });
  return {
    serious: read.filter(({ after }) => after.some((one) => one.isSerious))
      .length,
    newlyFound: read.flatMap(({ listing, before, after }) =>
      changed(listing, without(after, before)),
    ),
    noLongerFound: read.flatMap(({ listing, before, after }) =>
      changed(listing, without(before, after)),
    ),
  };
}

const changed = (
  listing: Listing,
  hints: readonly PolicyHint[],
): readonly ChangedListing[] => (hints.length ? [{ listing, hints }] : []);

/** The same finding counts as new when it became serious. */
const without = (
  hints: readonly PolicyHint[],
  others: readonly PolicyHint[],
): readonly PolicyHint[] =>
  hints.filter(
    (hint) =>
      !others.some(
        (one) => one.id === hint.id && one.isSerious === hint.isSerious,
      ),
  );
