import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import {
  SELLER_STATUSES,
  SellerDraft,
} from '@marketplace/entities/seller/model';
import { SellerWays, SellerCard } from '@marketplace/entities/seller/ui';

/** Every record of this kind: sellers. */
@Component({
  selector: 'records-sellers-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    SellerCard,
    SellerWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './sellers-page.html',
  styleUrl: './sellers-page.scss',
})
export class SellersPage {
  private readonly repository = inject(SellerRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-rating',
    filters: ['status'],
  });
  protected readonly list = inject(SellerLoader).list(this.address.request);
  protected readonly orders = [{ value: '-rating', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: SELLER_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Sellers',
      description: 'Every record of this kind: sellers.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<SellerDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
