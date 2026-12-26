import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Role,
  ROLE_KIND,
  RoleDraft,
  roleProblem,
} from '@marketplace/entities/role/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { RoleRecord, makeRoles } from './make-roles';

/** Roles that live in memory. What people change stays until the server stops. */
export function createDemoRoleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Role, RoleDraft> {
  const demo = connection.market(market);

  const settle = (item: RoleRecord): Role => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(ROLE_KIND, makeRoles, settle);

  return demoSource<Role, RoleDraft, RoleRecord>({
    kind: ROLE_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after) => roleProblem(after),
  });
}
