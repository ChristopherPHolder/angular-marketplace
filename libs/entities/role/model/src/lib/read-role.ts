import type { Role } from './role';
import { ROLE_STATUSES } from './role-options';
import { flag, listOf, object, oneOf, text } from './readers';

const read = object<Role>(
  {
    id: text,
    status: oneOf(ROLE_STATUSES),
    name: text,
    permissions: listOf(text),
    memberIds: listOf(text),
    ownerId: text,
    ownerName: text,
    sensitive: flag,
  },
  {
    description: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRole(value: unknown): Role | undefined {
  return read(value);
}
