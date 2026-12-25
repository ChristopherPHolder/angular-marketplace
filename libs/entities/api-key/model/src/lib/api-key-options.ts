import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const API_KEY_STATUSES = [
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['revoked'],
    step: 'Make active',
  },
  {
    value: 'revoked',
    label: 'Revoked',
    tone: 'danger',
    next: [],
    step: 'Revoke',
  },
] as const satisfies readonly KindStatus[];

export type ApiKeyStatus = ChoiceIn<typeof API_KEY_STATUSES>;

export const API_KEY_MODE_OPTIONS = [
  { value: 'test', label: 'Test data', tone: 'warning' },
  { value: 'live', label: 'Real data', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type ApiKeyMode = ChoiceIn<typeof API_KEY_MODE_OPTIONS>;
