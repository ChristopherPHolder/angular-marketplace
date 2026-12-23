/** What a market can choose about this widget. */
export interface CertificatesExpiringOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CERTIFICATES_EXPIRING_DEFAULTS: CertificatesExpiringOptions = {
  title: 'Exemptions that end',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCertificatesExpiringOptions(
  options: Partial<CertificatesExpiringOptions> = {},
): CertificatesExpiringOptions {
  const chosen = { ...CERTIFICATES_EXPIRING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
