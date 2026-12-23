import type { Money } from '@marketplace/toolkit/money';
import { Chance } from './chance';
import {
  WorldItem,
  WorldPurchaseOrder,
  WorldSupplier,
  makeItems,
  makePurchaseOrders,
  makeSuppliers,
} from './company-goods';
import { COMPANIES } from './company-names';
import { WorldStore, makeStores } from './company-stores';
import { WorldPlace, WorldStock, makeWarehouse } from './company-warehouse';
import type { World, WorldPerson } from './world';

/** A company we have something to do with. */
export interface WorldCompany {
  readonly id: string;
  readonly name: string;
  readonly industry: (typeof COMPANIES)[number][1];
  readonly status: 'prospect' | 'active' | 'paused' | 'ended';
  /** The first one speaks for them. */
  readonly memberIds: readonly string[];
  /** Who looks after them here. */
  readonly managerId: string;
}

/** The company behind the shop: who works there, what it keeps and who it deals with. */
export interface CompanyWorld {
  /** Everybody with the role `staff`. */
  readonly employees: readonly WorldPerson[];
  readonly companies: readonly WorldCompany[];
  readonly suppliers: readonly WorldSupplier[];
  readonly items: readonly WorldItem[];
  readonly purchaseOrders: readonly WorldPurchaseOrder[];
  readonly stores: readonly WorldStore[];
  readonly places: readonly WorldPlace[];
  readonly stock: readonly WorldStock[];
  nameOf(kind: CompanyKind, id: string): string | undefined;
}
const KINDS = [
  'company',
  'supplier',
  'item',
  'purchase-order',
  'store',
  'storage-place',
  'stock-item',
] as const;
export type CompanyKind = (typeof KINDS)[number];

export const isCompanyKind = (kind: string): kind is CompanyKind =>
  (KINDS as readonly string[]).includes(kind);

/** What everything in here is made from. */
export interface MakeCompany {
  readonly world: Pick<World, 'language' | 'people' | 'listings'>;
  readonly employees: readonly WorldPerson[];
  money(amount: number): Money;
  count<T>(length: number, make: (number: number) => T): readonly T[];
}

/** @param market its name, so the same market always gets the same */
export function makeCompany(
  world: MakeCompany['world'],
  market: string,
  currency: string,
): CompanyWorld {
  const chanceFor = (what: string) => new Chance(`${market}/company/${what}`);
  const employees = world.people.filter(({ role }) => role === 'staff');
  const make: MakeCompany = {
    world,
    employees,
    money: (amount) => ({ amount: Math.round(amount * 100) / 100, currency }),
    count: (length, one) =>
      Array.from({ length }, (_, index) => one(index + 1)),
  };
  const suppliers = makeSuppliers(make);
  const items = makeItems(make, chanceFor('items'));
  const purchaseOrders = makePurchaseOrders(
    make,
    items,
    chanceFor('purchase-orders'),
  );
  const { places, stock } = makeWarehouse(
    make,
    items,
    purchaseOrders,
    chanceFor('stock'),
  );
  const stores = makeStores(make);
  const companies = makeCompanies(make);
  const itemNames = named(items);
  const names: Readonly<Record<CompanyKind, ReadonlyMap<string, string>>> = {
    company: named(companies),
    supplier: named(suppliers),
    item: itemNames,
    'purchase-order': new Map(
      purchaseOrders.map(({ id, number }) => [id, number]),
    ),
    store: named(stores),
    'storage-place': named(places),
    'stock-item': new Map(
      stock.map(({ id, itemId }) => [id, itemNames.get(itemId) ?? itemId]),
    ),
  };
  return {
    employees,
    companies,
    suppliers,
    items,
    purchaseOrders,
    stores,
    places,
    stock,
    nameOf: (kind, id) => names[kind].get(id),
  };
}

const named = (
  things: readonly { readonly id: string; readonly name: string }[],
) => new Map(things.map(({ id, name }) => [id, name]));

/** The first two are the ones people can sign in for. */
function makeCompanies({
  world,
  employees,
  count,
}: MakeCompany): readonly WorldCompany[] {
  const idsOf = (numbers: readonly number[]) =>
    numbers.map((number) => world.people[number - 1].id);
  return count(COMPANIES.length, (number) => {
    const [name, industry] = COMPANIES[number - 1];
    return {
      id: `demo:${number}`,
      name,
      industry,
      status:
        number < 17
          ? 'active'
          : number < 20
            ? 'prospect'
            : number < 22
              ? 'paused'
              : 'ended',
      memberIds: idsOf(
        number === 1
          ? [4, 1, 64]
          : number === 2
            ? [78, 79, 80]
            : [number + 4, number + 28],
      ),
      managerId: employees[number % employees.length].id,
    };
  });
}
