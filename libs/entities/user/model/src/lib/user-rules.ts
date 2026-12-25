import type { User } from './user';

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
