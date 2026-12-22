import { SessionUser } from '@marketplace/core/session/util';
import { AuthenticatedPerson } from '@marketplace/core/authentication/contract';
import { domains } from '../registry/domains';

/** A named set of permissions. Only the server knows these names; the app asks for permissions. */
const ROLES = {
  buyer: [],
  seller: ['selling', 'insights', 'earnings', 'advertising'],
  staff: ['studio', 'analytics', 'operations'],
  platform: ['studio', 'analytics', 'operations', 'platform'],
} as const satisfies Record<string, readonly string[]>;

export type Role = keyof typeof ROLES;

export interface Membership {
  readonly role: Role;
  /** The company they act for. */
  readonly organization?: string;
  /** The seller that company is, by its id in the data. */
  readonly sellerId?: string;
  /** Where the role counts. Elsewhere they are a buyer like anybody else. */
  readonly markets?: readonly string[];
}

const BUYER: Membership = { role: 'buyer' };

/** What somebody may do in one market. Somebody we don't know anything about is a buyer. */
export function membershipIn(
  memberships: Readonly<Record<string, Membership>>,
  personId: string,
  market: string | undefined,
): Membership {
  const found = memberships[personId];
  if (!found) return BUYER;
  const { markets } = found;
  return !markets || (market && markets.includes(market)) ? found : BUYER;
}

export function permissionsOf({ role }: Membership): readonly string[] {
  const areas: readonly string[] = ROLES[role];
  return domains
    .filter(
      ({ module, access }) =>
        access === 'permission' && areas.includes(module.split('/')[0] ?? ''),
    )
    .flatMap(({ view, manage }) => [view, manage]);
}

/** What the browser may know. Never what the provider gave us to keep. */
export function toSessionUser(
  { id, name }: AuthenticatedPerson,
  membership: Membership,
): SessionUser {
  const { organization } = membership;
  return {
    id,
    name,
    ...(organization ? { organization } : {}),
    permissions: permissionsOf(membership),
  };
}
