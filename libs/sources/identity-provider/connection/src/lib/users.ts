import type { Book } from '@marketplace/sources/made-up/stand-in';

import { ownNumber } from '@marketplace/sources/made-up/stand-in';

/** Somebody with an account there. */
export interface Account {
  readonly id: string;
  readonly status: string;
  readonly displayName: string;
  readonly userName: string;
  readonly phoneNumber: string | null;
  readonly photo: string | null;
  readonly userType: string;
  readonly locality: string | null;
  readonly preferredLanguage: string;
  readonly bio: string | null;
  readonly emailVerified: boolean;
  readonly created: string;
  readonly lastLogin: string | null;
}

/** What can be said about one. The rest is up to them. */
export type AccountInput = Omit<
  Account,
  'id' | 'emailVerified' | 'created' | 'lastLogin'
>;

const TYPES = {
  member: 'CUSTOMER',
  seller: 'PARTNER',
  staff: 'EMPLOYEE',
} as const;
/** What is there on the first day. */
export function firstUsers({ world, chance, at }: Book): readonly Account[] {
  return world.people.map((person, index) => {
    return {
      id: ownNumber(person.id),
      status:
        index < 3
          ? 'ACTIVE'
          : chance.weighted({ ACTIVE: 12, STAGED: 1, SUSPENDED: 1 }),
      displayName: person.name,
      userName: person.email,
      phoneNumber: chance.happens(0.6)
        ? chance.pick(['+00 555 0101', '+00 555 0144'])
        : null,
      photo: null,
      userType: TYPES[person.role],
      locality: person.city.name,
      preferredLanguage: 'en',
      bio: chance.happens(0.6)
        ? chance.pick([
            'Collects old maps and answers within a day.',
            'Looking for things that last.',
            'Weekend tinkerer with too many projects.',
          ])
        : null,
      emailVerified: index < 3 || chance.happens(0.8),
      created: at(-chance.mostlyLow(0, 1500)),
      lastLogin: chance.happens(0.6) ? at(-chance.mostlyLow(0, 30)) : null,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newAccount(
  input: AccountInput,
  id: string,
  { at }: Book,
): Account {
  return {
    emailVerified: false,
    created: at(0),
    lastLogin: null,
    ...input,
    id,
  };
}
