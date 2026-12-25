import { KindViews } from '@marketplace/core/kinds/util';
import {
  RateCard,
  RATE_CARD_KIND,
} from '@marketplace/entities/rate-card/model';
import { RateCardHighlight } from './rate-card-highlight/rate-card-highlight';

/** What only rate cards have, for the views and pages that all kinds share. */
export const RATE_CARD_VIEWS: KindViews<RateCard> = {
  kind: RATE_CARD_KIND,
  highlight: RateCardHighlight,
};
