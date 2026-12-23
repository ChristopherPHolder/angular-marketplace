import type { RoleStatus } from './role-options';

/** One role, whichever source it comes from. */
export interface Role {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RoleStatus;
  readonly name: string;
  readonly description?: string;
  readonly permissions: readonly string[];
  readonly memberIds: readonly string[];
  readonly ownerId: string;
  readonly ownerName: string;
  readonly sensitive: boolean;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RoleDraft = Omit<Role, 'id' | 'ownerName' | 'status'> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: RoleStatus;
};
