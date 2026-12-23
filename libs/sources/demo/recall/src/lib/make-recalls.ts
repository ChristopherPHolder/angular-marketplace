import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Recall } from '@marketplace/entities/recall/model';

/** Without what is worked out each time: names that follow from the rest. */
export type RecallRecord = Omit<Recall, 'itemName' | 'ownerName'>;

const CASES = [
  [
    'Handle can come loose',
    'A screw was not tightened.',
    'serious',
    'repair',
    'open',
  ],
  [
    'Cable can overheat',
    'The plug can get hot.',
    'dangerous',
    'refund',
    'open',
  ],
  ['Sharp edge', 'An edge was not ground.', 'low', 'replace', 'done'],
  ['Wrong label', 'The washing temperature is wrong.', 'low', 'refund', 'done'],
  [
    'Battery can swell',
    'One batch of cells is faulty.',
    'dangerous',
    'replace',
    'open',
  ],
  ['Leg can break', 'The wood has a crack.', 'serious', 'replace', 'draft'],
  ['Paint comes off', 'The primer was left out.', 'low', 'repair', 'cancelled'],
  [
    'Clip does not hold',
    'The spring is too weak.',
    'serious',
    'repair',
    'done',
  ],
] as const;

/** Recalls on the first day, the same ones every time the server starts. */
export function makeRecalls(
  demo: DemoStart,
  chance: Chance,
): readonly RecallRecord[] {
  const { items, employees } = demo.world.company;
  return CASES.map(([title, reason, risk, remedy, status], index) => {
    const sold = chance.between(20, 400);
    return {
      id: `demo:${index + 1}`,
      number: `R-${401 + index}`,
      title,
      itemId: items[(index * 11) % items.length].id,
      status,
      risk,
      remedy,
      reason,
      instructions: 'Stop using it and bring it to any of our stores.',
      batches: [`B-26-${String((index % 12) + 1).padStart(2, '0')}`],
      sold,
      returned:
        status === 'done'
          ? sold - chance.between(0, 8)
          : status === 'open'
            ? chance.between(0, 15)
            : 0,
      ownerId: employees[index % employees.length].id,
      startedAt:
        status === 'open' || status === 'done'
          ? demo.at(-chance.between(3, 200))
          : undefined,
    };
  });
}
