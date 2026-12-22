import type { Account, AccountInput } from './users';

/** What can be asked for, by its name in their addresses. */
export interface IdentityProviderRecords {
  readonly users: Account;
}
export type IdentityProviderResource = keyof IdentityProviderRecords;

/** What can be made and changed. */
export interface IdentityProviderInputs {
  readonly users: AccountInput;
}
