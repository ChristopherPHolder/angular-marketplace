import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SavingsStore } from '@marketplace/procurement/savings/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Projects that lower what the company pays. */
export const routes = pagesOf(
  {
    domain: 'procurement/savings',
    access: 'signed-in',
    store: SavingsStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'savings-projects',
      title: 'Savings projects',
      intro: 'Every initiative, its owner and what it should save.',
    },
    {
      page: 'detail',
      name: 'savings-project',
      title: 'Savings project',
    },
    {
      page: 'ask',
      name: 'log-a-saving',
      title: 'Log a saving',
      intro: 'Write down a saving while the numbers are fresh.',
      submit: 'Log it',
      done: 'Logged. Finance can now check it.',
      steps: [
        {
          name: 'Saving',
          schema: {
            fields: [
              {
                name: 'wasNegotiated',
                label: 'What was negotiated?',
                type: 'text',
                required: true,
              },
              {
                name: 'oldYearlyCost',
                label: 'Old yearly cost',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'newYearlyCost',
                label: 'New yearly cost',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
            ],
          },
        },
        {
          name: 'Evidence',
          schema: {
            fields: [
              { name: 'starts', label: 'Starts', type: 'date', required: true },
              {
                name: 'wasMeasured',
                label: 'How it was measured',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'savings-pipeline',
      title: 'Savings pipeline',
      intro: 'Ideas, negotiations and savings already banked.',
      notes: [
        {
          heading: 'Count carefully',
          text: 'A saving counts once it shows up in an invoice.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'validate-a-saving',
      title: 'Validate a saving',
      intro: 'Finance checks the figures before they are reported.',
      submit: 'Confirm the saving',
      done: 'Confirmed. It now counts for the year.',
      steps: [
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'projectName',
                label: 'Project name',
                type: 'text',
                required: true,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Confirmed',
                  'Partly confirmed',
                  'Not confirmed',
                ]),
              },
              {
                name: 'confirmedAmount',
                label: 'Confirmed amount',
                type: 'number',
                min: 0,
                max: 100000000,
              },
              { name: 'comment', label: 'Comment', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
