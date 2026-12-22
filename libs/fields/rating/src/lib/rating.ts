import { AttributeDefinition } from '@marketplace/core/catalog/util';

export interface RatingValue {
  /** The number of stars, on average. */
  readonly value: number;
  /** How many people rated. */
  readonly count?: number;
}

/** What the stars mean when the market didn't say so, from bad to good. */
const STAR_NAMES = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/** The market's names for the stars, from bad to good. There are as many stars as names. */
export function starNames({
  options,
}: Pick<AttributeDefinition, 'options'>): readonly string[] {
  return options?.length ? options : STAR_NAMES;
}

export function readRating(value: unknown): RatingValue | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: stars, count } = parts as Record<string, unknown>;
  if (typeof stars !== 'number' || !(stars >= 0 && stars <= 10)) {
    return undefined;
  }
  return typeof count === 'number' && count >= 0
    ? { value: stars, count }
    : { value: stars };
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}
