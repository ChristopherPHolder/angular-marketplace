import type { Picture } from '@marketplace/core/media/util';
import type { UserRole, UserStatus } from './user-options';

/** Somebody with an account, whichever source it comes from. */
export interface User {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: UserStatus;
  readonly name: string;
  /** Only for themselves and the people who run the market. */
  readonly email?: string;
  readonly phone?: string;
  readonly picture?: Picture;
  readonly role: UserRole;
  readonly city?: string;
  readonly language: string;
  readonly about?: string;
  readonly verified: boolean;
  readonly purchases?: number;
  readonly joinedAt: string;
  readonly lastSeenAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type UserDraft = Omit<
  User,
  'id' | 'verified' | 'purchases' | 'joinedAt' | 'lastSeenAt' | 'status'
> & {
  /** Without it, a new one starts as `active`. */
  readonly status?: UserStatus;
};
