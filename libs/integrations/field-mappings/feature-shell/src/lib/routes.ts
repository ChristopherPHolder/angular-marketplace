import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FieldMappingsStore } from '@marketplace/integrations/field-mappings/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Which of their fields is which of ours. */
export const routes = pagesOf(
  {
    domain: 'integrations/field-mappings',
    access: 'permission',
    store: FieldMappingsStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'field-mappings',
      title: 'Field mappings',
      intro: 'Translations between other systems and us.',
    },
    {
      page: 'detail',
      name: 'field-mapping',
      title: 'Field mapping',
    },
    {
      page: 'ask',
      name: 'map-two-systems',
      title: 'Map two systems',
      intro: 'Point each of their fields at one of ours.',
      submit: 'Save the mapping',
      done: 'The mapping is saved and used from the next run.',
      steps: [
        {
          name: 'Systems',
          schema: {
            fields: [
              {
                name: 'connectionName',
                label: 'Connection name',
                type: 'text',
                required: true,
              },
              {
                name: 'kindRecord',
                label: 'Kind of record',
                type: 'choice',
                required: true,
                options: toOptions(['Product', 'Order', 'Customer', 'Invoice']),
              },
            ],
          },
        },
        {
          name: 'Fields',
          schema: {
            fields: [
              {
                name: 'onePairEach',
                label: 'One pair on each line',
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
      name: 'mapping-coverage',
      title: 'Mapping coverage',
      intro: 'Fields that are mapped, and data we drop.',
    },
    {
      page: 'ask',
      name: 'add-a-value-translation',
      title: 'Add a value translation',
      intro: 'Their "XL" may be our "Extra large".',
      submit: 'Add it',
      done: 'The translation applies from the next run.',
      steps: [
        {
          name: 'Translation',
          schema: {
            fields: [
              { name: 'field', label: 'Field', type: 'text', required: true },
              {
                name: 'theirValue',
                label: 'Their value',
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
  ],
);
