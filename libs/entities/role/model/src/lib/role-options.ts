/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RoleOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RoleStatus = 'draft' | 'active' | 'retired';

/** In the order things usually go. */
export const ROLE_STATUSES: readonly RoleOption<RoleStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'active', label: 'In use', tone: 'success' },
  { value: 'retired', label: 'Retired', tone: 'neutral' },
];

/** How to show an answer: `roleOption(ROLE_STATUSES, role.status)`. */
export function roleOption<Value extends string>(
  options: readonly RoleOption<Value>[],
  value: Value,
): RoleOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
