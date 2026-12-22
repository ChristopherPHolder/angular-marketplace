import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMarketHighlightsOptions } from './market-highlights-options';

/** What the studio asks about “Market highlights”. */
export const markethighlightsSettings = widgetSettings(
  readMarketHighlightsOptions,
  [{ name: 'title', label: 'Heading', type: 'text' }],
);
