import { pagesOf } from '@marketplace/core/kinds/feature';
import { PartnersStore } from '@marketplace/marketing/partners/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** People and companies who bring buyers. */
export const routes = pagesOf(
  {
    domain: 'marketing/partners',
    access: 'signed-in',
    store: PartnersStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'partner-program',
      title: 'Partner program',
      intro: 'What partners earn, and who joined lately.',
      notes: [
        {
          heading: 'How it pays',
          text: 'You get a share of the fee for every sale that starts with your link. We pay once a month.',
        },
      ],
    },
    {
      page: 'list',
      name: 'partners',
      title: 'Partners',
      intro: 'Everyone in the program.',
    },
    {
      page: 'detail',
      name: 'partner',
      title: 'Partner',
    },
    {
      page: 'create',
      name: 'become-a-partner',
      title: 'Become a partner',
      intro: 'Tell us who you reach, and how.',
      submit: 'Send the application',
      done: 'Thank you. We answer within a week.',
    },
  ],
);
