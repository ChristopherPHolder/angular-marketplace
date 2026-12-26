import type { ChoiceIn, KindChoice } from '@marketplace/core/kinds/util';

export const API_REQUEST_METHOD_OPTIONS = [
  { value: 'GET', label: 'GET', tone: 'success' },
  { value: 'POST', label: 'POST', tone: 'primary' },
  { value: 'PUT', label: 'PUT', tone: 'warning' },
  { value: 'DELETE', label: 'DELETE', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type ApiRequestMethod = ChoiceIn<typeof API_REQUEST_METHOD_OPTIONS>;
