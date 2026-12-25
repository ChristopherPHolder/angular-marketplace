import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';
import { API_REQUEST_VIEWS } from '@marketplace/entities/api-request/ui';

/** Who calls our interface, and how much. */
export const routes = pagesOf(
  {
    domain: 'integrations/api-usage',
    access: 'permission',
    store: ApiUsageStore,
    views: API_REQUEST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'consumers',
      title: 'Consumers',
      intro: 'Recent calls, with who made them.',
    },
    {
      page: 'detail',
      name: 'consumer-usage',
      title: 'Consumer usage',
    },
    {
      page: 'ask',
      name: 'set-a-quota-for-a-consumer',
      title: 'Set a quota for a consumer',
      intro: 'A fair limit keeps the interface quick for everybody.',
      submit: 'Set the quota',
      done: 'The quota applies within a minute.',
      steps: [
        {
          name: 'Consumer',
          schema: {
            fields: [
              {
                name: 'keyName',
                label: 'Key name',
                type: 'text',
                required: true,
              },
              {
                name: 'requestsPerMinute',
                label: 'Requests per minute',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'Extra',
          schema: {
            fields: [
              {
                name: 'requestsPerDay',
                label: 'Requests per day',
                type: 'number',
                min: 1,
                max: 100000000,
              },
              {
                name: 'warnThemPercent',
                label: 'Warn them at percent',
                type: 'number',
                min: 50,
                max: 100,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'traffic',
      title: 'Traffic',
      intro: 'Calls, errors and response times.',
    },
    {
      page: 'ask',
      name: 'block-a-consumer',
      title: 'Block a consumer',
      intro: 'Stop a caller that does harm.',
      submit: 'Block them',
      done: 'Their key is refused from now.',
      steps: [
        {
          name: 'Consumer',
          schema: {
            fields: [
              {
                name: 'keyName',
                label: 'Key name',
                type: 'text',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Abuse',
                  'Unpaid',
                  'Leaked key',
                  'Broken client',
                ]),
              },
            ],
          },
        },
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'theyAreTold',
                label: 'What they are told',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
