import type { Certificate } from './certificate';

/** Why it can't be like this. */
export function certificateProblem({
  issuedAt,
  expiresAt,
}: Pick<Certificate, 'issuedAt' | 'expiresAt'>): string | undefined {
  return Date.parse(expiresAt) < Date.parse(issuedAt)
    ? 'It expires before it was issued'
    : undefined;
}
