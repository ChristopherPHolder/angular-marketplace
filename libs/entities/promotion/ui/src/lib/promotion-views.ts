import { KindViews } from '@marketplace/core/kinds/util';
import {
  Promotion,
  PROMOTION_KIND,
} from '@marketplace/entities/promotion/model';
import { PromotionHighlight } from './promotion-highlight/promotion-highlight';

/** What only promotions have, for the views and pages that all kinds share. */
export const PROMOTION_VIEWS: KindViews<Promotion> = {
  kind: PROMOTION_KIND,
  highlight: PromotionHighlight,
};
