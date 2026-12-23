import { widgetSettings } from '@marketplace/core/widgets/util';
import { readValuationTeaserOptions } from './valuation-teaser-options';

/** What the studio asks about “Valuation teaser”. */
export const valuationTeaserSettings = widgetSettings(
  readValuationTeaserOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text', type: 'text' },
  ],
);
