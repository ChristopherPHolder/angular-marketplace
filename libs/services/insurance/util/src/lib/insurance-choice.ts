import { COVERS, Cover, INSURED_KINDS, InsuredKind } from './covers';
import { CoverPrice, InsuredThing, coverPrices } from './premium';

/** What somebody wants to insure, and how well. */
export interface InsuranceChoice extends InsuredThing {
  /** The name of a cover. */
  readonly cover: string;
}

/** Nobody insures a pencil, and a castle needs a visit first. */
export const WORTHS = { from: 100, to: 2_000_000 } as const;

const USUAL = COVERS[1];

/** The one an address or a request names. The one in the middle otherwise. */
export function coverNamed(name: string | undefined): Cover {
  return COVERS.find((cover) => cover.name === name) ?? USUAL;
}

export function insuredKind(text: string | undefined): InsuredKind {
  return INSURED_KINDS.find(({ value }) => value === text)?.value ?? 'device';
}

/** What the chosen cover costs. */
export function priceOfCover(choice: InsuranceChoice): CoverPrice {
  const [price] = coverPrices(choice, [coverNamed(choice.cover)]);
  return price;
}

/** What is probably meant by something with these questions about it. */
export function kindOfThing(
  attributes: Readonly<Record<string, unknown>>,
  price: number,
): InsuredKind {
  const has = (...names: readonly string[]) =>
    names.some((name) => name in attributes);
  if (has('mileage', 'operating-hours', 'power', 'engine')) return 'vehicle';
  if (has('rooms', 'living-area', 'floor')) return 'home';
  return price > 2000 ? 'valuable' : 'device';
}
