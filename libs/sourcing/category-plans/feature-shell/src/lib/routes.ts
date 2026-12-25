import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CategoryPlansStore } from '@marketplace/sourcing/category-plans/data-access';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';

/** How each kind of spend should be bought. */
export const routes = pagesOf(
  {
    domain: 'sourcing/category-plans',
    access: 'permission',
    store: CategoryPlansStore,
    views: CATEGORY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'category-plans',
      title: 'Category plans',
      intro: 'A plan for each category, and when it is due for review.',
    },
    {
      page: 'detail',
      name: 'category-plan',
      title: 'Category plan',
    },
    {
      page: 'ask',
      name: 'draft-a-category-plan',
      title: 'Draft a category plan',
      intro: 'Set the direction for one kind of spend.',
      submit: 'Save the draft',
      done: 'The draft is saved.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              { name: 'owner', label: 'Owner', type: 'text', required: true },
              {
                name: 'goalYear',
                label: 'Goal for the year',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Market',
          schema: {
            fields: [
              {
                name: 'numberSuppliers',
                label: 'Number of suppliers',
                type: 'number',
                min: 0,
                max: 10000,
              },
              { name: 'mainRisk', label: 'Main risk', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'spend-by-category',
      title: 'Spend by category',
      intro: 'Where the money goes, and how concentrated it is.',
      notes: [
        {
          heading: 'Start at the top',
          text: 'A few categories usually make up most of the spend.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'review-a-category-plan',
      title: 'Review a category plan',
      intro: 'Check whether the plan still holds.',
      submit: 'Record the review',
      done: 'Reviewed. The next date is set.',
      steps: [
        {
          name: 'Review',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'stillValid',
                label: 'Still valid?',
                type: 'choice',
                required: true,
                options: toOptions(['Yes', 'With changes', 'No']),
              },
              {
                name: 'nextReview',
                label: 'Next review',
                type: 'date',
                required: true,
              },
              { name: 'changes', label: 'Changes', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
