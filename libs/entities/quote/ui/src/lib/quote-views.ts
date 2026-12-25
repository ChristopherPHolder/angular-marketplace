import { KindViews } from '@marketplace/core/kinds/util';
import { Quote, QUOTE_KIND } from '@marketplace/entities/quote/model';
import { QuoteHighlight } from './quote-highlight/quote-highlight';

/** What only quotes have, for the views and pages that all kinds share. */
export const QUOTE_VIEWS: KindViews<Quote> = {
  kind: QUOTE_KIND,
  highlight: QuoteHighlight,
};
