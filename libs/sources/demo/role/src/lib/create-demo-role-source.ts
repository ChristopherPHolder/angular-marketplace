import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RoleSource } from '@marketplace/entities/role/contract';
import {
  Role,
  RoleDraft,
  canRoleBecome,
  roleTitle,
  selectRoles,
  roleProblem,
} from '@marketplace/entities/role/model';

import { RoleRecord, makeRoles } from './make-roles';

/** Roles that live in memory. What people change stays until the server stops. */
export function createDemoRoleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RoleSource {
  const demo = connection.market(market);

  const settle = (item: RoleRecord): Role => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Role>('role', roleTitle, (start, chance) =>
    makeRoles(start, chance).map(settle),
  );

  return demoSource<Role, RoleDraft, RoleRecord>({
    label: 'role',
    table,
    select: selectRoles,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,

    canBecome: canRoleBecome,
    problem: (after) => roleProblem(after),
  });
}
