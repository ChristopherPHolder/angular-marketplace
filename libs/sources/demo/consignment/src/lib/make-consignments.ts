import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Consignment } from '@marketplace/entities/consignment/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ConsignmentRecord = Omit<Consignment, 'consignorName'>;

const THINGS = [
  ['Station clock', 'It runs. One glass has a small chip.'],
  ['Six oak chairs', 'Sturdy, with new seats.'],
  ['Map of the coast', 'Framed, a little yellow at the edges.'],
  ['Box of tin toys', 'Most of them still wind up.'],
  ['Writing desk', 'All drawers open. One key is missing.'],
] as const;

/** Consignments on the first day, the same ones every time the server starts. */
export function makeConsignments(
  demo: DemoStart,
  chance: Chance,
): readonly ConsignmentRecord[] {
  return count(80, (number) => {
    const [title, description] = chance.pick(THINGS);
    const estimate = chance.between(60, 3_000);
    return {
      id: `demo:${number}`,
      status: chance.weighted({
        offered: 3,
        accepted: 2,
        listed: 3,
        sold: 3,
        declined: 1,
        returned: 1,
      }),
      title,
      description,
      consignorId: demo.world.somebody(chance).id,
      estimate: demo.money(estimate),
      reserve: chance.happens(0.5)
        ? demo.money(Math.round(estimate * 0.7))
        : undefined,
      commission: chance.between(10, 20),
      pieces: chance.between(1, 6),
      receivedAt: demo.at(-chance.between(1, 60)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
