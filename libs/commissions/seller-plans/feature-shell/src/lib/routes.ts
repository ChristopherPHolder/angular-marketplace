import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellerPlansStore } from '@marketplace/commissions/seller-plans/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** Monthly plans that sellers choose from. */
export const routes = pagesOf(
  {
    domain: 'commissions/seller-plans',
    access: 'permission',
    store: SellerPlansStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-plans',
      title: 'Seller plans',
      intro: 'The plans, their price and what they include.',
    },
    {
      page: 'detail',
      name: 'seller-plan',
      title: 'Seller plan',
    },
    {
      page: 'create',
      name: 'design-a-seller-plan',
      title: 'Design a seller plan',
      intro: 'Decide what sellers get for what they pay.',
      submit: 'Save the plan',
      done: 'The plan is saved as a draft.',
    },
    {
      page: 'overview',
      name: 'plan-adoption',
      title: 'Plan adoption',
      intro: 'Who is on which plan and who moved lately.',
    },
    {
      page: 'ask',
      name: 'move-sellers-to-a-plan',
      title: 'Move sellers to a plan',
      intro: 'Change plans for a group, with fair notice.',
      submit: 'Move them',
      done: 'The sellers are told and switch at the next invoice.',
      steps: [
        {
          name: 'Sellers',
          schema: {
            fields: [
              {
                name: 'sellerNumbers',
                label: 'Seller numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'newPlan',
                label: 'New plan',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Timing',
          schema: {
            fields: [
              {
                name: 'answerSwitch',
                label: 'Switch on',
                type: 'date',
                required: true,
              },
              {
                name: 'noticeSellers',
                label: 'Notice to sellers',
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
