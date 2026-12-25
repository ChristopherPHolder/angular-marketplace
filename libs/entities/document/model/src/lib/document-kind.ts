import { describeKind } from '@marketplace/core/kinds/util';

import type { Document } from './document';
import {
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
} from './document-options';

/** Everything the shared views, pages, stores and sources know about documents. */
export const DOCUMENT_KIND = describeKind<Document>({
  name: 'document',
  plural: 'documents',
  label: 'Document',
  labelMany: 'Documents',
  icon: 'file',
  title: 'title',
  sort: '-updatedAt',
  search: ['title', 'number', 'summary', 'aboutName', 'ownerName'],
  statuses: DOCUMENT_STATUSES,
  way: ['draft', 'review', 'final'],
  look: {
    subtitle: 'aboutName',
    facts: ['kind', 'visibility', 'endsAt'],
    text: 'summary',
    moment: 'updatedAt',
    highlighted: ['number', 'version', 'endsAt'],
  },
  fields: [
    { name: 'title', label: 'Title', kind: 'text' },
    { name: 'number', label: 'Document number', kind: 'text', system: true },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: DOCUMENT_KIND_OPTIONS,
    },
    {
      name: 'visibility',
      label: 'Who can see it',
      kind: 'choice',
      optional: true,
      options: DOCUMENT_VISIBILITY_OPTIONS,
    },
    {
      name: 'readerIds',
      label: 'Who else can see it',
      kind: 'list',
      optional: true,
      to: 'user',
    },
    { name: 'summary', label: 'In short', kind: 'long-text', optional: true },
    { name: 'text', label: 'Text', kind: 'long-text', optional: true },
    { name: 'fileName', label: 'File', kind: 'text', optional: true },
    {
      name: 'aboutKind',
      label: 'About what',
      kind: 'choice',
      optional: true,
      options: DOCUMENT_ABOUT_KIND_OPTIONS,
    },
    { name: 'aboutId', label: 'About which one', kind: 'text', optional: true },
    {
      name: 'aboutName',
      label: 'About',
      kind: 'text',
      optional: true,
      system: true,
    },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'version', label: 'Version', kind: 'number', system: true },
    { name: 'amount', label: 'Amount', kind: 'money', optional: true },
    { name: 'startsAt', label: 'Valid from', kind: 'date', optional: true },
    { name: 'endsAt', label: 'Valid until', kind: 'date', optional: true },
    { name: 'keepUntil', label: 'Keep until', kind: 'date', optional: true },
    {
      name: 'confirmedByIds',
      label: 'Confirmed by',
      kind: 'list',
      system: true,
      to: 'user',
    },
    { name: 'updatedAt', label: 'Updated', kind: 'date', system: true },
  ],
});
