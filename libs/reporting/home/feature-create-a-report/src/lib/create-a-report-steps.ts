import { FormStep } from '@marketplace/core/forms/util';
import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
} from '@marketplace/entities/report/model';

/** What “Create a report” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Create a report',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'topic',
          label: 'Topic',
          type: 'choice',
          required: true,
          options: [...REPORT_TOPIC_OPTIONS],
        },
        {
          name: 'schedule',
          label: 'Made',
          type: 'choice',
          required: true,
          options: [...REPORT_SCHEDULE_OPTIONS],
        },
        { name: 'summary', label: 'What it shows', type: 'long-text' },
      ],
    },
  },
];
