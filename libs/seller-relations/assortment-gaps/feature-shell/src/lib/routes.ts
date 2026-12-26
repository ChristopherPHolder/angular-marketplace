import { pagesOf } from '@marketplace/core/kinds/feature';
import { AssortmentGapsStore } from '@marketplace/seller-relations/assortment-gaps/data-access';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';

/** What buyers want and nobody offers. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/assortment-gaps',
    access: 'permission',
    store: AssortmentGapsStore,
    views: CATEGORY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'assortment-gaps',
      title: 'Assortment gaps',
      intro: 'Categories with more searches than listings.',
    },
    {
      page: 'detail',
      name: 'assortment-gap',
      title: 'Assortment gap',
    },
    {
      page: 'ask',
      name: 'request-sellers-for-a-gap',
      title: 'Request sellers for a gap',
      intro: 'Ask for sellers where buyers leave empty-handed.',
      submit: 'Send the request',
      done: 'Recruitment has the request.',
      steps: [
        {
          name: 'Gap',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'buyersLook',
                label: 'What buyers look for',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Goal',
          schema: {
            fields: [
              {
                name: 'sellersWanted',
                label: 'Sellers wanted',
                type: 'number',
                required: true,
                min: 1,
                max: 200,
              },
              { name: 'byWhen', label: 'By when', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'demand-without-supply',
      title: 'Demand without supply',
      intro: 'The searches that found nothing, ranked.',
    },
    {
      page: 'ask',
      name: 'assign-a-gap',
      title: 'Assign a gap',
      intro: 'A gap without a name stays open.',
      submit: 'Assign it',
      done: 'The gap has an owner now.',
      steps: [
        {
          name: 'Assignment',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'ownerEMail',
                label: 'Owner e-mail',
                type: 'email',
                required: true,
              },
              { name: 'reportBack', label: 'Report back on', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
