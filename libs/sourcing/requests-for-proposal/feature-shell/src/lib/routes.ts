import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RequestsForProposalStore } from '@marketplace/sourcing/requests-for-proposal/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Formal proposals with price and terms. */
export const routes = pagesOf(
  {
    domain: 'sourcing/requests-for-proposal',
    access: 'permission',
    store: RequestsForProposalStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'proposal-requests',
      title: 'Proposal requests',
      intro: 'Open and closed requests for proposals.',
    },
    {
      page: 'detail',
      name: 'proposal-request',
      title: 'Proposal request',
    },
    {
      page: 'ask',
      name: 'write-a-proposal-request',
      title: 'Write a proposal request',
      intro: 'Give every bidder the same brief.',
      submit: 'Send it out',
      done: 'Sent. Proposals arrive in one place.',
      steps: [
        {
          name: 'Brief',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'shouldBeDelivered',
                label: 'What should be delivered?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'deadline',
                label: 'Deadline',
                type: 'date',
                required: true,
              },
              {
                name: 'priceWeightPercent',
                label: 'Price weight in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
              {
                name: 'allowQuestions',
                label: 'Allow questions',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'proposal-comparison',
      title: 'Proposal comparison',
      intro: 'Proposals next to each other, weighted by your criteria.',
      notes: [
        {
          heading: 'Compare fairly',
          text: 'Ask every bidder the same clarification, and share the answer.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'evaluate-a-proposal',
      title: 'Evaluate a proposal',
      intro: 'Score one proposal on its own merits before comparing.',
      submit: 'Submit scores',
      done: 'Your scores count towards the ranking.',
      steps: [
        {
          name: 'Evaluation',
          schema: {
            fields: [
              { name: 'bidder', label: 'Bidder', type: 'text', required: true },
              {
                name: 'quality',
                label: 'Quality',
                type: 'number',
                required: true,
                min: 1,
                max: 10,
              },
              {
                name: 'delivery',
                label: 'Delivery',
                type: 'number',
                required: true,
                min: 1,
                max: 10,
              },
              {
                name: 'risk',
                label: 'Risk',
                type: 'choice',
                options: toOptions(['Low', 'Medium', 'High']),
              },
              { name: 'notes', label: 'Notes', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
