import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCompletenessOfProductsOptions } from './completeness-of-products-options';

/** What the studio asks about “Completeness of products”. */
export const completenessOfProductsSettings = widgetSettings(
  readCompletenessOfProductsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
