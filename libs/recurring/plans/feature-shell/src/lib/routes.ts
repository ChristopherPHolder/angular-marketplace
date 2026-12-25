import { pagesOf } from '@marketplace/core/kinds/feature';
import { PlansStore } from '@marketplace/recurring/plans/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** The offers people subscribe to. */
export const routes = pagesOf(
  {
    domain: 'recurring/plans',
    access: 'permission',
    store: PlansStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'subscription-plans',
      title: 'Subscription plans',
      intro: 'Plans on sale, their price and subscribers.',
    },
    {
      page: 'detail',
      name: 'subscription-plan',
      title: 'Subscription plan',
    },
    {
      page: 'create',
      name: 'design-a-plan',
      title: 'Design a plan',
      intro: 'Set the price, period and what is included.',
      submit: 'Save the plan',
      done: 'The plan is saved as a draft.',
    },
    {
      page: 'overview',
      name: 'plan-mix',
      title: 'Plan mix',
      intro: 'Which plans people choose.',
      notes: [
        {
          heading: 'Three is enough',
          text: 'Too many plans make choosing harder.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'compare-plan-changes',
      title: 'Compare plan changes',
      intro: 'See the effect before you change a plan.',
      submit: 'Compare',
      done: 'Here is who would pay more or less.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              { name: 'plan', label: 'Plan', type: 'text', required: true },
              {
                name: 'newMonthlyPrice',
                label: 'New monthly price',
                type: 'number',
                required: true,
                min: 0,
                max: 100000,
              },
              {
                name: 'keepOldPrice',
                label: 'Keep old price for current members',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
