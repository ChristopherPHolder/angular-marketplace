import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MonthEndStore } from '@marketplace/finance/month-end/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Closing the books of a month. */
export const routes = pagesOf(
  {
    domain: 'finance/month-end',
    access: 'permission',
    store: MonthEndStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'closing-checklist',
      title: 'Closing checklist',
      intro: 'What is left to do before the month can be closed.',
      notes: [
        {
          heading: 'The order that works',
          text: 'Match the bank first, then post drafts, then check the tax accounts.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'close-the-month',
      title: 'Close the month',
      intro: 'Once closed, nothing in it can be changed.',
      submit: 'Close the month',
      done: 'The month is closed. Nothing can be changed in it now.',
      steps: [
        {
          name: 'Month',
          schema: {
            fields: [
              {
                name: 'whichMonth',
                label: 'Which month?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'January',
                  'February',
                  'March',
                  'April',
                  'May',
                  'June',
                  'July',
                  'August',
                  'September',
                  'October',
                  'November',
                  'December',
                ]),
              },
            ],
          },
        },
        {
          name: 'Checks',
          schema: {
            fields: [
              {
                name: 'bankMatched',
                label: 'The bank is matched',
                type: 'yes-no',
                required: true,
              },
              {
                name: 'draftsArePosted',
                label: 'Drafts are posted',
                type: 'yes-no',
                required: true,
              },
              {
                name: 'anythingRemember',
                label: 'Anything to remember',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
