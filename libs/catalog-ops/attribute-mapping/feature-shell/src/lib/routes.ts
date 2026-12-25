import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AttributeMappingStore } from '@marketplace/catalog-ops/attribute-mapping/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Turning suppliers' words into ours. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/attribute-mapping',
    access: 'permission',
    store: AttributeMappingStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'attribute-maps',
      title: 'Attribute maps',
      intro: 'Mappings for each category.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'detail',
      name: 'attribute-map',
      title: 'Attribute map',
    },
    {
      page: 'ask',
      name: 'map-an-attribute',
      title: 'Map an attribute',
      intro: 'Teach us what a supplier’s word means.',
      submit: 'Save mapping',
      done: 'Saved. Matching values convert now.',
      steps: [
        {
          name: 'Mapping',
          schema: {
            fields: [
              {
                name: 'sourceName',
                label: 'Source name',
                type: 'text',
                required: true,
              },
              {
                name: 'ourAttribute',
                label: 'Our attribute',
                type: 'text',
                required: true,
              },
              {
                name: 'sourceValue',
                label: 'Source value',
                type: 'text',
                required: true,
              },
              {
                name: 'ourValue',
                label: 'Our value',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'mapping-coverage',
      title: 'Mapping coverage',
      intro: 'How many values are mapped.',
      notes: [
        {
          heading: 'New words',
          text: 'Check unmapped values after every new feed.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'test-a-mapping',
      title: 'Test a mapping',
      intro: 'Try a sample before it changes real data.',
      submit: 'Test it',
      done: 'Here is what comes out.',
      steps: [
        {
          name: 'Test',
          schema: {
            fields: [
              {
                name: 'attribute',
                label: 'Attribute',
                type: 'text',
                required: true,
              },
              {
                name: 'sampleValuesOne',
                label: 'Sample values, one per line',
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
