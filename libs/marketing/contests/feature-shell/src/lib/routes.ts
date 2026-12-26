import { pagesOf } from '@marketplace/core/kinds/feature';
import { ContestsStore } from '@marketplace/marketing/contests/data-access';
import { MARKETING_CAMPAIGN_VIEWS } from '@marketplace/entities/marketing-campaign/ui';

/** Draws and competitions. */
export const routes = pagesOf(
  {
    domain: 'marketing/contests',
    access: 'permission',
    store: ContestsStore,
    views: MARKETING_CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'contests',
      title: 'Contests',
      intro: 'Running and past contests.',
    },
    {
      page: 'detail',
      name: 'contest',
      title: 'Contest',
    },
    {
      page: 'create',
      name: 'set-up-a-contest',
      title: 'Set up a contest',
      intro: 'Write the rules so that nobody has to ask.',
      submit: 'Create the contest',
      done: 'The contest is saved as a draft.',
    },
    {
      page: 'ask',
      name: 'take-part',
      title: 'Take part',
      intro: 'One entry per person. Taking part costs nothing.',
      submit: 'Take part',
      done: 'You are in. We write to you if you win.',
      about: 'user',
      steps: [
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Your name',
                type: 'text',
                required: true,
              },
              {
                name: 'email',
                label: 'Your email',
                type: 'email',
                required: true,
              },
              {
                name: 'whyShouldBe',
                label: 'Why should it be you?',
                type: 'long-text',
              },
              {
                name: 'iHaveRead',
                label: 'I have read the rules',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
