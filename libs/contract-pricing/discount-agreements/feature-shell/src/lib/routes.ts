import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DiscountAgreementsStore } from '@marketplace/contract-pricing/discount-agreements/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Discounts promised in writing. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/discount-agreements',
    access: 'permission',
    store: DiscountAgreementsStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'discount-agreements',
      title: 'Discount agreements',
      intro: 'Every agreement, its rate and end date.',
    },
    {
      page: 'detail',
      name: 'discount-agreement',
      title: 'Discount agreement',
    },
    {
      page: 'create',
      name: 'draft-a-discount-agreement',
      title: 'Draft a discount agreement',
      intro: 'Put a promised discount on paper.',
      submit: 'Save the draft',
      done: 'The draft is saved for review.',
    },
    {
      page: 'overview',
      name: 'discount-leakage',
      title: 'Discount leakage',
      intro: 'Discounts given beyond what was agreed.',
      views: PROMOTION_VIEWS,
      all: 'promotions',
      notes: [
        {
          heading: 'Stacking',
          text: 'A promotion on top of an agreed discount can sink the margin.',
        },
      ],
    },
    {
      page: 'change',
      name: 'amend-a-discount',
      title: 'Amend a discount',
      intro: 'Change the rate or the period of a running agreement.',
      submit: 'Save the amendment',
      done: 'Amended. Both sides see the new terms.',
    },
  ],
);
