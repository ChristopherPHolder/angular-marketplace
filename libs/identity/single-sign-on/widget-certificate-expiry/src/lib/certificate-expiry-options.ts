/** One line in the studio. */
export interface CertificateExpiryRecord {
  readonly company: string;
  readonly protocol: string;
  readonly expires: string;
}

/** What a market can choose about this widget. */
export interface CertificateExpiryOptions {
  readonly title: string;
  readonly rows: readonly CertificateExpiryRecord[];
}

export const CERTIFICATE_EXPIRY_DEFAULTS: CertificateExpiryOptions = {
  title: 'Certificates',
  rows: [
    {
      company: 'Nordlicht Outdoor',
      protocol: 'SAML',
      expires: '9 January',
    },
    {
      company: 'City Library',
      protocol: 'OpenID',
      expires: '30 March',
    },
    {
      company: 'Casa Verde',
      protocol: 'SAML',
      expires: '12 June',
    },
  ],
};

/** Fills the gaps. */
export function readCertificateExpiryOptions(
  options: Partial<CertificateExpiryOptions> = {},
): CertificateExpiryOptions {
  return { ...CERTIFICATE_EXPIRY_DEFAULTS, ...options };
}
