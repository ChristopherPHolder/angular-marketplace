import { COVERS, Cover, EXCESSES, INSURED_KINDS, InsuredKind } from './covers';

export interface InsuredThing {
  readonly kind: InsuredKind;
  readonly worth: number;
  /** In the last three years. */
  readonly claims: number;
  /** What somebody pays themselves each time. */
  readonly excess: number;
}

/** What a cover would cost. An example, never an offer. */
export interface CoverPrice {
  readonly cover: Cover;
  readonly monthly: number;
  readonly yearly: number;
}

/** In percent, for each claim. */
const MORE_PER_CLAIM = 15;
const CLAIMS_THAT_COUNT = 5;
/** Below this, writing the letter costs more. */
const LEAST_A_YEAR = 24;

/**
 * What each cover costs for a thing, from little to everything:
 * its worth × the rate of its kind × what the cover includes, more for every
 * claim, and less for who pays the small things themselves.
 */
export function coverPrices(
  { kind, worth, claims, excess }: InsuredThing,
  covers: readonly Cover[] = COVERS,
): readonly CoverPrice[] {
  const rate = INSURED_KINDS.find(({ value }) => value === kind)?.rate ?? 0;
  const forClaims = Math.min(claims, CLAIMS_THAT_COUNT) * MORE_PER_CLAIM;
  const comfort =
    worth *
    (rate / 100) *
    (1 + forClaims / 100) *
    (1 - discountFor(excess) / 100);
  return covers.map((cover) => {
    const monthly = toCents(Math.max(LEAST_A_YEAR, comfort * cover.share) / 12);
    // Twelve times what people pay a month, so both numbers agree.
    return { cover, monthly, yearly: toCents(monthly * 12) };
  });
}

/** The one of the largest step that is reached. */
function discountFor(excess: number): number {
  return EXCESSES.findLast(({ amount }) => excess >= amount)?.discount ?? 0;
}

const toCents = (amount: number) => Math.round(amount * 100) / 100;
