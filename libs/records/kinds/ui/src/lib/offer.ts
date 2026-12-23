import {
  OfferCard,
  OfferHighlight,
  OfferInspector,
  OfferLabel,
  OfferTile,
  OfferWays,
} from '@marketplace/entities/offer/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws offers. */
export const offerViews: RecordViews = {
  input: 'offer',
  inputs: 'offers',
  ways: OfferWays,
  row: OfferCard,
  card: OfferCard,
  label: OfferLabel,
  inspector: OfferInspector,
  looks: [OfferLabel, OfferHighlight, OfferCard, OfferTile],
};
