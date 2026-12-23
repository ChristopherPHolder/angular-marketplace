import { FormStep } from '@marketplace/core/forms/util';
import { FORM_KIND_OPTIONS } from '@marketplace/entities/form/model';

/** What “Design a satisfaction survey” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'intro', label: 'Introduction', type: 'long-text' },
        { name: 'button', label: 'Button', type: 'text', required: true },
        {
          name: 'thanks',
          label: 'After sending',
          type: 'long-text',
          required: true,
        },
        { name: 'language', label: 'Language', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...FORM_KIND_OPTIONS],
        },
        { name: 'needsAccount', label: 'Only with an account', type: 'yes-no' },
        { name: 'once', label: 'Only once per person', type: 'yes-no' },
        { name: 'most', label: 'Closes after', type: 'number', min: 0 },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        { name: 'opensAt', label: 'Opens', type: 'date' },
        { name: 'closesAt', label: 'Closes', type: 'date' },
      ],
    },
  },
];
