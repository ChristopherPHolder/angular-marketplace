import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, drawLogo } from '@marketplace/sources/made-up/world';
import type { Company } from '@marketplace/entities/company/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CompanyRecord = Omit<
  Company,
  'contactName' | 'managerName' | 'addressName'
>;

const NOTES = [
  'Wants a stand near the entrance.',
  'Visit once a quarter.',
  'Call before noon.',
  'They pay for all their schools together.',
];

/** Companies on the first day, the same ones every time the server starts. */
export function makeCompanies(
  demo: DemoStart,
  chance: Chance,
): readonly CompanyRecord[] {
  const { companies } = demo.world.company;
  return companies.map(
    ({ id, name, industry, status, memberIds, managerId }, index) => {
      const [contactId] = memberIds;
      const contact =
        demo.world.people.find((person) => person.id === contactId) ??
        demo.world.people[0];
      return {
        id,
        name,
        industry,
        status,
        memberIds,
        number: `K-${301 + index}`,
        taxNumber: `XX 204 118 ${String(index + 1).padStart(2, '0')}`,
        logo: drawLogo(name, (index * 67) % 360),
        contactId,
        managerId: status === 'prospect' ? undefined : managerId,
        addressId: contact.addressId,
        city: contact.city.name,
        note: index % 3 === 0 ? chance.pick(NOTES) : undefined,
        since: demo.at(
          status === 'prospect'
            ? -chance.between(2, 40)
            : -chance.between(60, 1_500),
        ),
      };
    },
  );
}
