import {
  PriceListCard,
  PriceListHighlight,
  PriceListInspector,
  PriceListLabel,
  PriceListRow,
  PriceListTile,
  PriceListWays,
} from '@marketplace/entities/price-list/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws price lists. */
export const priceListViews: RecordViews = {
  input: 'priceList',
  inputs: 'priceLists',
  ways: PriceListWays,
  row: PriceListRow,
  card: PriceListCard,
  label: PriceListLabel,
  inspector: PriceListInspector,
  looks: [PriceListLabel, PriceListHighlight, PriceListCard, PriceListTile],
};
