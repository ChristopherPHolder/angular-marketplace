import type { Role } from './role';
import type { RoleStatus } from './role-options';

/** What to call one, in a list or a page title. */
export function roleTitle(role: Role): string {
  return role.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RoleStatus, readonly RoleStatus[]>> = {
  draft: ['active'],
  active: ['retired'],
  retired: ['active'],
};

const OPEN: readonly RoleStatus[] = ['draft'];

export function nextRoleStatuses({
  status,
}: Pick<Role, 'status'>): readonly RoleStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRoleBecome(
  { status }: Pick<Role, 'status'>,
  next: RoleStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRoleOpen({ status }: Pick<Role, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function roleProblem({
  status,
  permissions,
}: Pick<Role, 'status' | 'permissions'>): string | undefined {
  return status === 'active' && !permissions.length
    ? 'A role has to allow something'
    : undefined;
}
