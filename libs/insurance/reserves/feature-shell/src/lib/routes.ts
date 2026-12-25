import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReservesStore } from '@marketplace/insurance/reserves/data-access';
import { LEDGER_ENTRY_VIEWS } from '@marketplace/entities/ledger-entry/ui';

/** Money set aside for claims not yet paid. */
export const routes = pagesOf(
  {
    domain: 'insurance/reserves',
    access: 'permission',
    store: ReservesStore,
    views: LEDGER_ENTRY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'claim-reserves',
      title: 'Claim reserves',
      intro: 'What is set aside, claim by claim.',
      views: CLAIM_VIEWS,
      all: 'claims',
    },
    {
      page: 'detail',
      name: 'claim-reserve',
      title: 'Claim reserve',
    },
    {
      page: 'ask',
      name: 'adjust-a-reserve',
      title: 'Adjust a reserve',
      intro: 'Keep the estimate honest as facts arrive.',
      submit: 'Adjust it',
      done: 'The reserve is updated and logged.',
      steps: [
        {
          name: 'Reserve',
          schema: {
            fields: [
              {
                name: 'claimNumber',
                label: 'Claim number',
                type: 'text',
                required: true,
              },
              {
                name: 'newAmount',
                label: 'New amount',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'ground',
                label: 'Ground',
                type: 'choice',
                required: true,
                options: toOptions([
                  'New evidence',
                  'Assessor report',
                  'Settlement talks',
                  'Claim closed',
                ]),
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'reserve-development',
      title: 'Reserve development',
      intro: 'How early estimates compare with what was paid.',
      views: CLAIM_VIEWS,
      all: 'claims',
    },
    {
      page: 'ask',
      name: 'close-a-reserve-period',
      title: 'Close a reserve period',
      intro: 'Freeze the figures for the books.',
      submit: 'Close the period',
      done: 'The period is locked.',
      steps: [
        {
          name: 'Period',
          schema: {
            fields: [
              { name: 'ends', label: 'Ends on', type: 'date', required: true },
              {
                name: 'checkedBy',
                label: 'Checked by',
                type: 'text',
                required: true,
              },
              {
                name: 'allLargeClaims',
                label: 'All large claims reviewed',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
