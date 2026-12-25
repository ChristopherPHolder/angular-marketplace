import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StandardsStore } from '@marketplace/quality/standards/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** The rules products must meet. */
export const routes = pagesOf(
  {
    domain: 'quality/standards',
    access: 'permission',
    store: StandardsStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-standards',
      title: 'Product standards',
      intro: 'Standards we follow, by product group.',
    },
    {
      page: 'detail',
      name: 'product-standard',
      title: 'Product standard',
    },
    {
      page: 'create',
      name: 'adopt-a-standard',
      title: 'Adopt a standard',
      intro: 'Add a rule that products must meet from now on.',
      submit: 'Adopt it',
      done: 'The standard is in force.',
    },
    {
      page: 'overview',
      name: 'standard-coverage',
      title: 'Standard coverage',
      intro: 'Which products are covered by which rules.',
      notes: [
        {
          heading: 'Law changes',
          text: 'Note the date a new rule starts, and count back for old stock.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assess-a-gap',
      title: 'Assess a gap',
      intro: 'Compare what we do with what the standard asks.',
      submit: 'Save the assessment',
      done: 'The gap is noted.',
      steps: [
        {
          name: 'Gap',
          schema: {
            fields: [
              {
                name: 'standardName',
                label: 'Standard name',
                type: 'text',
                required: true,
              },
              {
                name: 'missing',
                label: 'What is missing?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'effort',
                label: 'Effort',
                type: 'choice',
                options: toOptions(['Small', 'Medium', 'Large']),
              },
            ],
          },
        },
      ],
    },
  ],
);
