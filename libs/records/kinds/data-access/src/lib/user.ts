import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import {
  USER_ROLE_OPTIONS,
  USER_STATUSES,
  User,
  userTitle,
} from '@marketplace/entities/user/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load people, and what is worth knowing about each. */
export const userData = recordData<User>({
  loader: UserLoader,
  repository: UserRepository,
  label: 'Person',
  failed: 'We couldn’t load the people',
  titleOf: userTitle,
  sort: 'name',
  statuses: USER_STATUSES,
  choices: { status: USER_STATUSES, role: USER_ROLE_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'role', label: 'Role', kind: 'choice' },
    { name: 'joinedAt', label: 'Member since', kind: 'date' },
  ],
});
