import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TrialsStore } from '@marketplace/recurring/trials/data-access';
import { SUBSCRIPTION_VIEWS } from '@marketplace/entities/subscription/ui';

/** Trying before paying. */
export const routes = pagesOf(
  {
    domain: 'recurring/trials',
    access: 'permission',
    store: TrialsStore,
    views: SUBSCRIPTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'free-trials',
      title: 'Free trials',
      intro: 'Trials running and ending soon.',
    },
    {
      page: 'detail',
      name: 'free-trial',
      title: 'Free trial',
      views: USER_VIEWS,
      one: 'user',
      all: 'users',
    },
    {
      page: 'settings',
      name: 'set-up-a-trial',
      title: 'Set up a trial',
      intro: 'Decide how trials work.',
      submit: 'Save trial settings',
      done: 'Saved. New trials use it.',
      steps: [
        {
          name: 'Trial',
          schema: {
            fields: [
              {
                name: 'lengthDays',
                label: 'Length in days',
                type: 'number',
                required: true,
                min: 3,
                max: 90,
              },
              {
                name: 'askCardSign',
                label: 'Ask for a card at sign-up',
                type: 'yes-no',
              },
              {
                name: 'remindDaysBefore',
                label: 'Remind days before end',
                type: 'number',
                min: 1,
                max: 14,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'trial-funnel',
      title: 'Trial funnel',
      intro: 'From sign-up to paying.',
      notes: [
        {
          heading: 'First week',
          text: 'People who try the main feature early usually stay.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'extend-a-trial',
      title: 'Extend a trial',
      intro: 'Give somebody more time to decide.',
      submit: 'Extend it',
      done: 'Extended. They get a message.',
      about: 'user',
      steps: [
        {
          name: 'Extension',
          schema: {
            fields: [
              {
                name: 'personsEMail',
                label: 'Person’s e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'extraDays',
                label: 'Extra days',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
              { name: 'why', label: 'Why?', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
