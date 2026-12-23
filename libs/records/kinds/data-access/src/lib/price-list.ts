import {
  PriceListLoader,
  PriceListRepository,
} from '@marketplace/entities/price-list/data-access';
import {
  PRICE_LIST_STATUSES,
  PriceList,
  priceListTitle,
} from '@marketplace/entities/price-list/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load price lists, and what is worth knowing about each. */
export const priceListData = recordData<PriceList>({
  loader: PriceListLoader,
  repository: PriceListRepository,
  label: 'Price list',
  failed: 'We couldn’t load the price lists',
  titleOf: priceListTitle,
  sort: 'name',
  statuses: PRICE_LIST_STATUSES,
  choices: { status: PRICE_LIST_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'validFrom', label: 'Valid from', kind: 'date' },
    { name: 'discount', label: 'Off the list price', kind: 'percentage' },
  ],
});
