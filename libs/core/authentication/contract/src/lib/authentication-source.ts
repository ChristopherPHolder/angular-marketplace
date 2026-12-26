import type { Effect } from 'effect';
import type { SourceError } from '@marketplace/core/sources/util';
import {
  Company,
  Credentials,
  NewAccount,
} from '@marketplace/core/authentication/util';
import {
  CompanyInvitation,
  CompanyMember,
  CompanyRole,
  CompanyTeam,
} from '@marketplace/core/session/util';

/** Somebody the identity provider vouches for. Stays on our server. */
export interface AuthenticatedPerson {
  readonly id: string;
  readonly name: string;
  /**
   * What the provider wants back to end or renew this, such as a refresh token.
   * Never sent to a browser.
   */
  readonly secret?: string;
  /**
   * Several people sign in as this one, such as in a demo. What one of them
   * does to the account is only true in their own session, so nobody can lock
   * out the others.
   */
  readonly isShared?: boolean;
}

/** Whatever knows who people are: our own accounts, or an identity provider. */
export interface AuthenticationSource {
  /** `undefined` when they don't match, without saying which one was wrong. */
  signIn(
    credentials: Credentials,
  ): Effect.Effect<AuthenticatedPerson | undefined, SourceError>;
  /** Whether it's still them, before something sensitive. */
  confirm(
    personId: string,
    password: string,
  ): Effect.Effect<boolean, SourceError>;
  signOut(person: AuthenticatedPerson): Effect.Effect<void, SourceError>;
  /**
   * Somebody as they are now, also while they aren't here: for what happens in
   * their name. `undefined` once they left. A provider that only knows who signs
   * in has no such thing, and nothing happens in anybody's name.
   */
  find?(
    personId: string,
  ): Effect.Effect<AuthenticatedPerson | undefined, SourceError>;
  /** A provider that does this on pages of its own has none. */
  readonly accounts?: AccountSource;
  /** Only where people act for companies. */
  readonly companies?: CompanySource;
}

/** Opening an account, and getting back into one. */
export interface AccountSource {
  /**
   * Keeps the account closed until a code proves the address. When there is one
   * already it does nothing and doesn't say so, or strangers could find out.
   */
  register(account: NewAccount): Effect.Effect<void, SourceError>;
  /**
   * Sends a code that works once and for a few minutes, if somebody has this
   * address. Only a stand-in that sends nothing gives the code back.
   */
  sendCode(email: string): Effect.Effect<string | undefined, SourceError>;
  /** Opens a new account as well. */
  redeemCode(
    email: string,
    code: string,
  ): Effect.Effect<AuthenticatedPerson | undefined, SourceError>;
  changePassword(
    personId: string,
    password: string,
  ): Effect.Effect<void, SourceError>;
}

export interface CompanySource {
  /** Those somebody may act for. */
  list(
    personId: string,
  ): Effect.Effect<readonly Omit<Company, 'isCurrent'>[], SourceError>;
  /**
   * The same person with what they may do there, or for themselves without a
   * company. `undefined` when that company doesn't know them.
   */
  actFor(
    personId: string,
    companyId: string | undefined,
  ): Effect.Effect<AuthenticatedPerson | undefined, SourceError>;
  /**
   * The market let a new company in. Whoever asked for it runs it from now on.
   * Missing where a provider hears about companies in its own way.
   */
  open?(company: NewCompany): Effect.Effect<void, SourceError>;
  /** Missing where a provider keeps the people of a company on pages of its own. */
  readonly teams?: TeamSource;
}

export interface NewCompany {
  /** Of the seller it is. */
  readonly id: string;
  readonly name: string;
  readonly ownerId: string;
}

/**
 * Who works for a company, and what each of them may do. It does what it is
 * told: whether somebody may ask for it is up to the caller.
 */
export interface TeamSource {
  find(companyId: string): Effect.Effect<CompanyTeam | undefined, SourceError>;
  /** Somebody with this address may act for the company, as soon as they have an account. */
  invite(
    companyId: string,
    invitation: CompanyInvitation,
  ): Effect.Effect<CompanyMember, SourceError>;
  giveRole(
    companyId: string,
    memberId: string,
    roleId: string,
  ): Effect.Effect<void, SourceError>;
  remove(companyId: string, memberId: string): Effect.Effect<void, SourceError>;
  /** A new one without an id. */
  saveRole(
    companyId: string,
    role: SavedRole,
  ): Effect.Effect<CompanyRole, SourceError>;
  removeRole(
    companyId: string,
    roleId: string,
  ): Effect.Effect<void, SourceError>;
}

export type SavedRole = Pick<CompanyRole, 'name' | 'permissions'> & {
  readonly id?: string;
};
