import {
  RoleLoader,
  RoleRepository,
} from '@marketplace/entities/role/data-access';
import {
  ROLE_STATUSES,
  Role,
  roleTitle,
} from '@marketplace/entities/role/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load roles, and what is worth knowing about each. */
export const roleData = recordData<Role>({
  loader: RoleLoader,
  repository: RoleRepository,
  label: 'Role',
  failed: 'We couldn’t load the roles',
  titleOf: roleTitle,
  sort: 'name',
  statuses: ROLE_STATUSES,
  choices: { status: ROLE_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'sensitive', label: 'Needs a second look', kind: 'flag' },
  ],
});
