import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccountRiskStore } from '@marketplace/trust-safety/account-risk/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Accounts that behave like trouble. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/account-risk',
    access: 'permission',
    store: AccountRiskStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'risky-accounts',
      title: 'Risky accounts',
      intro: 'Accounts with signals worth a look.',
    },
    {
      page: 'detail',
      name: 'account-risk-file',
      title: 'Account risk file',
    },
    {
      page: 'ask',
      name: 'restrict-an-account',
      title: 'Restrict an account',
      intro: 'Limit only as much as the risk asks for.',
      submit: 'Restrict it',
      done: 'The restriction is active and the owner is told why.',
      about: 'user',
      steps: [
        {
          name: 'Account',
          schema: {
            fields: [
              {
                name: 'accountEMail',
                label: 'Account e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'restriction',
                label: 'Restriction',
                type: 'choice',
                required: true,
                options: toOptions([
                  'No new listings',
                  'No purchases',
                  'No messages',
                  'Full block',
                ]),
              },
            ],
          },
        },
        {
          name: 'Why and how long',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
              {
                name: 'liftAutomatically',
                label: 'Lift automatically on',
                type: 'date',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'risk-signals',
      title: 'Risk signals',
      intro: 'Which signals fire and how often they are right.',
    },
    {
      page: 'ask',
      name: 'set-a-risk-rule',
      title: 'Set a risk rule',
      intro: 'Turn a pattern you keep seeing into a rule.',
      submit: 'Save the rule',
      done: 'The rule watches new activity from now on.',
      about: 'user',
      steps: [
        {
          name: 'Pattern',
          schema: {
            fields: [
              {
                name: 'ruleName',
                label: 'Rule name',
                type: 'text',
                required: true,
              },
              {
                name: 'signal',
                label: 'Signal',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Many failed sign-ins',
                  'Shared device',
                  'Sudden sales spike',
                  'Chargebacks',
                ]),
              },
            ],
          },
        },
        {
          name: 'Reaction',
          schema: {
            fields: [
              {
                name: 'threshold',
                label: 'Threshold',
                type: 'number',
                required: true,
                min: 1,
                max: 1000,
              },
              {
                name: 'then',
                label: 'Then',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Flag it',
                  'Ask for verification',
                  'Block payouts',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
