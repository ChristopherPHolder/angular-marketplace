import { AuthenticatedPerson } from '@marketplace/core/authentication/contract';
import { SessionUser } from '@marketplace/core/session/util';

/** Somebody the source vouches for, with what they may do here. */
export interface Person extends AuthenticatedPerson {
  /** `<area>.<domain>.view` or `.manage`, as in `registry/domains.ts`. */
  readonly permissions?: readonly string[];
  /** The company they act for. */
  readonly organization?: string;
  /** The seller that company is, by its id in the data. */
  readonly sellerId?: string;
}

/** What the browser may know. Never what the provider gave us to keep. */
export function toSessionUser(person: Person): SessionUser {
  const { id, name, organization, permissions = [] } = person;
  return { id, name, ...(organization ? { organization } : {}), permissions };
}
