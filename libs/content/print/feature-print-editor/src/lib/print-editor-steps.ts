import { FormStep } from '@marketplace/core/forms/util';
import {
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_VISIBILITY_OPTIONS,
} from '@marketplace/entities/document/model';

/** What “Print editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Print editor',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'summary', label: 'In short', type: 'long-text' },
        { name: 'text', label: 'Text', type: 'long-text' },
        { name: 'fileName', label: 'File', type: 'text' },
        { name: 'aboutId', label: 'About which one', type: 'text' },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...DOCUMENT_KIND_OPTIONS],
        },
        {
          name: 'visibility',
          label: 'Who can see it',
          type: 'choice',
          options: [...DOCUMENT_VISIBILITY_OPTIONS],
        },
        {
          name: 'aboutKind',
          label: 'About what',
          type: 'choice',
          options: [...DOCUMENT_ABOUT_KIND_OPTIONS],
        },
        { name: 'amount', label: 'Amount', type: 'number', min: 0 },
        { name: 'startsAt', label: 'Valid from', type: 'date' },
        { name: 'endsAt', label: 'Valid until', type: 'date' },
        { name: 'keepUntil', label: 'Keep until', type: 'date' },
      ],
    },
  },
];
