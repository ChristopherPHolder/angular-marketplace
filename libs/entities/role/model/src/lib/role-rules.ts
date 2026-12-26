import type { Role } from './role';

/** Why it can't be like this. */
export function roleProblem({
  status,
  permissions,
}: Pick<Role, 'status' | 'permissions'>): string | undefined {
  return status === 'active' && !permissions.length
    ? 'A role has to allow something'
    : undefined;
}
