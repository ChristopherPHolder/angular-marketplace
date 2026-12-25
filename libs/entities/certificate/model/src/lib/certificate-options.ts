import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CERTIFICATE_STATUSES = [
  {
    value: 'pending',
    label: 'To check',
    tone: 'warning',
    next: ['valid', 'rejected'],
    isOpen: true,
  },
  {
    value: 'valid',
    label: 'Valid',
    tone: 'success',
    next: ['expired', 'revoked'],
    step: 'Accept as valid',
  },
  {
    value: 'expired',
    label: 'Expired',
    tone: 'danger',
    next: ['pending'],
    step: 'Mark as expired',
  },
  {
    value: 'revoked',
    label: 'Withdrawn',
    tone: 'danger',
    next: [],
    step: 'Revoke',
  },
  {
    value: 'rejected',
    label: 'Refused',
    tone: 'neutral',
    next: [],
    step: 'Reject',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type CertificateStatus = ChoiceIn<typeof CERTIFICATE_STATUSES>;

export const CERTIFICATE_KIND_OPTIONS = [
  { value: 'safety', label: 'Safety', tone: 'warning' },
  { value: 'tax', label: 'Tax', tone: 'neutral' },
  { value: 'origin', label: 'Origin', tone: 'primary' },
  { value: 'authenticity', label: 'Authenticity', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type CertificateKind = ChoiceIn<typeof CERTIFICATE_KIND_OPTIONS>;
