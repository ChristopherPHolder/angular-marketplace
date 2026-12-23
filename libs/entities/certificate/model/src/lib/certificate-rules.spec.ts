import type { Certificate } from './certificate';
import {
  canCertificateBecome,
  certificateProblem,
  isCertificateOpen,
  nextCertificateStatuses,
} from './certificate-rules';

const certificate: Certificate = {
  id: 'demo:1',
  status: 'pending',
  title: 'Electrical safety',
  kind: 'safety',
  holder: 'Harbour Supply',
  issuer: 'Eastmere Test Lab',
  issuedAt: '2026-03-09T12:00:00Z',
  expiresAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Certificate> = {}): Certificate => ({
  ...certificate,
  ...changes,
});

describe('the rules of a certificate', () => {
  it('goes from pending only where it may', () => {
    const one = create({ status: 'pending' });

    expect(nextCertificateStatuses(one)).toEqual(['valid', 'rejected']);
    expect(canCertificateBecome(one, 'valid')).toBe(true);
    expect(canCertificateBecome(one, 'expired')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCertificateOpen(create({ status: 'pending' }))).toBe(true);
    expect(isCertificateOpen(create({ status: 'revoked' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      certificateProblem(
        create({
          issuedAt: '2026-02-01T00:00:00Z',
          expiresAt: '2026-01-01T00:00:00Z',
        }),
      ),
    ).toBe('It expires before it was issued');
    expect(
      certificateProblem(
        create({
          issuedAt: '2026-01-01T00:00:00Z',
          expiresAt: '2026-02-01T00:00:00Z',
        }),
      ),
    ).toBeUndefined();
  });
});
