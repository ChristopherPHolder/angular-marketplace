import type { Role } from '@marketplace/entities/role/model';

/**
 * Believable roles, the same every time. Say only what the test is about:
 * `roleMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const roleMother = {
  build: (changes: Partial<Role> = {}): Role => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Role> = {}): readonly Role[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

const someOf = (all: readonly string[], n: number) =>
  all.filter((_, index) => (index + n) % 2 === 0);

function create(n: number): Role {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'draft', 'retired'] as const, n),
    name: numbered(['Counter staff', 'Buyer', 'Moderator'], n),
    description:
      n % 4 === 3
        ? undefined
        : pick(['Sells and takes back.', 'Orders from suppliers.'], n),
    permissions: someOf(
      [
        'selling.orders.view',
        'selling.orders.manage',
        'operations.reported.view',
      ],
      n,
    ),
    memberIds: Array.from({ length: 3 }, (_, index) => `demo:${n + index + 1}`),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    sensitive: n % 3 === 0,
  };
}
