import { Component, inject } from '@angular/core';
import { LocationsStore } from '@marketplace/company-site/locations/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StoreCard, StoreWays } from '@marketplace/entities/store/ui';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-area', label: 'Square meters: highest first' },
];

/** Our offices and when they are open. */
@Component({
  selector: 'company-site-offices-page',
  imports: [
    Arrangement,
    Each,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    StoreCard,
    StoreWays,
    TextPipe,
  ],
  templateUrl: './offices-page.html',
})
export class OfficesPage {
  private readonly store = inject(LocationsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Offices',
      description: 'Our offices and when they are open.',
    }));
  }
}
