import type { Money } from '@marketplace/toolkit/money';
import type { Chance } from './chance';
import type { MakeCompany } from './company';
import { SUPPLIERS } from './company-names';
import { BRANDS, CITIES, City, streetName } from './made-up-names';
import type { WorldListing } from './world';

export interface WorldItem {
  readonly id: string;
  readonly name: string;
  readonly number: string;
  readonly barcode: string;
  readonly brand: string;
  /** What it looks like and costs in the shop. */
  readonly listing: WorldListing;
  readonly cost: Money;
  readonly supplierId: string;
}
export interface WorldSupplier {
  readonly id: string;
  readonly name: string;
  readonly status: 'proposed' | 'approved' | 'paused' | 'blocked';
  readonly city: City;
  readonly street: string;
}
export interface WorldPurchaseOrder {
  readonly id: string;
  readonly number: string;
  readonly supplierId: string;
  readonly status:
    | 'draft'
    | 'waiting'
    | 'approved'
    | 'ordered'
    | 'partly-received'
    | 'received'
    | 'cancelled';
  readonly lines: readonly {
    readonly itemId: string;
    readonly quantity: number;
    readonly received: number;
    readonly price: Money;
  }[];
  readonly total: Money;
  /** Days from now. Before it when it is below zero. */
  readonly created: number;
  readonly expected: number;
}

/** So many suppliers deliver. The others wait, pause or are blocked. */
const DELIVERING = 18;

export function makeSuppliers({
  world,
  count,
}: MakeCompany): readonly WorldSupplier[] {
  return count(SUPPLIERS.length, (number) => ({
    id: `demo:${number}`,
    name: SUPPLIERS[number - 1],
    status:
      number <= DELIVERING
        ? 'approved'
        : number <= 20
          ? 'proposed'
          : number <= 22
            ? 'paused'
            : 'blocked',
    city: CITIES[(number * 3) % CITIES.length],
    street: streetName(number * 5, world.language),
  }));
}

/** What the market sells, as the people who describe it know it. */
export function makeItems(
  { world, money }: MakeCompany,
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
      cost: money(listing.price.amount * (0.4 + chance.next() * 0.25)),
      supplierId: `demo:${(index % DELIVERING) + 1}`,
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

export function makePurchaseOrders(
  { money, count }: MakeCompany,
  items: readonly WorldItem[],
  chance: Chance,
): readonly WorldPurchaseOrder[] {
  return count(80, (number) => {
    const supplierId = `demo:${((number - 1) % DELIVERING) + 1}`;
    const own = items.filter((item) => item.supplierId === supplierId);
    const status = STANDS[(number - 1) % STANDS.length];
    const lines = chance
      .some(own, chance.between(1, 4))
      .map(({ id: itemId, cost }) => {
        const quantity = chance.between(1, 6) * (cost.amount > 2_000 ? 1 : 5);
        const received =
          status === 'received'
            ? quantity
            : status === 'partly-received'
              ? Math.floor(quantity / 2)
              : 0;
        return { itemId, quantity, received, price: cost };
      });
    const created =
      status === 'received' || status === 'cancelled'
        ? -chance.between(25, 300)
        : -chance.between(4, 18);
    return {
      id: `demo:${number}`,
      number: `B-${6_000 + number}`,
      supplierId,
      status,
      lines,
      total: money(
        lines.reduce(
          (sum, { quantity, price }) => sum + quantity * price.amount,
          0,
        ),
      ),
      created,
      expected:
        status === 'received' || status === 'cancelled'
          ? created + 14
          : chance.between(-3, 20),
    };
  });
}
/** Most are done, and there is something in every other state. */
const STANDS = [
  'received',
  'ordered',
  'waiting',
  'received',
  'partly-received',
  'received',
  'draft',
  'ordered',
  'received',
  'approved',
  'received',
  'cancelled',
  'received',
] as const;
