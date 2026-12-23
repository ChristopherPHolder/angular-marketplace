import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { ListFilter } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import { ArchivedListing } from '../archived-listing/archived-listing';

const OVER = 'sold,expired';
const ORDERS: readonly ListOrder[] = [
  { value: '-publishedAt', label: 'Newest first' },
  { value: '-favorites', label: 'Most saved first' },
  { value: '-price', label: 'Highest price first' },
];
const FILTERS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'What happened',
    isMain: true,
    options: [
      { value: 'sold', label: 'Sold' },
      { value: 'expired', label: 'Ran out of time' },
    ],
  },
];

/** What was sold or is over. Good ones are worth offering again. */
@Component({
  selector: 'selling-archived-listings-page',
  imports: [
    ArchivedListing,
    Button,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './archived-listings-page.html',
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class ArchivedListingsPage {
  private readonly permissions = inject(Permissions);

  protected readonly canManage = computed(() =>
    this.permissions.can('selling.inventory.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-publishedAt',
    filters: ['status'],
    pageSize: 12,
  });
  protected readonly list = inject(InventoryStore).list(() => {
    const asked = this.address.request();
    return { ...asked, filters: { status: OVER, ...asked.filters } };
  });
  protected readonly orders = ORDERS;
  protected readonly fields = FILTERS;

  constructor() {
    describePage(() => ({ title: 'Archived listings', isPrivate: true }));
  }
}
