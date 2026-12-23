import { FormStep } from '@marketplace/core/forms/util';
import {
  INCIDENT_AREA_OPTIONS,
  INCIDENT_SEVERITY_OPTIONS,
} from '@marketplace/entities/incident/model';

/** What “Record a known problem” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'What happened', type: 'text', required: true },
        { name: 'summary', label: 'What we know', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'severity',
          label: 'How bad',
          type: 'choice',
          required: true,
          options: [...INCIDENT_SEVERITY_OPTIONS],
        },
        {
          name: 'area',
          label: 'Area',
          type: 'choice',
          required: true,
          options: [...INCIDENT_AREA_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'startedAt', label: 'Started', type: 'date', required: true },
        { name: 'resolvedAt', label: 'Solved', type: 'date' },
      ],
    },
  },
];
