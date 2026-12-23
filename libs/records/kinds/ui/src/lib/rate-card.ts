import {
  RateCardCard,
  RateCardHighlight,
  RateCardInspector,
  RateCardLabel,
  RateCardRow,
  RateCardTile,
  RateCardWays,
} from '@marketplace/entities/rate-card/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws rate cards. */
export const rateCardViews: RecordViews = {
  input: 'rateCard',
  inputs: 'rateCards',
  ways: RateCardWays,
  row: RateCardRow,
  card: RateCardCard,
  label: RateCardLabel,
  inspector: RateCardInspector,
  looks: [RateCardLabel, RateCardHighlight, RateCardCard, RateCardTile],
};
