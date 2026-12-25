import { pagesOf } from '@marketplace/core/kinds/feature';
import { ErrorQueueStore } from '@marketplace/integrations/error-queue/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Messages that didn't get through. */
export const routes = pagesOf(
  {
    domain: 'integrations/error-queue',
    access: 'permission',
    store: ErrorQueueStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'failed-messages',
      title: 'Failed messages',
      intro: 'What bounced, oldest first.',
    },
    {
      page: 'detail',
      name: 'failed-message',
      title: 'Failed message',
    },
    {
      page: 'ask',
      name: 'repair-a-message',
      title: 'Repair a message',
      intro: 'Fix the data and let it through.',
      submit: 'Send it again',
      done: 'The repaired message is queued.',
      about: 'case',
      steps: [
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'messageNumber',
                label: 'Message number',
                type: 'text',
                required: true,
              },
              {
                name: 'correctedContent',
                label: 'Corrected content',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'wasWrong',
                label: 'What was wrong',
                type: 'text',
                required: true,
              },
              {
                name: 'fixMappingToo',
                label: 'Fix the mapping too',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'error-patterns',
      title: 'Error patterns',
      intro: 'The errors that come back again and again.',
    },
    {
      page: 'settings',
      name: 'set-retry-rules',
      title: 'Set retry rules',
      intro: 'Most errors pass if you wait a little.',
      submit: 'Save the rules',
      done: 'Failed messages are retried this way from now on.',
      steps: [
        {
          name: 'Retries',
          schema: {
            fields: [
              {
                name: 'manyAttempts',
                label: 'How many attempts',
                type: 'number',
                min: 0,
                max: 20,
              },
              {
                name: 'minutesBetweenAttempts',
                label: 'Minutes between attempts',
                type: 'number',
                min: 1,
                max: 1440,
              },
            ],
          },
        },
        {
          name: 'Escalation',
          schema: {
            fields: [
              {
                name: 'tellTeamAfter',
                label: 'Tell the team after how many failures',
                type: 'number',
                min: 1,
                max: 100,
              },
              {
                name: 'stopWrongData',
                label: 'Stop on wrong data',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
