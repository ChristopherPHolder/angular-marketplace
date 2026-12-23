/** What a market can choose about this widget. */
export interface ExpiringCertificatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_CERTIFICATES_DEFAULTS: ExpiringCertificatesOptions = {
  title: 'Certificates that expire',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringCertificatesOptions(
  options: Partial<ExpiringCertificatesOptions> = {},
): ExpiringCertificatesOptions {
  const chosen = { ...EXPIRING_CERTIFICATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
