import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOpenServiceOffersOptions } from './open-service-offers-options';

/** What the studio asks about “Open service offers”. */
export const openServiceOffersSettings = widgetSettings(
  readOpenServiceOffersOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'count', label: 'How many', type: 'number', min: 1, max: 10 },
  ],
);
