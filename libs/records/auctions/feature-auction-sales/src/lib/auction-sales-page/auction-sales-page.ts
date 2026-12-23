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
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';
import {
  AUCTION_SALE_STATUSES,
  AuctionSaleDraft,
} from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleWays,
  AuctionSaleRow,
} from '@marketplace/entities/auction-sale/ui';

/** Every record of this kind: auctions. */
@Component({
  selector: 'records-auction-sales-page',
  imports: [
    Alert,
    AuctionSaleRow,
    AuctionSaleWays,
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
  templateUrl: './auction-sales-page.html',
  styleUrl: './auction-sales-page.scss',
})
export class AuctionSalesPage {
  private readonly repository = inject(AuctionSaleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'startsAt',
    filters: ['status'],
  });
  protected readonly list = inject(AuctionSaleLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'startsAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: AUCTION_SALE_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Auctions',
      description: 'Every record of this kind: auctions.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<AuctionSaleDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
