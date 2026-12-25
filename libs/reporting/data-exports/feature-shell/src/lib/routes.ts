import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DataExportsStore } from '@marketplace/reporting/data-exports/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Data taken out as files. */
export const routes = pagesOf(
  {
    domain: 'reporting/data-exports',
    access: 'permission',
    store: DataExportsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'exports',
      title: 'Exports',
      intro: 'Files you asked for.',
    },
    {
      page: 'detail',
      name: 'export-job',
      title: 'Export job',
    },
    {
      page: 'ask',
      name: 'request-an-export',
      title: 'Request an export',
      intro: 'Big exports run in the background.',
      submit: 'Request it',
      done: 'The export is running. We tell you when it is ready.',
      steps: [
        {
          name: 'Data',
          schema: {
            fields: [
              {
                name: 'answerExport',
                label: 'What to export',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Orders',
                  'Listings',
                  'Customers',
                  'Ledger',
                ]),
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'to', label: 'To', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Privacy',
          schema: {
            fields: [
              {
                name: 'leaveOutPersonal',
                label: 'Leave out personal data',
                type: 'yes-no',
              },
              {
                name: 'whyNeed',
                label: 'Why you need it',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'export-volume',
      title: 'Export volume',
      intro: 'How much data leaves, and by whom.',
    },
    {
      page: 'settings',
      name: 'choose-an-export-format',
      title: 'Choose an export format',
      intro: 'So the file opens right the first time.',
      submit: 'Keep the format',
      done: 'Your exports use this format from now on.',
      steps: [
        {
          name: 'File',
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
            ],
          },
        },
        {
          name: 'Locale',
          schema: {
            fields: [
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
      ],
    },
  ],
);
