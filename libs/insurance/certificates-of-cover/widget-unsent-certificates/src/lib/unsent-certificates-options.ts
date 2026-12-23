/** What a market can choose about this widget. */
export interface UnsentCertificatesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNSENT_CERTIFICATES_DEFAULTS: UnsentCertificatesOptions = {
  title: 'Unsent certificates',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnsentCertificatesOptions(
  options: Partial<UnsentCertificatesOptions> = {},
): UnsentCertificatesOptions {
  const chosen = { ...UNSENT_CERTIFICATES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
