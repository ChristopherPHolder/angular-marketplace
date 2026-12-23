import type { User } from './user';
import { USER_ROLE_OPTIONS, USER_STATUSES } from './user-options';
import { flag, moment, number, object, oneOf, picture, text } from './readers';

const read = object<User>(
  {
    id: text,
    status: oneOf(USER_STATUSES),
    name: text,
    role: oneOf(USER_ROLE_OPTIONS),
    language: text,
    verified: flag,
    joinedAt: moment,
  },
  {
    email: text,
    phone: text,
    picture: picture,
    city: text,
    about: text,
    purchases: number,
    lastSeenAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readUser(value: unknown): User | undefined {
  return read(value);
}
