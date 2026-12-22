/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ApiRequestOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ApiRequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export const API_REQUEST_METHOD_OPTIONS: readonly ApiRequestOption<ApiRequestMethod>[] =
  [
    { value: 'GET', label: 'GET', tone: 'success' },
    { value: 'POST', label: 'POST', tone: 'primary' },
    { value: 'PUT', label: 'PUT', tone: 'warning' },
    { value: 'DELETE', label: 'DELETE', tone: 'danger' },
  ];

/** How to show an answer: `apiRequestOption(API_REQUEST_…_OPTIONS, apiRequest.…)`. */
export function apiRequestOption<Value extends string>(
  options: readonly ApiRequestOption<Value>[],
  value: Value,
): ApiRequestOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
