/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ClientOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ClientStatus = 'trial' | 'active' | 'paused' | 'ended';

/** In the order things usually go. */
export const CLIENT_STATUSES: readonly ClientOption<ClientStatus>[] = [
  { value: 'trial', label: 'Trial', tone: 'primary' },
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
];

export type ClientPackage = 'starter' | 'growth' | 'enterprise';

export const CLIENT_PACKAGE_OPTIONS: readonly ClientOption<ClientPackage>[] = [
  { value: 'starter', label: 'Starter', tone: 'neutral' },
  { value: 'growth', label: 'Growth', tone: 'primary' },
  { value: 'enterprise', label: 'Enterprise', tone: 'success' },
];

/** How to show an answer: `clientOption(CLIENT_STATUSES, client.status)`. */
export function clientOption<Value extends string>(
  options: readonly ClientOption<Value>[],
  value: Value,
): ClientOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
