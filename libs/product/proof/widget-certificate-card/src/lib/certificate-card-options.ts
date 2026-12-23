/** What a market can choose about this widget. */
export interface CertificateCardOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CERTIFICATE_CARD_DEFAULTS: CertificateCardOptions = {
  title: 'Certificates',
  attribute: 'certificates',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readCertificateCardOptions(
  options: Partial<CertificateCardOptions> = {},
): CertificateCardOptions {
  return { ...CERTIFICATE_CARD_DEFAULTS, ...options };
}
