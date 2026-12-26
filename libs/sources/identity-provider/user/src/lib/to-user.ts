import { ourWord } from '@marketplace/core/sources/util';
import {
  Account,
  AccountInput,
  fromOwnId,
  fromAddress,
  toAddress,
} from '@marketplace/sources/identity-provider/connection';
import type { User, UserDraft } from '@marketplace/entities/user/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<User['status'], string>> = {
  active: 'ACTIVE',
  invited: 'STAGED',
  blocked: 'SUSPENDED',
  closed: 'DEPROVISIONED',
  guest: 'GUEST',
};
const ROLE_WORDS: Readonly<Record<User['role'], string>> = {
  member: 'CUSTOMER',
  seller: 'PARTNER',
  staff: 'EMPLOYEE',
};

/** Somebody with an account there. As a person of ours. */
export function toUser(account: Account): User {
  return {
    id: fromOwnId(account.id),
    status: ourWord(STATUS_WORDS, account.status, 'active'),
    name: account.displayName,
    email: account.userName,
    phone: account.phoneNumber ?? undefined,
    picture: account.photo === null ? undefined : fromAddress(account.photo),
    role: ourWord(ROLE_WORDS, account.userType, 'member'),
    city: account.locality ?? undefined,
    language: account.preferredLanguage,
    about: account.bio ?? undefined,
    verified: account.emailVerified,
    joinedAt: account.created,
    lastSeenAt: account.lastLogin ?? undefined,
    // They don't know these.
    purchases: 0,
  };
}

export function fromUser(user: UserDraft): AccountInput {
  return {
    status: STATUS_WORDS[user.status ?? 'active'],
    displayName: user.name,
    userName: user.email ?? '',
    phoneNumber: user.phone ?? null,
    photo: user.picture === undefined ? null : toAddress(user.picture),
    userType: ROLE_WORDS[user.role],
    locality: user.city ?? null,
    preferredLanguage: user.language,
    bio: user.about ?? null,
  };
}
