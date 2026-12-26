import { toOptions } from '@marketplace/core/forms/util';
import { COVER_VIEWS } from '@marketplace/entities/cover/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ClaimsHandlingStore } from '@marketplace/insurance/claims-handling/data-access';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Losses reported, and what we pay. */
export const routes = pagesOf(
  {
    domain: 'insurance/claims-handling',
    access: 'permission',
    store: ClaimsHandlingStore,
    views: CLAIM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'cover-claims',
      title: 'Cover claims',
      intro: 'Claims by state and age.',
    },
    {
      page: 'detail',
      name: 'cover-claim-file',
      title: 'Cover claim file',
    },
    {
      page: 'ask',
      name: 'report-a-loss',
      title: 'Report a loss',
      intro: 'Tell us what happened while it is fresh.',
      submit: 'Report it',
      done: 'Your claim is in. We answer within two working days.',
      steps: [
        {
          name: 'Loss',
          schema: {
            fields: [
              {
                name: 'coverNumber',
                label: 'Cover number',
                type: 'text',
                required: true,
              },
              {
                name: 'dayHappened',
                label: 'Day it happened',
                type: 'date',
                required: true,
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions(['Damage', 'Theft', 'Loss', 'Breakdown']),
              },
            ],
          },
        },
        {
          name: 'Story',
          schema: {
            fields: [
              {
                name: 'happened',
                label: 'What happened',
                type: 'long-text',
                required: true,
              },
              {
                name: 'estimatedCost',
                label: 'Estimated cost',
                type: 'number',
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'claim-pipeline',
      title: 'Claim pipeline',
      intro: 'Claims at each stage, and the money in them.',
      views: COVER_VIEWS,
      all: 'covers',
    },
    {
      page: 'ask',
      name: 'record-a-settlement',
      title: 'Record a settlement',
      intro: 'Close a claim with what was agreed.',
      submit: 'Record it',
      done: 'The payment is queued.',
      steps: [
        {
          name: 'Settlement',
          schema: {
            fields: [
              {
                name: 'claimNumber',
                label: 'Claim number',
                type: 'text',
                required: true,
              },
              {
                name: 'amountPaid',
                label: 'Amount paid',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'method',
                label: 'Method',
                type: 'choice',
                required: true,
                options: toOptions(['Payment', 'Repair', 'Replacement']),
              },
              {
                name: 'finalSettlement',
                label: 'Final settlement',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
