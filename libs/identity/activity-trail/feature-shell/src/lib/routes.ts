import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ActivityTrailStore } from '@marketplace/identity/activity-trail/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** A record of who did what. */
export const routes = pagesOf(
  {
    domain: 'identity/activity-trail',
    access: 'permission',
    store: ActivityTrailStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'audit-events',
      title: 'Audit events',
      intro: 'Reports drawn from the trail.',
    },
    {
      page: 'detail',
      name: 'audit-event',
      title: 'Audit event',
    },
    {
      page: 'ask',
      name: 'export-the-trail',
      title: 'Export the trail',
      intro: 'Give auditors the records they ask for.',
      submit: 'Prepare the export',
      done: 'The export is being built. We tell you when it is ready.',
      about: 'user',
      steps: [
        {
          name: 'Range',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'to', label: 'To', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Format',
          schema: {
            fields: [
              {
                name: 'fileType',
                label: 'File type',
                type: 'choice',
                required: true,
                options: toOptions(['CSV', 'JSON']),
              },
              {
                name: 'onlySensitiveActions',
                label: 'Only sensitive actions',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'activity-overview',
      title: 'Activity overview',
      intro: 'Sensitive actions and unusual hours.',
    },
    {
      page: 'settings',
      name: 'set-a-retention-period',
      title: 'Set a retention period',
      intro: 'Long enough to investigate, short enough to respect people.',
      submit: 'Keep the period',
      done: 'Older entries are deleted after this period.',
      steps: [
        {
          name: 'Keep',
          schema: {
            fields: [
              {
                name: 'monthsKeepSensitive',
                label: 'Months to keep sensitive actions',
                type: 'number',
                min: 6,
                max: 120,
              },
              {
                name: 'monthsKeepSign',
                label: 'Months to keep sign-ins',
                type: 'number',
                min: 1,
                max: 36,
              },
            ],
          },
        },
        {
          name: 'Legal',
          schema: {
            fields: [
              {
                name: 'anonymiseNamesAfterwards',
                label: 'Anonymise names afterwards',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
