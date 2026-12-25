import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RepairabilityStore } from '@marketplace/sustainability/repairability/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Helping things last longer. */
export const routes = pagesOf(
  {
    domain: 'sustainability/repairability',
    access: 'permission',
    store: RepairabilityStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'repair-information',
      title: 'Repair information',
      intro: 'Repair guides and parts lists.',
    },
    {
      page: 'detail',
      name: 'repair-sheet',
      title: 'Repair sheet',
    },
    {
      page: 'ask',
      name: 'publish-repair-information',
      title: 'Publish repair information',
      intro: 'Share how to fix a product.',
      submit: 'Publish',
      done: 'The information goes out for review.',
      steps: [
        {
          name: 'Guide',
          schema: {
            fields: [
              {
                name: 'productName',
                label: 'Product name',
                type: 'text',
                required: true,
              },
              {
                name: 'linkManual',
                label: 'Link to the manual',
                type: 'link',
                required: true,
              },
              {
                name: 'skillNeeded',
                label: 'Skill needed',
                type: 'choice',
                options: toOptions(['Anyone', 'Handy', 'Professional']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'repairability-scores',
      title: 'Repairability scores',
      intro: 'How easy our products are to fix.',
      notes: [
        {
          heading: 'Glue is the enemy',
          text: 'Screws can be opened. Glued cases are rarely repaired.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'add-spare-part-links',
      title: 'Add spare part links',
      intro: 'Show where to get the part that breaks.',
      submit: 'Add them',
      done: 'The links are added.',
      steps: [
        {
          name: 'Parts',
          schema: {
            fields: [
              {
                name: 'repairableProduct',
                label: 'Repairable product',
                type: 'text',
                required: true,
              },
              {
                name: 'partName',
                label: 'Part name',
                type: 'text',
                required: true,
              },
              {
                name: 'shopAddress',
                label: 'Shop address',
                type: 'link',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
