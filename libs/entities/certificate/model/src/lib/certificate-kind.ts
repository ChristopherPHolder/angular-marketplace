import { describeKind } from '@marketplace/core/kinds/util';

import type { Certificate } from './certificate';
import {
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
} from './certificate-options';

/** Everything the shared views, pages, stores and sources know about certificates. */
export const CERTIFICATE_KIND = describeKind<Certificate>({
  name: 'certificate',
  plural: 'certificates',
  label: 'Certificate',
  labelMany: 'Certificates',
  icon: 'shield',
  title: 'title',
  sort: 'expiresAt',
  search: ['title', 'holder', 'issuer', 'companyName'],
  statuses: CERTIFICATE_STATUSES,
  way: ['pending', 'valid', 'revoked'],
  look: {
    subtitle: 'holder',
    facts: ['kind', 'issuer', 'expiresAt'],
    moment: 'issuedAt',
    highlighted: ['issuer', 'expiresAt'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: CERTIFICATE_KIND_OPTIONS,
    },
    { name: 'holder', label: 'Issued to', kind: 'text' },
    {
      name: 'companyId',
      label: 'Company',
      kind: 'reference',
      optional: true,
      to: 'company',
      nameField: 'companyName',
    },
    { name: 'issuer', label: 'Issued by', kind: 'text' },
    { name: 'issuedAt', label: 'Issued', kind: 'date' },
    { name: 'expiresAt', label: 'Expires', kind: 'date' },
    { name: 'fileName', label: 'File', kind: 'text', optional: true },
  ],
});
