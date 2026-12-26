import { ourWord } from '@marketplace/core/sources/util';
import {
  Customer,
  CustomerInput,
  fromOwnId,
  fromImage,
  toImage,
} from '@marketplace/sources/commerce-platform/connection';
import type { User, UserDraft } from '@marketplace/entities/user/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<User['status'], string>> = {
  active: 'ACTIVE',
  invited: 'INVITED',
  blocked: 'BLOCKED',
  closed: 'CLOSED',
  guest: 'GUEST',
};
const ROLE_WORDS: Readonly<Record<User['role'], string>> = {
  member: 'MEMBER',
  seller: 'SELLER',
  staff: 'STAFF',
};

/** Somebody with an account in the shop. As a person of ours. */
export function toUser(customer: Customer): User {
  return {
    id: fromOwnId(customer.id),
    status: ourWord(STATUS_WORDS, customer.status, 'active'),
    name: customer.full_name,
    email: customer.email,
    phone: customer.phone ?? undefined,
    picture: customer.avatar === null ? undefined : fromImage(customer.avatar),
    role: ourWord(ROLE_WORDS, customer.role, 'member'),
    city: customer.city ?? undefined,
    language: customer.locale,
    about: customer.note ?? undefined,
    verified: customer.verified_email,
    purchases: customer.orders_count,
    joinedAt: customer.created_at,
    lastSeenAt: customer.last_login_at ?? undefined,
  };
}

export function fromUser(user: UserDraft): CustomerInput {
  return {
    status: STATUS_WORDS[user.status ?? 'active'],
    full_name: user.name,
    email: user.email ?? '',
    phone: user.phone ?? null,
    avatar: user.picture === undefined ? null : toImage(user.picture),
    role: ROLE_WORDS[user.role],
    city: user.city ?? null,
    locale: user.language,
    note: user.about ?? null,
  };
}
