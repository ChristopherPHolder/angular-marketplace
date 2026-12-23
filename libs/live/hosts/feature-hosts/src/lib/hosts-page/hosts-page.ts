import { Component, inject } from '@angular/core';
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
import { UserCard, UserWays } from '@marketplace/entities/user/ui';
import { HostsStore } from '@marketplace/live/hosts/data-access';

const ORDERS: readonly ListOrder[] = [
  { value: 'name', label: 'From A to Z' },
  { value: '-joinedAt', label: 'Newest first' },
];

/** Who presents shows, and what they sell. */
@Component({
  selector: 'live-hosts-page',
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
    TextPipe,
    UserCard,
    UserWays,
  ],
  templateUrl: './hosts-page.html',
})
export class HostsPage {
  private readonly store = inject(HostsStore);

  protected readonly address = injectListAddress({
    sort: 'name',
    always: { role: 'seller' },
    pageSize: 24,
  });
  protected readonly list = this.store.list(this.address.request);
  protected readonly orders = ORDERS;

  constructor() {
    describePage(() => ({
      title: 'Hosts',
      description: 'Who presents shows, and what they sell.',
    }));
  }
}
