import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GreenClaimsStore } from '@marketplace/sustainability/green-claims/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** Saying only what we can prove. */
export const routes = pagesOf(
  {
    domain: 'sustainability/green-claims',
    access: 'permission',
    store: GreenClaimsStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'environmental-claims',
      title: 'Environmental claims',
      intro: 'Claims made, and their proof.',
    },
    {
      page: 'detail',
      name: 'environmental-claim',
      title: 'Environmental claim',
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
    {
      page: 'ask',
      name: 'substantiate-a-claim',
      title: 'Substantiate a claim',
      intro: 'Attach proof before a green word goes on a listing.',
      submit: 'Send the evidence',
      done: 'The claim is up for review.',
      about: 'listing',
      steps: [
        {
          name: 'Claim',
          schema: {
            fields: [
              {
                name: 'exactWording',
                label: 'Exact wording',
                type: 'text',
                required: true,
              },
              {
                name: 'evidenceLink',
                label: 'Evidence link',
                type: 'link',
                required: true,
              },
              {
                name: 'validUntil',
                label: 'Valid until',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'claim-compliance',
      title: 'Claim compliance',
      intro: 'Which claims lack proof or are running out.',
      notes: [
        {
          heading: 'Vague words',
          text: 'Eco and green mean nothing alone. Say what and how much.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'withdraw-a-claim',
      title: 'Withdraw a claim',
      intro: 'Remove a claim that no longer holds.',
      submit: 'Withdraw',
      done: 'The claim is taken off.',
      about: 'listing',
      steps: [
        {
          name: 'Withdrawal',
          schema: {
            fields: [
              {
                name: 'claimWording',
                label: 'Claim wording',
                type: 'text',
                required: true,
              },
              {
                name: 'whyNoLonger',
                label: 'Why it no longer holds',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
