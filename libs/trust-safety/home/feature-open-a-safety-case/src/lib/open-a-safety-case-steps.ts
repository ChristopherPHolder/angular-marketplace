import { FormStep } from '@marketplace/core/forms/util';
import {
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_SUBJECT_OPTIONS,
} from '@marketplace/entities/abuse-report/model';

/** What “Open a safety case” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Open a safety case',
    schema: {
      fields: [
        {
          name: 'subjectText',
          label: 'What is reported',
          type: 'text',
          required: true,
        },
        {
          name: 'subject',
          label: 'Reported',
          type: 'choice',
          required: true,
          options: [...ABUSE_REPORT_SUBJECT_OPTIONS],
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: [...ABUSE_REPORT_REASON_OPTIONS],
        },
        {
          name: 'description',
          label: 'What happened',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
