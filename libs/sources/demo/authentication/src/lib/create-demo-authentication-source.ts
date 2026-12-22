import type { AuthenticationSource } from '@marketplace/core/authentication/contract';
import type { Credentials } from '@marketplace/core/authentication/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { DemoConnection } from '@marketplace/sources/demo/connection';
import { DEMO_PEOPLE, DemoPerson, demoPerson } from './demo-people';

/** What the sign-in page suggests. Any other works as well: there is nothing to protect. */
export const DEMO_PASSWORD = 'demo';

/** Knows more than an identity provider: what the three of them may do here. */
export interface DemoAuthenticationSource extends AuthenticationSource {
  signIn(credentials: Credentials): Promise<DemoPerson | undefined>;
}

/** Lets anybody in who exists in the demo. Never use it with real people. */
export function createDemoAuthenticationSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DemoAuthenticationSource {
  const { people } = connection.market(market).world;
  return {
    async signIn({ email, password }) {
      const wanted = email.trim().toLowerCase();
      if (!password) return undefined;
      const known = DEMO_PEOPLE.find((one) => one.email === wanted);
      if (known) return known;
      const other = people.find((one) => one.email === wanted);
      return (
        other && {
          id: other.id,
          name: other.name,
          email: other.email,
          role: 'buyer',
          permissions: [],
        }
      );
    },
    confirm: async (personId, password) =>
      password !== '' &&
      Boolean(demoPerson(personId) ?? people.find(({ id }) => id === personId)),
    // Nothing is open anywhere else, so there is nothing to end.
    signOut: async () => undefined,
  };
}
