import {
  CertificateLoader,
  CertificateRepository,
} from '@marketplace/entities/certificate/data-access';
import {
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
  Certificate,
  certificateTitle,
} from '@marketplace/entities/certificate/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load certificates, and what is worth knowing about each. */
export const certificateData = recordData<Certificate>({
  loader: CertificateLoader,
  repository: CertificateRepository,
  label: 'Certificate',
  failed: 'We couldn’t load the certificates',
  titleOf: certificateTitle,
  sort: 'expiresAt',
  statuses: CERTIFICATE_STATUSES,
  choices: { status: CERTIFICATE_STATUSES, kind: CERTIFICATE_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'issuedAt', label: 'Issued', kind: 'date' },
  ],
});
