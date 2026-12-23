/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CertificateOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CertificateStatus =
  | 'pending'
  | 'valid'
  | 'expired'
  | 'revoked'
  | 'rejected';

/** In the order things usually go. */
export const CERTIFICATE_STATUSES: readonly CertificateOption<CertificateStatus>[] =
  [
    { value: 'pending', label: 'To check', tone: 'warning' },
    { value: 'valid', label: 'Valid', tone: 'success' },
    { value: 'expired', label: 'Expired', tone: 'danger' },
    { value: 'revoked', label: 'Withdrawn', tone: 'danger' },
    { value: 'rejected', label: 'Refused', tone: 'neutral' },
  ];

export type CertificateKind = 'safety' | 'tax' | 'origin' | 'authenticity';

export const CERTIFICATE_KIND_OPTIONS: readonly CertificateOption<CertificateKind>[] =
  [
    { value: 'safety', label: 'Safety', tone: 'warning' },
    { value: 'tax', label: 'Tax', tone: 'neutral' },
    { value: 'origin', label: 'Origin', tone: 'primary' },
    { value: 'authenticity', label: 'Authenticity', tone: 'success' },
  ];

/** How to show an answer: `certificateOption(CERTIFICATE_STATUSES, certificate.status)`. */
export function certificateOption<Value extends string>(
  options: readonly CertificateOption<Value>[],
  value: Value,
): CertificateOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
