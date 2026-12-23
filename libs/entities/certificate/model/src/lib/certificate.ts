import type { CertificateKind, CertificateStatus } from './certificate-options';

/** One certificate, whichever source it comes from. */
export interface Certificate {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CertificateStatus;
  readonly title: string;
  readonly kind: CertificateKind;
  readonly holder: string;
  readonly companyId?: string;
  readonly companyName?: string;
  readonly issuer: string;
  readonly issuedAt: string;
  readonly expiresAt: string;
  readonly fileName?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CertificateDraft = Omit<
  Certificate,
  'id' | 'companyName' | 'status'
> & {
  /** Without it, a new one starts as `pending`. */
  readonly status?: CertificateStatus;
};
