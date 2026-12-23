import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  RATE_CARD_STATUSES,
  RATE_CARD_ZONE_OPTIONS,
} from '@marketplace/entities/rate-card/model';
import { RateCardWays } from '@marketplace/entities/rate-card/ui';
import { ZonesStore } from '@marketplace/shipping-desk/zones/data-access';
import { ShippingZonesPageTable } from '../shipping-zones-page-table/shipping-zones-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: 'base', label: 'Cheapest first' },
  { value: '-leadDays', label: 'Takes: highest first' },
  { value: '-validFrom', label: 'Newest first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    options: RATE_CARD_STATUSES,
    isMain: true,
  },
  { name: 'zone', label: 'Zone', options: RATE_CARD_ZONE_OPTIONS },
];

/** Areas, fees and delivery days. */
@Component({
  selector: 'shipping-desk-shipping-zones-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RateCardWays,
    ShippingZonesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './shipping-zones-page.html',
})
export class ShippingZonesPage {
  private readonly store = inject(ZonesStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status', 'zone'],
  });
  protected readonly rateCards = this.store.rateCards(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Shipping zones',
      description: 'Areas, fees and delivery days.',
      isPrivate: true,
    }));
  }
}
