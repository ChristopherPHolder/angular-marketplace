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
  signIn(credentials: Credentials): Promise<AuthenticatedPerson | undefined>;
  /** Whether it's still them, before something sensitive. */
  confirm(personId: string, password: string): Promise<boolean>;
  signOut(person: AuthenticatedPerson): Promise<void>;
  /**
   * Somebody as they are now, also while they aren't here: for what happens in
   * their name. `undefined` once they left. A provider that only knows who signs
   * in has no such thing, and nothing happens in anybody's name.
   */
  find?(personId: string): Promise<AuthenticatedPerson | undefined>;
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
  register(account: NewAccount): Promise<void>;
  /**
   * Sends a code that works once and for a few minutes, if somebody has this
   * address. Only a stand-in that sends nothing gives the code back.
   */
  sendCode(email: string): Promise<string | undefined>;
  /** Opens a new account as well. */
  redeemCode(
    email: string,
    code: string,
  ): Promise<AuthenticatedPerson | undefined>;
  changePassword(personId: string, password: string): Promise<void>;
}

export interface CompanySource {
  /** Those somebody may act for. */
  list(personId: string): Promise<readonly Omit<Company, 'isCurrent'>[]>;
  /**
   * The same person with what they may do there, or for themselves without a
   * company. `undefined` when that company doesn't know them.
   */
  actFor(
    personId: string,
    companyId: string | undefined,
  ): Promise<AuthenticatedPerson | undefined>;
  /**
   * The market let a new company in. Whoever asked for it runs it from now on.
   * Missing where a provider hears about companies in its own way.
   */
  open?(company: NewCompany): Promise<void>;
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
  find(companyId: string): Promise<CompanyTeam | undefined>;
  /** Somebody with this address may act for the company, as soon as they have an account. */
  invite(
    companyId: string,
    invitation: CompanyInvitation,
  ): Promise<CompanyMember>;
  giveRole(companyId: string, memberId: string, roleId: string): Promise<void>;
  remove(companyId: string, memberId: string): Promise<void>;
  /** A new one without an id. */
  saveRole(companyId: string, role: SavedRole): Promise<CompanyRole>;
  removeRole(companyId: string, roleId: string): Promise<void>;
}

export type SavedRole = Pick<CompanyRole, 'name' | 'permissions'> & {
  readonly id?: string;
};
