import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PermitsStore } from '@marketplace/seller-success/permits/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** Permission to sell in protected categories. */
export const routes = pagesOf(
  {
    domain: 'seller-success/permits',
    access: 'signed-in',
    store: PermitsStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'category-permits',
      title: 'Category permits',
      intro: 'Permits you hold and their expiry.',
    },
    {
      page: 'detail',
      name: 'category-permit',
      title: 'Category permit',
    },
    {
      page: 'ask',
      name: 'apply-to-sell-a-category',
      title: 'Apply to sell a category',
      intro: 'Some goods need permission first.',
      submit: 'Apply',
      done: 'Your application is in review.',
      steps: [
        {
          name: 'Application',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'businessLicenceLink',
                label: 'Business licence link',
                type: 'link',
                required: true,
              },
              {
                name: 'whereSource',
                label: 'Where do you source it?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'permit-coverage',
      title: 'Permit coverage',
      intro: 'Categories open to you and those still locked.',
      views: CATEGORY_VIEWS,
      all: 'categories',
      notes: [
        {
          heading: 'Start early',
          text: 'Reviews take longer before the holidays.',
        },
      ],
    },
    {
      page: 'change',
      name: 'renew-a-permit',
      title: 'Renew a permit',
      intro: 'Send updated proof before it runs out.',
      submit: 'Renew it',
      done: 'The permit is renewed.',
    },
  ],
);
