import type { Book } from '@marketplace/sources/made-up/stand-in';

import { Image } from './formats';

/** Somebody with an account in the shop. */
export interface Customer {
  readonly id: string;
  readonly status: string;
  readonly full_name: string;
  readonly email: string;
  readonly phone: string | null;
  readonly avatar: Image | null;
  readonly role: string;
  readonly city: string | null;
  readonly locale: string;
  readonly note: string | null;
  readonly verified_email: boolean;
  readonly orders_count: number;
  readonly created_at: string;
  readonly last_login_at: string | null;
}

/** What can be said about one. The rest is up to them. */
export type CustomerInput = Omit<
  Customer,
  'id' | 'verified_email' | 'orders_count' | 'created_at' | 'last_login_at'
>;

/** What is there on the first day. */
export function firstCustomers({
  world,
  chance,
  at,
}: Book): readonly Customer[] {
  return world.people.map((person, index) => {
    return {
      id: `cus_${index + 1}`,
      status: chance.weighted({ ACTIVE: 9, INVITED: 1 }),
      full_name: person.name,
      email: person.email,
      phone: chance.happens(0.6)
        ? chance.pick(['+00 555 0101', '+00 555 0144'])
        : null,
      avatar: null,
      role: person.role.toUpperCase(),
      city: person.city.name,
      locale: chance.pick(['en', 'de', 'es']),
      note: null,
      verified_email: chance.happens(0.6),
      orders_count: chance.between(0, 40),
      created_at: at(-chance.mostlyLow(0, 1500)),
      last_login_at: chance.happens(0.6) ? at(-chance.mostlyLow(0, 30)) : null,
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newCustomer(
  input: CustomerInput,
  id: string,
  { at }: Book,
): Customer {
  return {
    verified_email: false,
    orders_count: 0,
    created_at: at(0),
    last_login_at: null,
    ...input,
    id,
  };
}
