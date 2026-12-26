import { REWARD_VIEWS } from '@marketplace/entities/reward/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProgramTermsStore } from '@marketplace/rewards/program-terms/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** The rules of the programme, in words members accept. */
export const routes = pagesOf(
  {
    domain: 'rewards/program-terms',
    access: 'permission',
    store: ProgramTermsStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'program-terms',
      title: 'Program terms',
      intro: 'Every version of the terms, newest on top.',
    },
    {
      page: 'detail',
      name: 'program-term',
      title: 'Program term',
    },
    {
      page: 'ask',
      name: 'publish-new-terms',
      title: 'Publish new terms',
      intro: 'Change the deal openly, with notice.',
      submit: 'Publish them',
      done: 'Members are asked to accept from the start date.',
      steps: [
        {
          name: 'Terms',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'textTerms',
                label: 'Text of the terms',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Start',
          schema: {
            fields: [
              {
                name: 'forceFrom',
                label: 'In force from',
                type: 'date',
                required: true,
              },
              {
                name: 'acceptanceNeeded',
                label: 'Acceptance needed',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'acceptance-rate',
      title: 'Acceptance rate',
      intro: 'How many members have said yes.',
      views: REWARD_VIEWS,
      all: 'rewards',
    },
    {
      page: 'ask',
      name: 'notify-members-of-a-change',
      title: 'Notify members of a change',
      intro: 'Tell members plainly what changes for them.',
      submit: 'Send the notice',
      done: 'The notice is on its way.',
      steps: [
        {
          name: 'Notice',
          schema: {
            fields: [
              {
                name: 'termsTitle',
                label: 'Terms title',
                type: 'text',
                required: true,
              },
              {
                name: 'different',
                label: 'What is different',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Sending',
          schema: {
            fields: [
              {
                name: 'send',
                label: 'Send to',
                type: 'choice',
                required: true,
                options: toOptions([
                  'All members',
                  'Active this year',
                  'Those who haven’t accepted',
                ]),
              },
              { name: 'alsoByE', label: 'Also by e-mail', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
