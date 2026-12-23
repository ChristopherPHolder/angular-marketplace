import type { AuthenticationSource } from '@marketplace/core/authentication/contract';
import type { Credentials } from '@marketplace/core/authentication/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { DemoConnection } from '@marketplace/sources/demo/connection';
import { createDemoUserSource } from '@marketplace/sources/demo/user';
import { DemoAccounts } from './demo-accounts';
import { DemoCompanies } from './demo-companies';
import { DemoPerson, EVERYBODY_WITH_A_PART, demoPerson } from './demo-people';

/** What the sign-in page suggests. Any other works as well: there is nothing to protect. */
export const DEMO_PASSWORD = 'demo';

/** Knows more than an identity provider: what the three of them may do here. */
export interface DemoAuthenticationSource extends AuthenticationSource {
  signIn(credentials: Credentials): Promise<DemoPerson | undefined>;
  find(personId: string): Promise<DemoPerson | undefined>;
  readonly accounts: DemoAccounts;
  readonly companies: DemoCompanies;
}

/** Who the admin of a market that isn't a demo acts as. */
const ADMIN = 'demo:3';

/**
 * The accounts of the demo. While it is open it lets anybody in who exists in
 * it: never with real people. Closed, only accounts with a password get in.
 */
export function createDemoAuthenticationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DemoAuthenticationSource {
  const { world, now } = connection.market(market);
  const users = createDemoUserSource(market, connection);
  const { storage, signIn: how } = connection;
  const admin = !how.isOpen && how.admin ? adminFrom(how.admin) : undefined;
  const accounts = new DemoAccounts(
    {
      byEmail(email) {
        const known = EVERYBODY_WITH_A_PART.find((one) => one.email === email);
        if (known) return known;
        const other = world.people.find((one) => one.email === email);
        return other && buyer(other);
      },
      add: async ({ name, email }) =>
        buyer({
          ...(await users.create({
            name,
            email,
            role: 'member',
            language: market.language,
          })),
          email,
        }),
    },
    now,
    {
      saved: {
        people: storage.records(`accounts/${market.market}`),
        passwords: storage.records(`passwords/${market.market}`),
      },
      isOpen: how.isOpen,
      admin,
      sendCode: how.sendCode,
    },
  );
  const find = (id: string): DemoPerson | undefined => {
    const own = accounts.byId(id);
    if (own) return own;
    const other = world.people.find((one) => one.id === id);
    const known = demoPerson(id) ?? (other && buyer(other));
    // Everybody who tries the demo is one of the same few people.
    return known && { ...known, isShared: true };
  };
  const companies = new DemoCompanies({
    saved: storage.records(`teams/${market.market}`),
    sellers: world.sellers,
    permissions: demoPerson('demo:2')?.permissions ?? [],
    byId: find,
    byEmail: (email) => accounts.find(email),
    now,
  });

  return {
    accounts,
    companies,
    async find(personId) {
      const person = find(personId);
      return person && companies.atWork(person);
    },
    async signIn({ email, password }) {
      const person = accounts.find(email.trim().toLowerCase());
      return person && (await accounts.isPassword(person.id, password))
        ? companies.atWork(person)
        : undefined;
    },
    confirm: async (personId, password) =>
      Boolean(find(personId)) && accounts.isPassword(personId, password),
    // Nothing is open anywhere else, so there is nothing to end.
    signOut: async () => undefined,
  };
}

/** The staff account of the demo, with somebody's own address and password. */
function adminFrom({ email, password }: { email: string; password: string }) {
  const staff = demoPerson(ADMIN);
  const person = staff && {
    ...staff,
    name: 'Administrator',
    email: email.trim().toLowerCase(),
  };
  return person && { person, password };
}

/** Whoever has no part in the demo can still buy something. */
function buyer({
  id,
  name,
  email,
}: Pick<DemoPerson, 'id' | 'name' | 'email'>): DemoPerson {
  return { id, name, email, role: 'buyer', permissions: [] };
}
