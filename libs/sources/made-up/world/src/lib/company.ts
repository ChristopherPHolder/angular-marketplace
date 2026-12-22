import { Chance } from './chance';
import { WorldItem, makeItems } from './company-goods';
import { WorldStore, makeStores } from './company-stores';
import type { World, WorldPerson } from './world';

/** The company behind the shop: who works there, where, and what they look after. */
export interface CompanyWorld {
  /** Everybody with the role `staff`. */
  readonly employees: readonly WorldPerson[];
  readonly items: readonly WorldItem[];
  readonly stores: readonly WorldStore[];
  nameOf(kind: CompanyKind, id: string): string | undefined;
}
const KINDS = ['item', 'store'] as const;
export type CompanyKind = (typeof KINDS)[number];

export const isCompanyKind = (kind: string): kind is CompanyKind =>
  (KINDS as readonly string[]).includes(kind);

/** What everything in here is made from. */
export interface MakeCompany {
  readonly world: Pick<World, 'language' | 'people' | 'listings'>;
  readonly employees: readonly WorldPerson[];
  count<T>(length: number, make: (number: number) => T): readonly T[];
}

/** @param market its name, so the same market always gets the same */
export function makeCompany(
  world: MakeCompany['world'],
  market: string,
): CompanyWorld {
  const employees = world.people.filter(({ role }) => role === 'staff');
  const make: MakeCompany = {
    world,
    employees,
    count: (length, one) =>
      Array.from({ length }, (_, index) => one(index + 1)),
  };
  const items = makeItems(make, new Chance(`${market}/company/items`));
  const stores = makeStores(make);
  const names: Readonly<Record<CompanyKind, ReadonlyMap<string, string>>> = {
    item: named(items),
    store: named(stores),
  };
  return {
    employees,
    items,
    stores,
    nameOf: (kind, id) => names[kind].get(id),
  };
}

const named = (
  things: readonly { readonly id: string; readonly name: string }[],
) => new Map(things.map(({ id, name }) => [id, name]));
