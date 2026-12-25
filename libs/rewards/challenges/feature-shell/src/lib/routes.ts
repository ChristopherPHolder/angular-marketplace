import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ChallengesStore } from '@marketplace/rewards/challenges/data-access';
import { CAMPAIGN_VIEWS } from '@marketplace/entities/campaign/ui';

/** Small goals with a prize. */
export const routes = pagesOf(
  {
    domain: 'rewards/challenges',
    access: 'permission',
    store: ChallengesStore,
    views: CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'challenges',
      title: 'Challenges',
      intro: 'What members can try for right now.',
    },
    {
      page: 'detail',
      name: 'challenge',
      title: 'Challenge',
    },
    {
      page: 'ask',
      name: 'launch-a-challenge',
      title: 'Launch a challenge',
      intro: 'Give members a reason to come back this month.',
      submit: 'Launch it',
      done: 'The challenge starts on its first day.',
      steps: [
        {
          name: 'Challenge',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'goal',
                label: 'Goal',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Buy three times',
                  'Write two reviews',
                  'Try a new category',
                  'Visit five days',
                ]),
              },
            ],
          },
        },
        {
          name: 'Prize',
          schema: {
            fields: [
              {
                name: 'pointsFinishing',
                label: 'Points for finishing',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              { name: 'starts', label: 'Starts', type: 'date', required: true },
              { name: 'ends', label: 'Ends', type: 'date', required: true },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'participation',
      title: 'Participation',
      intro: 'Who joined, who finished and where they stopped.',
    },
    {
      page: 'ask',
      name: 'award-a-badge',
      title: 'Award a badge',
      intro: 'Recognise a member outside any challenge.',
      submit: 'Award it',
      done: 'The badge shows on their profile.',
      steps: [
        {
          name: 'Award',
          schema: {
            fields: [
              {
                name: 'memberEMail',
                label: 'Member e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'badge',
                label: 'Badge',
                type: 'choice',
                required: true,
                options: toOptions([
                  'First sale',
                  'Helpful reviewer',
                  'Early bird',
                  'Neighbour',
                ]),
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'fewWordsThem',
                label: 'A few words for them',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
