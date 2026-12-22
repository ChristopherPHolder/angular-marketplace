/** One of a few answers. The label is in English, for the `text` pipe. */
export interface UserOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type UserStatus = 'active' | 'invited' | 'blocked' | 'closed';

/** In the order things usually go. */
export const USER_STATUSES: readonly UserOption<UserStatus>[] = [
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'invited', label: 'Invited', tone: 'neutral' },
  { value: 'blocked', label: 'Blocked', tone: 'danger' },
  { value: 'closed', label: 'Closed', tone: 'neutral' },
];

export type UserRole = 'member' | 'seller' | 'staff';

export const USER_ROLE_OPTIONS: readonly UserOption<UserRole>[] = [
  { value: 'member', label: 'Member', tone: 'neutral' },
  { value: 'seller', label: 'Seller', tone: 'primary' },
  { value: 'staff', label: 'Staff', tone: 'warning' },
];

/** How to show an answer: `userOption(USER_STATUSES, user.status)`. */
export function userOption<Value extends string>(
  options: readonly UserOption<Value>[],
  value: Value,
): UserOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
