import { describeKind } from '@marketplace/core/kinds/util';

import type { User } from './user';
import { USER_ROLE_OPTIONS, USER_STATUSES } from './user-options';

/** Everything the shared views, pages, stores and sources know about people. */
export const USER_KIND = describeKind<User>({
  name: 'user',
  plural: 'users',
  label: 'Person',
  labelMany: 'People',
  icon: 'user',
  title: 'name',
  sort: 'name',
  search: ['name', 'city'],
  statuses: USER_STATUSES,
  look: {
    avatar: 'picture',
    subtitle: 'city',
    facts: ['role', 'purchases', 'joinedAt'],
    text: 'about',
    moment: 'joinedAt',
    highlighted: ['verified', 'purchases'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'email',
      label: 'Email',
      kind: 'text',
      optional: true,
      isInternal: true,
      asks: 'email',
    },
    {
      name: 'phone',
      label: 'Phone',
      kind: 'text',
      optional: true,
      isInternal: true,
      asks: 'phone',
    },
    { name: 'picture', label: 'Picture', kind: 'picture', optional: true },
    {
      name: 'role',
      label: 'Role',
      kind: 'choice',
      options: USER_ROLE_OPTIONS,
      isInternal: true,
      asks: 'never',
    },
    { name: 'city', label: 'City', kind: 'text', optional: true },
    {
      name: 'language',
      label: 'Language',
      kind: 'text',
      isInternal: true,
      asks: 'never',
    },
    {
      name: 'about',
      label: 'About',
      kind: 'long-text',
      optional: true,
      asks: 'never',
    },
    { name: 'verified', label: 'Identity checked', kind: 'flag', system: true },
    {
      name: 'purchases',
      label: 'Purchases',
      kind: 'number',
      optional: true,
      system: true,
      isInternal: true,
    },
    { name: 'joinedAt', label: 'Member since', kind: 'date', system: true },
    {
      name: 'lastSeenAt',
      label: 'Last seen',
      kind: 'date',
      optional: true,
      system: true,
      isInternal: true,
    },
  ],
});
