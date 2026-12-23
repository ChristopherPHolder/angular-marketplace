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
import { ADDRESS_USE_OPTIONS } from '@marketplace/entities/address/model';
import { AddressWays } from '@marketplace/entities/address/ui';
import { DropOffStore } from '@marketplace/returns-center/drop-off/data-access';
import { DropOffLocationsPageTable } from '../drop-off-locations-page-table/drop-off-locations-page-table';

const ORDERS: readonly ListOrder[] = [{ value: 'label', label: 'From A to Z' }];
const FILTERS: readonly ListFilter[] = [
  { name: 'use', label: 'Used for', options: ADDRESS_USE_OPTIONS },
];

/** Where a parcel can be given in. */
@Component({
  selector: 'returns-center-drop-off-locations-page',
  imports: [
    AddressWays,
    DropOffLocationsPageTable,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './drop-off-locations-page.html',
})
export class DropOffLocationsPage {
  private readonly store = inject(DropOffStore);

  protected readonly address = injectListAddress({
    sort: 'label',
    filters: ['use'],
  });
  protected readonly addresses = this.store.addresses(this.address.request);
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({
      title: 'Drop-off locations',
      description: 'Where a parcel can be given in.',
      isPrivate: true,
    }));
  }
}
