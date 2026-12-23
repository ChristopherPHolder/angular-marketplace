import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListPages, ListToolbar } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AddressLoader } from '@marketplace/entities/address/data-access';
import { AddressWays, AddressCard } from '@marketplace/entities/address/ui';

/** Every record of this kind: addresses. */
@Component({
  selector: 'records-addresses-page',
  imports: [
    AddressCard,
    AddressWays,
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './addresses-page.html',
  styleUrl: './addresses-page.scss',
})
export class AddressesPage {
  protected readonly address = injectListAddress({
    sort: 'label',
    filters: [],
  });
  protected readonly list = inject(AddressLoader).list(this.address.request);
  protected readonly orders = [{ value: 'label', label: 'Usual order' }];

  constructor() {
    describePage(() => ({
      title: 'Addresses',
      description: 'Every record of this kind: addresses.',
      isPrivate: true,
    }));
  }
}
