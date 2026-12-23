/** What a market can choose about this widget. */
export interface MissingCertificatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_CERTIFICATES_DEFAULTS: MissingCertificatesOptions = {
  title: 'Missing certificates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingCertificatesOptions(
  options: Partial<MissingCertificatesOptions> = {},
): MissingCertificatesOptions {
  const chosen = { ...MISSING_CERTIFICATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
