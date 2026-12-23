import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Requisition } from '@marketplace/entities/requisition/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type RequisitionRecord = Omit<
  Requisition,
  'requesterName' | 'companyName' | 'listingName' | 'approverName' | 'total'
>;

/** Requisitions on the first day, the same ones every time the server starts. */
export function makeRequisitions(
  demo: DemoStart,
  chance: Chance,
): readonly RequisitionRecord[] {
  const { companies, employees } = demo.world.company;
  const { listings } = demo.world;
  return count(90, (number) => {
    const company = companies[number % companies.length];
    const listing = listings[(number * 5) % listings.length];
    const status = chance.weighted({
      draft: 2,
      waiting: 4,
      approved: 3,
      rejected: 1,
      ordered: 4,
      cancelled: 1,
    });
    const isDecided =
      status === 'approved' || status === 'ordered' || status === 'rejected';
    return {
      id: `demo:${number}`,
      title: listing.title,
      requesterId: company.memberIds[number % company.memberIds.length],
      companyId: company.id,
      listingId: listing.id,
      status,
      quantity: chance.between(1, 8),
      unitPrice: listing.price,
      reason: chance.happens(0.6)
        ? chance.pick([
            'The old one broke.',
            'We have new people.',
            'For the second room.',
          ])
        : undefined,
      approverId: isDecided
        ? employees[number % employees.length].id
        : undefined,
      answer: status === 'rejected' ? 'Not before next quarter.' : undefined,
      neededBy: demo.at(chance.between(3, 60)),
      createdAt: demo.at(-chance.mostlyLow(0.5, 60)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
