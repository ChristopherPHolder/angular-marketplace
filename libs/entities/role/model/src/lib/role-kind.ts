import { describeKind } from '@marketplace/core/kinds/util';

import type { Role } from './role';
import { ROLE_STATUSES } from './role-options';

/** Everything the shared views, pages, stores and sources know about roles. */
export const ROLE_KIND = describeKind<Role>({
  name: 'role',
  plural: 'roles',
  label: 'Role',
  labelMany: 'Roles',
  icon: 'user',
  title: 'name',
  sort: 'name',
  search: ['name', 'description', 'ownerName'],
  statuses: ROLE_STATUSES,
  way: ['draft', 'active', 'retired'],
  look: {
    subtitle: 'ownerName',
    facts: ['memberIds', 'permissions', 'sensitive'],
    text: 'description',
    highlighted: ['permissions', 'memberIds'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'description',
      label: 'What it is for',
      kind: 'long-text',
      optional: true,
    },
    { name: 'permissions', label: 'May', kind: 'list' },
    { name: 'memberIds', label: 'Who has it', kind: 'list', to: 'user' },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'sensitive', label: 'Needs a second look', kind: 'flag' },
  ],
});
