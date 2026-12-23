import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Document } from '@marketplace/entities/document/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type DocumentRecord = Omit<Document, 'ownerName' | 'aboutName'>;

const KINDS = [
  [
    'contract',
    ['Rental contract', 'Care of the machines', 'Stand at the fair'],
    'Prices are fixed for a year.',
    'Both sides can end this with three months’ notice. Whoever is late pays one percent a day.',
  ],
  [
    'policy',
    [
      'How we treat data',
      'Gifts and invitations',
      'Working from home',
      'Speaking up',
      'Travelling for work',
    ],
    'Everybody reads this once a year.',
    'Keep what you know about customers to yourself. Ask when you aren’t sure.',
  ],
  [
    'handbook',
    [
      'How we handle returns',
      'Opening a store in the morning',
      'When somebody is hurt',
      'Packing fragile things',
      'Counting a shelf',
      'Closing a till',
    ],
    'Step by step, for the first time you do it.',
    'Read it once before you start. Ask somebody to watch you the first time.',
  ],
  [
    'certificate',
    ['Certificate of conformity', 'Safety test', 'Material test'],
    'Tested by an outside laboratory.',
    undefined,
  ],
  [
    'record',
    ['Record of processing', 'Accident report', 'Waste report', 'Visitor list'],
    'We have to be able to show this.',
    undefined,
  ],
  [
    'report',
    ['Our year', 'What we throw away', 'Where our goods come from'],
    'What we did, in numbers.',
    'We repaired more than we sold for the first time. The rest is in the file.',
  ],
] as const;

/** Documents on the first day, the same ones every time the server starts. */
export function makeDocuments(
  demo: DemoStart,
  chance: Chance,
): readonly DocumentRecord[] {
  const { companies, items, employees } = demo.world.company;
  return count(120, (number) => {
    const [kind, titles, summary, text] = KINDS[(number - 1) % KINDS.length];
    const round = Math.floor((number - 1) / KINDS.length);
    const company = companies[round % companies.length];
    const item = items[(round * 7) % items.length];
    const about: Pick<Document, 'aboutKind' | 'aboutId'> =
      kind === 'contract'
        ? { aboutKind: 'company', aboutId: company.id }
        : kind === 'certificate'
          ? { aboutKind: 'item', aboutId: item.id }
          : {};
    const status = chance.weighted({
      final: 11,
      draft: 2,
      review: 2,
      expired: 2,
      archived: 3,
      deleted: 1,
    });
    const isOver =
      status === 'expired' || status === 'archived' || status === 'deleted';
    const started = isOver
      ? -chance.between(500, 900)
      : -chance.between(20, 320);
    const visibility =
      kind === 'report' || kind === 'certificate'
        ? chance.weighted({
            everyone: 5,
            'signed-in': 2,
            company: 2,
            certain: 1,
          })
        : kind === 'policy' || kind === 'handbook'
          ? 'company'
          : 'certain';
    const hasEnd = kind === 'contract' || kind === 'certificate';
    return {
      ...about,
      id: `demo:${number}`,
      number: `D-${2_000 + number}`,
      kind,
      status,
      visibility,
      title:
        round < titles.length
          ? titles[round]
          : `${titles[round % titles.length]} ${Math.floor(round / titles.length) + 1}`,
      summary,
      text,
      fileName:
        hasEnd || kind === 'record' || kind === 'report'
          ? `${kind}-${2_000 + number}.pdf`
          : undefined,
      ownerId: employees[round % employees.length].id,
      version: chance.between(1, 5),
      amount:
        kind === 'contract'
          ? demo.money(chance.between(4, 90) * 250)
          : undefined,
      startsAt: demo.at(started),
      endsAt: hasEnd
        ? demo.at(isOver ? -chance.between(1, 90) : chance.between(5, 400))
        : undefined,
      keepUntil:
        kind === 'handbook' || kind === 'policy'
          ? undefined
          : demo.at(
              status === 'deleted' || (isOver && chance.happens(0.4))
                ? -chance.between(1, 60)
                : chance.between(300, 2_500),
            ),
      confirmedByIds:
        kind === 'policy' && status === 'final'
          ? chance.some(employees, 9).map(({ id }) => id)
          : [],
      updatedAt: demo.at(-chance.mostlyLow(1, 200)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
