import { pagesOf } from '@marketplace/core/kinds/feature';
import { TimeClockStore } from '@marketplace/staff/time-clock/data-access';
import { TIME_ENTRY_VIEWS } from '@marketplace/entities/time-entry/ui';

/** The hours somebody worked. */
export const routes = pagesOf(
  {
    domain: 'staff/time-clock',
    access: 'permission',
    store: TimeClockStore,
    views: TIME_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-hours',
      title: 'My hours',
      intro: 'Every entry, and whether it is approved.',
    },
    {
      page: 'ask',
      name: 'correct-my-hours',
      title: 'Correct my hours',
      intro: 'Say which day is wrong, and what is right.',
      submit: 'Send the correction',
      done: 'Your lead looks at it. You see it here.',
      steps: [
        {
          name: 'Day',
          schema: {
            fields: [
              {
                name: 'whichDay',
                label: 'Which day?',
                type: 'date',
                required: true,
              },
              {
                name: 'reallyStarted',
                label: 'Really started at',
                type: 'time',
                required: true,
              },
              {
                name: 'reallyEnded',
                label: 'Really ended at',
                type: 'time',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'breakMinutes',
                label: 'Break in minutes',
                type: 'number',
                min: 0,
                max: 240,
              },
              {
                name: 'happened',
                label: 'What happened?',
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
