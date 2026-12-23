import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPromotionStatusOptions } from './promotion-status-options';

/** What the studio asks about “Promotion status”. */
export const promotionstatusSettings = widgetSettings(
  readPromotionStatusOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'showsNext', label: 'Say which one comes next', type: 'yes-no' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
