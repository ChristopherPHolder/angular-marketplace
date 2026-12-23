import type { Certificate } from './certificate';
import {
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
} from './certificate-options';
import { moment, object, oneOf, text } from './readers';

const read = object<Certificate>(
  {
    id: text,
    status: oneOf(CERTIFICATE_STATUSES),
    title: text,
    kind: oneOf(CERTIFICATE_KIND_OPTIONS),
    holder: text,
    issuer: text,
    issuedAt: moment,
    expiresAt: moment,
  },
  {
    companyId: text,
    companyName: text,
    fileName: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readCertificate(value: unknown): Certificate | undefined {
  return read(value);
}
