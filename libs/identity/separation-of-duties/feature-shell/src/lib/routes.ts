import { pagesOf } from '@marketplace/core/kinds/feature';
import { SeparationOfDutiesStore } from '@marketplace/identity/separation-of-duties/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Rights that must not meet in one person. */
export const routes = pagesOf(
  {
    domain: 'identity/separation-of-duties',
    access: 'permission',
    store: SeparationOfDutiesStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'conflict-rules',
      title: 'Conflict rules',
      intro: 'Pairs of rights that may not combine.',
    },
    {
      page: 'detail',
      name: 'conflict-rule',
      title: 'Conflict rule',
    },
    {
      page: 'create',
      name: 'define-a-conflict',
      title: 'Define a conflict',
      intro: 'Who orders should not also approve.',
      submit: 'Save the rule',
      done: 'The rule is saved and checked against everyone.',
    },
    {
      page: 'overview',
      name: 'conflicts-found',
      title: 'Conflicts found',
      intro: 'People who hold two rights that clash.',
    },
    {
      page: 'ask',
      name: 'grant-an-exception',
      title: 'Grant an exception',
      intro: 'Small teams need exceptions. Keep them short.',
      submit: 'Grant it',
      done: 'The exception is logged with its end date.',
      steps: [
        {
          name: 'Exception',
          schema: {
            fields: [
              {
                name: 'accountEMail',
                label: 'Account e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'ruleName',
                label: 'Rule name',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Safeguard',
          schema: {
            fields: [
              {
                name: 'extraControlPlace',
                label: 'Extra control in place',
                type: 'long-text',
                required: true,
              },
              { name: 'ends', label: 'Ends on', type: 'date', required: true },
            ],
          },
        },
      ],
    },
  ],
);
