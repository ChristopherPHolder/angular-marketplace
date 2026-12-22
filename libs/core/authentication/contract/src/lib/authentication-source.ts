import { Credentials } from '@marketplace/core/authentication/util';

/** Somebody the identity provider vouches for. Stays on our server. */
export interface AuthenticatedPerson {
  readonly id: string;
  readonly name: string;
  /**
   * What the provider wants back to end or renew this, such as a refresh token.
   * Never sent to a browser.
   */
  readonly secret?: string;
}

/** Whatever knows who people are: our own accounts, or an identity provider. */
export interface AuthenticationSource {
  /** `undefined` when they don't match, without saying which one was wrong. */
  signIn(credentials: Credentials): Promise<AuthenticatedPerson | undefined>;
  /** Whether it's still them, before something sensitive. */
  confirm(personId: string, password: string): Promise<boolean>;
  signOut(person: AuthenticatedPerson): Promise<void>;
}
