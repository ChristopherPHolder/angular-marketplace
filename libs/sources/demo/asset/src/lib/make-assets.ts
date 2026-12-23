import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_ASSETS } from '@marketplace/sources/made-up/world';
import type { Asset } from '@marketplace/entities/asset/model';

/** Without what is worked out each time: names that follow from the rest. */
export type AssetRecord = Omit<Asset, 'storeName'>;

/** Things to lend on the first day, the same ones every time the server starts. */
export function makeAssets(
  demo: DemoStart,
  chance: Chance,
): readonly AssetRecord[] {
  return count(72, (number) => {
    const thing = WORLD_ASSETS[(number - 1) % WORLD_ASSETS.length];
    const dayRate = chance.between(5, 40);
    return {
      id: `demo:${number}`,
      name:
        number <= WORLD_ASSETS.length
          ? thing.name
          : `${thing.name} ${Math.ceil(number / WORLD_ASSETS.length)}`,
      tag: `AS-${100 + number}`,
      status: chance.weighted({ available: 6, out: 3, workshop: 1 }),
      kind: chance.pick(['tool', 'transport', 'event', 'home'] as const),
      storeId: chance.pick(demo.world.company.stores).id,
      dayRate: demo.money(dayRate),
      deposit: demo.money(dayRate * 5),
      condition: chance.weighted({ new: 2, good: 6, worn: 1 }),
      serviceDueAt: chance.happens(0.6)
        ? demo.at(chance.between(-10, 200))
        : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
