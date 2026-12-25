import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StatementsOfReasonsStore } from '@marketplace/trust-safety/statements-of-reasons/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** The reasons we owe people we restrict. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/statements-of-reasons',
    access: 'permission',
    store: StatementsOfReasonsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'statements-of-reasons',
      title: 'Statements of reasons',
      intro: 'Every statement written, sent or waiting.',
    },
    {
      page: 'detail',
      name: 'statement-of-reasons',
      title: 'Statement of reasons',
    },
    {
      page: 'ask',
      name: 'write-a-statement',
      title: 'Write a statement',
      intro: 'State the facts and the rule, in words the person understands.',
      submit: 'Save the statement',
      done: 'The statement is saved and ready to send.',
      steps: [
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'caseNumber',
                label: 'Case number',
                type: 'text',
                required: true,
              },
              {
                name: 'restriction',
                label: 'Restriction',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Removal',
                  'Lower ranking',
                  'Payout hold',
                  'Suspension',
                ]),
              },
            ],
          },
        },
        {
          name: 'Grounds',
          schema: {
            fields: [
              {
                name: 'factsRelied',
                label: 'Facts relied on',
                type: 'long-text',
                required: true,
              },
              {
                name: 'ruleLawBroken',
                label: 'Rule or law broken',
                type: 'text',
                required: true,
              },
              {
                name: 'foundByAutomated',
                label: 'Found by automated means',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'restriction-mix',
      title: 'Restriction mix',
      intro:
        'Which restrictions we use, and how often a machine found the cause.',
    },
    {
      page: 'ask',
      name: 'template-a-statement',
      title: 'Template a statement',
      intro: 'Good wording written once saves time later.',
      submit: 'Keep the template',
      done: 'The template is ready for the next case of this kind.',
      steps: [
        {
          name: 'Template',
          schema: {
            fields: [
              {
                name: 'nameTemplate',
                label: 'Name of the template',
                type: 'text',
                required: true,
              },
              {
                name: 'whichRestriction',
                label: 'For which restriction',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Removal',
                  'Lower ranking',
                  'Payout hold',
                  'Suspension',
                ]),
              },
            ],
          },
        },
        {
          name: 'Text',
          schema: {
            fields: [
              {
                name: 'standardWording',
                label: 'Standard wording',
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
