import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { VariantsStore } from '@marketplace/catalog-ops/variants/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Sizes and colours of one product. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/variants',
    access: 'permission',
    store: VariantsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'variant-families',
      title: 'Variant families',
      intro: 'Products grouped by family.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'detail',
      name: 'variant-family',
      title: 'Variant family',
    },
    {
      page: 'ask',
      name: 'group-variants',
      title: 'Group variants',
      intro: 'Put products that differ only in size or colour together.',
      submit: 'Group them',
      done: 'Grouped into one family.',
      steps: [
        {
          name: 'Group',
          schema: {
            fields: [
              {
                name: 'familyName',
                label: 'Family name',
                type: 'text',
                required: true,
              },
              {
                name: 'productNumbersOne',
                label: 'Product numbers, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'differBy',
                label: 'Differ by',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Size',
                  'Colour',
                  'Size and colour',
                  'Capacity',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'family-completeness',
      title: 'Family completeness',
      intro: 'Families with gaps in size or colour.',
      notes: [
        {
          heading: 'Fill the gaps',
          text: 'A missing middle size looks like a sold out shop.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'split-a-family',
      title: 'Split a family',
      intro: 'Separate products that do not belong together.',
      submit: 'Split it',
      done: 'The family is split.',
      steps: [
        {
          name: 'Split',
          schema: {
            fields: [
              {
                name: 'familyName',
                label: 'Family name',
                type: 'text',
                required: true,
              },
              {
                name: 'productsMoveOne',
                label: 'Products to move, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'newFamilyName',
                label: 'New family name',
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
