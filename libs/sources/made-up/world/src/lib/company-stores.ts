import type { MakeCompany } from './company';
import { CITIES, City, streetName } from './made-up-names';

export interface WorldStore {
  readonly id: string;
  readonly name: string;
  readonly status: 'planned' | 'open' | 'on-a-break' | 'closed';
  readonly city: City;
  readonly street: string;
  readonly managerId: string;
}

/** So many stores are open. One of each other kind comes after them. */
export const OPEN_STORES = 5;

export function makeStores({
  world,
  employees,
  count,
}: MakeCompany): readonly WorldStore[] {
  return count(CITIES.length, (number) => {
    const city = CITIES[number - 1];
    const others = ['planned', 'on-a-break', 'closed'] as const;
    return {
      id: `demo:${number}`,
      name: city.name,
      status: number <= OPEN_STORES ? 'open' : others[number - OPEN_STORES - 1],
      city,
      street: streetName(number * 3, world.language),
      managerId: employees[(number + 3) % employees.length].id,
    };
  });
}
