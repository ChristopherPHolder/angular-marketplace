import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Choose an export format” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Choose an export format',
    schema: {
      fields: [
        {
          name: 'format',
          label: 'Format',
          type: 'choice',
          options: toOptions(['CSV', 'Spreadsheet', 'JSON']),
        },
        {
          name: 'separator',
          label: 'Separator',
          type: 'choice',
          options: toOptions(['Comma', 'Semicolon', 'Tab']),
        },
        { name: 'decimalComma', label: 'Decimal comma', type: 'yes-no' },
        {
          name: 'dateStyle',
          label: 'Date style',
          type: 'choice',
          options: toOptions(['31.12.2026', '2026-12-31']),
        },
      ],
    },
  },
];
