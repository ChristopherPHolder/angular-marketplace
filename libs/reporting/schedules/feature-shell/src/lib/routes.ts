import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SchedulesStore } from '@marketplace/reporting/schedules/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** Reports that arrive by themselves. */
export const routes = pagesOf(
  {
    domain: 'reporting/schedules',
    access: 'permission',
    store: SchedulesStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'scheduled-reports',
      title: 'Scheduled reports',
      intro: 'Reports sent on a timetable.',
    },
    {
      page: 'detail',
      name: 'scheduled-report',
      title: 'Scheduled report',
    },
    {
      page: 'ask',
      name: 'schedule-a-report',
      title: 'Schedule a report',
      intro: 'Choose when it should land in the inbox.',
      submit: 'Schedule it',
      done: 'The report arrives as planned.',
      steps: [
        {
          name: 'Report',
          schema: {
            fields: [
              {
                name: 'reportName',
                label: 'Report name',
                type: 'text',
                required: true,
              },
              {
                name: 'often',
                label: 'How often',
                type: 'choice',
                required: true,
                options: toOptions(['Daily', 'Weekly', 'Monthly']),
              },
            ],
          },
        },
        {
          name: 'Delivery',
          schema: {
            fields: [
              { name: 'at', label: 'At', type: 'time' },
              {
                name: 'as',
                label: 'As',
                type: 'choice',
                required: true,
                options: toOptions(['PDF', 'Spreadsheet', 'Link']),
              },
              {
                name: 'skipWhenEmpty',
                label: 'Skip it when empty',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'delivery-success',
      title: 'Delivery success',
      intro: 'Sent, bounced and failed deliveries.',
    },
    {
      page: 'ask',
      name: 'add-recipients',
      title: 'Add recipients',
      intro: 'Add colleagues without building a new schedule.',
      submit: 'Add them',
      done: 'They get the next delivery.',
      steps: [
        {
          name: 'Recipients',
          schema: {
            fields: [
              {
                name: 'scheduleName',
                label: 'Schedule name',
                type: 'text',
                required: true,
              },
              {
                name: 'eMailAddresses',
                label: 'E-mail addresses',
                type: 'long-text',
                required: true,
              },
              {
                name: 'sendLatestOne',
                label: 'Send the latest one now',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
