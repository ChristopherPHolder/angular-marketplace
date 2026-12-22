import type { Chance } from './chance';
import type { MakeCompany } from './company';
import { BRANDS } from './made-up-names';
import type { WorldListing } from './world';

export interface WorldItem {
  readonly id: string;
  readonly name: string;
  readonly number: string;
  readonly barcode: string;
  readonly brand: string;
  /** What it looks like and costs in the shop. */
  readonly listing: WorldListing;
}

/** What the market sells, as the people who describe it know it. */
export function makeItems(
  { world }: MakeCompany,
  chance: Chance,
): readonly WorldItem[] {
  const things = world.listings.filter(({ goods }) => goods.nature === 'thing');
  const sold = (things.length ? things : world.listings).slice(0, ITEMS);
  const taken = new Map<string, number>();
  return sold.map((listing, index): WorldItem => {
    const times = (taken.get(listing.title) ?? 0) + 1;
    taken.set(listing.title, times);
    return {
      id: `demo:${index + 1}`,
      name: times > 1 ? `${listing.title} (${times})` : listing.title,
      number: `N-${1_001 + index}`,
      barcode: barcodeOf(index + 1),
      brand: chance.pick(BRANDS),
      listing,
    };
  });
}
const ITEMS = 90;

/** From the numbers shops may use inside their own walls, so it is on nothing real. */
function barcodeOf(number: number): string {
  const digits = `2${String(number).padStart(11, '0')}`;
  const sum = [...digits].reduce(
    (all, digit, index) => all + Number(digit) * (index % 2 ? 3 : 1),
    0,
  );
  return `${digits}${(10 - (sum % 10)) % 10}`;
}
