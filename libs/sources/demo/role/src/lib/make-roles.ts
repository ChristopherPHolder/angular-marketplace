import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Role } from '@marketplace/entities/role/model';

/** Without what is worked out each time: names that follow from the rest. */
export type RoleRecord = Omit<Role, 'ownerName'>;

/** Roles on the first day, the same ones every time the server starts. */
export function makeRoles(
  demo: DemoStart,
  chance: Chance,
): readonly RoleRecord[] {
  return count(60, (number) => {
    const name = chance.pick([
      'Counter staff',
      'Buyer',
      'Moderator',
      'Bookkeeper',
      'Store lead',
    ]);
    const { employees } = demo.world.company;
    return {
      id: `demo:${number}`,
      name: `${name} ${number}`,
      status: chance.weighted({ draft: 1, active: 8, retired: 1 }),
      description: chance.happens(0.5) ? 'Given by the team lead.' : undefined,
      permissions: [
        'selling.orders.view',
        'selling.orders.manage',
        'operations.reported.view',
      ].slice(0, chance.between(1, 3)),
      memberIds: employees
        .slice(number % employees.length, (number % employees.length) + 3)
        .map(({ id }) => id),
      ownerId: chance.pick(demo.world.company.employees).id,
      sensitive: chance.happens(0.2),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
