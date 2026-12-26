import { toOptions } from '@marketplace/core/forms/util';
import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BirthdaysStore } from '@marketplace/rewards/birthdays/data-access';
import { CAMPAIGN_VIEWS } from '@marketplace/entities/campaign/ui';

/** Something small for a day that matters. */
export const routes = pagesOf(
  {
    domain: 'rewards/birthdays',
    access: 'permission',
    store: BirthdaysStore,
    views: CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'milestone-rewards',
      title: 'Milestone rewards',
      intro: 'Presents for birthdays and anniversaries.',
    },
    {
      page: 'detail',
      name: 'milestone-reward',
      title: 'Milestone reward',
    },
    {
      page: 'ask',
      name: 'create-a-milestone-reward',
      title: 'Create a milestone reward',
      intro: 'Choose an occasion and a present.',
      submit: 'Create it',
      done: 'It will be sent when the day comes.',
      about: 'user',
      steps: [
        {
          name: 'Occasion',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'answerFor',
                label: 'For',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Birthday',
                  'First anniversary',
                  'Tenth order',
                  'Hundredth sale',
                ]),
              },
            ],
          },
        },
        {
          name: 'Present',
          schema: {
            fields: [
              {
                name: 'points',
                label: 'Points',
                type: 'number',
                min: 0,
                max: 100000,
              },
              {
                name: 'voucherValue',
                label: 'Voucher value',
                type: 'number',
                min: 0,
                max: 500,
              },
              {
                name: 'validDays',
                label: 'Valid for days',
                type: 'number',
                required: true,
                min: 1,
                max: 365,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'milestone-uptake',
      title: 'Milestone uptake',
      intro: 'How many open and use their present.',
      views: USER_VIEWS,
      all: 'users',
    },
    {
      page: 'ask',
      name: 'exclude-members',
      title: 'Exclude members',
      intro: 'Some people would rather not be reminded.',
      submit: 'Exclude them',
      done: 'They get no more milestone messages.',
      about: 'user',
      steps: [
        {
          name: 'Member',
          schema: {
            fields: [
              {
                name: 'memberEMail',
                label: 'Member e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'whichOccasion',
                label: 'Which occasion',
                type: 'choice',
                options: toOptions(['All', 'Birthday', 'Anniversaries']),
              },
              {
                name: 'askedByMember',
                label: 'Asked for by the member',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
