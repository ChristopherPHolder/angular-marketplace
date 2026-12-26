import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AbuseScreeningStore } from '@marketplace/returns-center/abuse-screening/data-access';

/** Returns that look like a habit, not bad luck. */
export const routes = pagesOf(
  {
    domain: 'returns-center/abuse-screening',
    access: 'permission',
    store: AbuseScreeningStore,
  },
  [
    {
      page: 'list',
      name: 'flagged-returners',
      title: 'Flagged returners',
      intro: 'Accounts with unusual return patterns.',
      views: USER_VIEWS,
      all: 'users',
    },
    {
      page: 'detail',
      name: 'return-risk-case',
      title: 'Return risk case',
      views: USER_VIEWS,
      one: 'user',
      all: 'users',
    },
    {
      page: 'ask',
      name: 'review-a-flagged-return',
      title: 'Review a flagged return',
      intro: 'Look before you judge.',
      submit: 'Record the decision',
      done: 'The decision is noted on the account.',
      about: 'user',
      steps: [
        {
          name: 'Case',
          schema: {
            fields: [
              {
                name: 'returnNumber',
                label: 'Return number',
                type: 'text',
                required: true,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions(['Genuine', 'Watch', 'Abuse']),
              },
            ],
          },
        },
        {
          name: 'Evidence',
          schema: {
            fields: [
              {
                name: 'checked',
                label: 'What you checked',
                type: 'long-text',
                required: true,
              },
              { name: 'tellBuyer', label: 'Tell the buyer', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'abuse-patterns',
      title: 'Abuse patterns',
      intro: 'Signals that turn out right, and those that don’t.',
      views: USER_VIEWS,
      all: 'users',
    },
    {
      page: 'settings',
      name: 'set-return-limits',
      title: 'Set return limits',
      intro: 'Slow down abuse without punishing honest buyers.',
      submit: 'Save the limits',
      done: 'The limits apply to new requests.',
      steps: [
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'returnsAllowedNinety',
                label: 'Returns allowed in ninety days',
                type: 'number',
                required: true,
                min: 1,
                max: 100,
              },
              {
                name: 'shareOrdersReturned',
                label: 'Share of orders returned in percent',
                type: 'number',
                min: 1,
                max: 100,
              },
            ],
          },
        },
        {
          name: 'Action',
          schema: {
            fields: [
              {
                name: 'aboveLimit',
                label: 'Above the limit',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Check by hand',
                  'No free label',
                  'Block new returns',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
