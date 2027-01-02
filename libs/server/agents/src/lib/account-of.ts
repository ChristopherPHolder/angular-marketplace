import { createHash } from 'node:crypto';
import type { OpenSession } from '@marketplace/server/session';

/**
 * Somebody, for whoever only has to know that it is the same person again. The
 * same id is somebody else in another market.
 */
export const accountOf = ({ person, signedInAt }: OpenSession): string =>
  createHash('sha256')
    .update(JSON.stringify([signedInAt ?? '', person.id]))
    .digest('hex');
