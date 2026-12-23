import type { Certificate } from './certificate';
import type { CertificateStatus } from './certificate-options';

/** What to call one, in a list or a page title. */
export function certificateTitle(certificate: Certificate): string {
  return certificate.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CertificateStatus, readonly CertificateStatus[]>> =
  {
    pending: ['valid', 'rejected'],
    valid: ['expired', 'revoked'],
    expired: ['pending'],
    revoked: [],
    rejected: [],
  };

const OPEN: readonly CertificateStatus[] = ['pending'];

export function nextCertificateStatuses({
  status,
}: Pick<Certificate, 'status'>): readonly CertificateStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCertificateBecome(
  { status }: Pick<Certificate, 'status'>,
  next: CertificateStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCertificateOpen({
  status,
}: Pick<Certificate, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function certificateProblem({
  issuedAt,
  expiresAt,
}: Pick<Certificate, 'issuedAt' | 'expiresAt'>): string | undefined {
  return Date.parse(expiresAt) < Date.parse(issuedAt)
    ? 'It expires before it was issued'
    : undefined;
}
