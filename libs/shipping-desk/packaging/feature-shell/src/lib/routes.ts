import { toOptions } from '@marketplace/core/forms/util';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PackagingStore } from '@marketplace/shipping-desk/packaging/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Boxes and bags, and what goes in them. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/packaging',
    access: 'permission',
    store: PackagingStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'package-types',
      title: 'Package types',
      intro: 'The packaging we stock, with sizes.',
    },
    {
      page: 'detail',
      name: 'package-type',
      title: 'Package type',
    },
    {
      page: 'ask',
      name: 'add-a-package-type',
      title: 'Add a package type',
      intro: 'A box that fits saves postage.',
      submit: 'Add it',
      done: 'Packers can choose it now.',
      steps: [
        {
          name: 'Package',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions(['Box', 'Padded bag', 'Tube', 'Pallet']),
              },
            ],
          },
        },
        {
          name: 'Size',
          schema: {
            fields: [
              {
                name: 'lengthCentimetres',
                label: 'Length in centimetres',
                type: 'number',
                required: true,
                min: 1,
                max: 300,
              },
              {
                name: 'widthCentimetres',
                label: 'Width in centimetres',
                type: 'number',
                required: true,
                min: 1,
                max: 300,
              },
              {
                name: 'heightCentimetres',
                label: 'Height in centimetres',
                type: 'number',
                required: true,
                min: 1,
                max: 300,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'packing-efficiency',
      title: 'Packing efficiency',
      intro: 'How much air we ship, and what it costs.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'settings',
      name: 'assign-packaging-rules',
      title: 'Assign packaging rules',
      intro: 'Suggest the box before someone guesses.',
      submit: 'Save the rules',
      done: 'Packers are now offered the right box first.',
      steps: [
        {
          name: 'Fit',
          schema: {
            fields: [
              {
                name: 'fillLeastPercent',
                label: 'Fill at least percent of the box',
                type: 'number',
                min: 10,
                max: 100,
              },
              {
                name: 'usePaddedBags',
                label: 'Use padded bags under grams',
                type: 'number',
                min: 0,
                max: 5000,
              },
            ],
          },
        },
        {
          name: 'Fragile',
          schema: {
            fields: [
              {
                name: 'fragileGoodsAlways',
                label: 'Fragile goods always boxed',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
