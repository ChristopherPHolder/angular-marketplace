import {
  PromotionCard,
  PromotionHighlight,
  PromotionInspector,
  PromotionLabel,
  PromotionWays,
} from '@marketplace/entities/promotion/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws promotions. */
export const promotionViews: RecordViews = {
  input: 'promotion',
  inputs: 'promotions',
  ways: PromotionWays,
  row: PromotionCard,
  card: PromotionCard,
  label: PromotionLabel,
  inspector: PromotionInspector,
  looks: [PromotionLabel, PromotionHighlight, PromotionCard],
};
