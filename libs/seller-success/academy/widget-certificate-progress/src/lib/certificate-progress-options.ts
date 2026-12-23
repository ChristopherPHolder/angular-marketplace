/** What a market can choose about this widget. */
export interface CertificateProgressOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CERTIFICATE_PROGRESS_DEFAULTS: CertificateProgressOptions = {
  title: 'Courses published',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCertificateProgressOptions(
  options: Partial<CertificateProgressOptions> = {},
): CertificateProgressOptions {
  return { ...CERTIFICATE_PROGRESS_DEFAULTS, ...options };
}
