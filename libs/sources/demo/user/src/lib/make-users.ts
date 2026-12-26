import {
  type DemoStart,
  type SeedRecord,
  recordsOf,
  seedOf,
} from '@marketplace/sources/demo/connection';
import type { Chance, WorldPerson } from '@marketplace/sources/made-up/world';
import type { User } from '@marketplace/entities/user/model';

interface SeedSeller extends SeedRecord {
  readonly userId: string;
  readonly joinedAt: string;
}

/** They come first in any world. After them, those a market brought. */
const MADE_UP_PEOPLE = 80;
const ABOUT = [
  'Collects old maps and answers within a day.',
  'Looking for things that last.',
  'Weekend tinkerer with too many projects.',
  'Moved here last year and still furnishing.',
  'Buys less, but better.',
];

/** People on the first day, the same ones every time the server starts. */
export function makeUsers(demo: DemoStart, chance: Chance): readonly User[] {
  const { people } = demo.world;
  if (seedOf(demo.seeds, 'user') !== 'made-up') return whoIsNeeded(demo);
  return people.map((person, index) =>
    index < MADE_UP_PEOPLE
      ? madeUp(demo, chance, person, index)
      : plain(demo, person),
  );
}

function madeUp(
  demo: DemoStart,
  chance: Chance,
  { id, name, email, role, city }: WorldPerson,
  index: number,
): User {
  return {
    id,
    name,
    email,
    role,
    status:
      index < 3
        ? 'active'
        : chance.weighted({ active: 20, invited: 1, blocked: 1, closed: 1 }),
    phone: chance.happens(0.6) ? `+447700900${100 + index}` : undefined,
    city: city.name,
    language: demo.configuration.language,
    about: chance.happens(0.5) ? chance.pick(ABOUT) : undefined,
    verified: index < 3 || chance.happens(0.6),
    purchases: Math.round(chance.mostlyLow(0, 40)),
    joinedAt: joinedAt(demo, chance, id, index),
    lastSeenAt: demo.at(-chance.mostlyLow(0, 30)),
  };
}

/** Some came for the first thing they bought here, the others long before. */
function joinedAt(
  demo: DemoStart,
  chance: Chance,
  id: string,
  index: number,
): string {
  const longAgo = demo.at(-chance.between(40, 1_500));
  const placed = demo.world.orders
    .filter(({ buyerId }) => buyerId === id)
    .map(({ placedAt }) => placedAt);
  if (index < 3 || !placed.length || !chance.happens(0.4)) return longAgo;
  const [first] = placed.sort();
  return demo.at(-chance.between(8, 20), first);
}

/** Who can be signed in as, whoever sells there, and whoever the market names. */
function whoIsNeeded(demo: DemoStart): readonly User[] {
  const { people, sellers } = demo.world;
  const named = new Map(
    recordsOf<User>(demo.seeds, 'user')?.map((one) => [one.id, one]),
  );
  const selling = new Set(sellers.map(({ userId }) => userId));
  return people
    .filter(({ id }, index) => index < 3 || selling.has(id) || named.has(id))
    .map((person) => named.get(person.id) ?? plain(demo, person));
}

/** Nothing about them is made up. */
function plain(
  demo: DemoStart,
  { id, name, email, role, city }: WorldPerson,
): User {
  const sellers = recordsOf<SeedSeller>(demo.seeds, 'seller');
  return {
    id,
    name,
    email,
    role,
    status: 'active',
    city: city.name,
    language: demo.configuration.language,
    verified: false,
    joinedAt:
      sellers?.find(({ userId }) => userId === id)?.joinedAt ?? demo.at(-40),
  };
}
