import { AttributeValues, wordsIn } from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';

/** Something somebody owns and buys for: a bike, a printer, a garden. */
export interface Thing {
  readonly id: string;
  /** One of the market's `things`. */
  readonly kind: string;
  /** What they call it. Empty is fine. */
  readonly name: string;
  readonly says: AttributeValues;
}

/** What they call it, or else the first few facts about it: "Norvik Trail 2019". */
export function nameOf({ name, says }: Thing, kind?: ListingType): string {
  if (name) return name;
  const facts = (kind?.attributes ?? []).flatMap((attribute) =>
    wordsIn(says[attribute.name]).slice(0, 1),
  );
  return facts.slice(0, 3).join(' ') || (kind?.label ?? '');
}

/** Leaves out whatever isn't a thing, such as one of an older version. */
export function readThings(stored: unknown): readonly Thing[] {
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (one): one is Thing =>
      typeof one?.id === 'string' &&
      typeof one.kind === 'string' &&
      typeof one.name === 'string' &&
      typeof one.says === 'object' &&
      one.says !== null,
  );
}
