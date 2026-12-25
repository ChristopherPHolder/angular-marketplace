import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProductFootprintStore } from '@marketplace/sustainability/product-footprint/data-access';
import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';

/** What each product costs the climate. */
export const routes = pagesOf(
  {
    domain: 'sustainability/product-footprint',
    access: 'permission',
    store: ProductFootprintStore,
    views: CERTIFICATE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-footprints',
      title: 'Product footprints',
      intro: 'Declared footprints.',
    },
    {
      page: 'detail',
      name: 'product-footprint',
      title: 'Product footprint',
    },
    {
      page: 'ask',
      name: 'declare-a-footprint',
      title: 'Declare a footprint',
      intro: 'State the footprint of an item and how it was found.',
      submit: 'Declare it',
      done: 'The footprint is recorded.',
      steps: [
        {
          name: 'Declaration',
          schema: {
            fields: [
              {
                name: 'productNumber',
                label: 'Product number',
                type: 'text',
                required: true,
              },
              {
                name: 'kilogramsCo2',
                label: 'Kilograms of CO2',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'method',
                label: 'Method',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Measured',
                  'Supplier data',
                  'Industry average',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'footprint-coverage',
      title: 'Footprint coverage',
      intro: 'How many products have a figure.',
      notes: [
        {
          heading: 'Big sellers first',
          text: 'A hundred items often make up most of the total.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'compare-materials',
      title: 'Compare materials',
      intro: 'See what a change of material would mean.',
      submit: 'Compare',
      done: 'Here is what we found.',
      steps: [
        {
          name: 'Materials',
          schema: {
            fields: [
              {
                name: 'currentMaterial',
                label: 'Current material',
                type: 'text',
                required: true,
              },
              {
                name: 'alternativeMaterial',
                label: 'Alternative material',
                type: 'text',
                required: true,
              },
              {
                name: 'weightGrams',
                label: 'Weight in grams',
                type: 'number',
                min: 1,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
  ],
);
