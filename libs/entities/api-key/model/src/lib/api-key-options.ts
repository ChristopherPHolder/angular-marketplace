/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ApiKeyOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ApiKeyStatus = 'active' | 'revoked';

/** In the order things usually go. */
export const API_KEY_STATUSES: readonly ApiKeyOption<ApiKeyStatus>[] = [
  { value: 'active', label: 'Active', tone: 'success' },
  { value: 'revoked', label: 'Revoked', tone: 'danger' },
];

export type ApiKeyMode = 'test' | 'live';

export const API_KEY_MODE_OPTIONS: readonly ApiKeyOption<ApiKeyMode>[] = [
  { value: 'test', label: 'Test data', tone: 'warning' },
  { value: 'live', label: 'Real data', tone: 'success' },
];

/** How to show an answer: `apiKeyOption(API_KEY_STATUSES, apiKey.status)`. */
export function apiKeyOption<Value extends string>(
  options: readonly ApiKeyOption<Value>[],
  value: Value,
): ApiKeyOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
