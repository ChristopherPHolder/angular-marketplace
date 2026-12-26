import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TranslationsStore } from '@marketplace/product-data/translations/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Items in other languages. */
export const routes = pagesOf(
  {
    domain: 'product-data/translations',
    access: 'permission',
    store: TranslationsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items-to-translate',
      title: 'Items to translate',
      intro: 'Approved items that lack another language.',
      always: { status: 'approved' },
    },
    {
      page: 'ask',
      name: 'translate-an-item',
      title: 'Translate an item',
      intro: 'Translate the meaning, not the words.',
      submit: 'Save the translation',
      done: 'Saved. Someone who speaks it reads it once.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'language',
                label: 'Language',
                type: 'choice',
                required: true,
                options: toOptions(['German', 'French', 'Spanish', 'Italian']),
              },
            ],
          },
        },
        {
          name: 'Texts',
          schema: {
            fields: [
              {
                name: 'translatedName',
                label: 'Translated name',
                type: 'text',
                required: true,
              },
              {
                name: 'translatedDescription',
                label: 'Translated description',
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
