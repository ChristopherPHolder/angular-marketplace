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
import { CARRIER_STATUSES } from '@marketplace/entities/carrier/model';
import { CarrierWays } from '@marketplace/entities/carrier/ui';
import { RateCardsStore } from '@marketplace/shipping-desk/rate-cards/data-access';
import { RateCardsPageTable } from '../rate-cards-page-table/rate-cards-page-table';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-maxWeight', label: 'Heaviest parcel: highest first' },
  { value: '-onTime', label: 'On time: highest first' },
];
const FILTERS: readonly ListFilter[] = [
  { name: 'status', label: 'Status', options: CARRIER_STATUSES, isMain: true },
];

/** Price lists, current and coming. */
@Component({
  selector: 'shipping-desk-rate-cards-page',
  imports: [
    CarrierWays,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RateCardsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './rate-cards-page.html',
})
export class RateCardsPage {
  private readonly store = inject(RateCardsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    filters: ['status'],
  });
  protected readonly carriers = this.store.carriers(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Rate cards',
      description: 'Price lists, current and coming.',
      isPrivate: true,
    }));
  }
}
