import type { User } from './user';
import type { UserStatus } from './user-options';

/** What to call one, in a list or a page title. */
export function userTitle(user: User): string {
  return user.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<UserStatus, readonly UserStatus[]>> = {
  active: ['blocked', 'closed'],
  invited: ['active', 'closed'],
  blocked: ['active', 'closed'],
  closed: [],
};

const OPEN: readonly UserStatus[] = ['active', 'invited', 'blocked'];

export function nextUserStatuses({
  status,
}: Pick<User, 'status'>): readonly UserStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canUserBecome(
  { status }: Pick<User, 'status'>,
  next: UserStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isUserOpen({ status }: Pick<User, 'status'>): boolean {
  return OPEN.includes(status);
}

const ONLINE_FOR = 5 * 60_000;

/** Somebody who did something in the last five minutes. */
export function isUserOnline({ lastSeenAt }: User, now = new Date()): boolean {
  return (
    lastSeenAt !== undefined &&
    now.getTime() - Date.parse(lastSeenAt) < ONLINE_FOR
  );
}

/** For a greeting. */
export function firstNameOf({ name }: User): string {
  return name.trim().split(/\s+/)[0];
}
