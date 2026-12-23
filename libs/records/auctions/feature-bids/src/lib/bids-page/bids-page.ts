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
  BidLoader,
  BidRepository,
} from '@marketplace/entities/bid/data-access';
import { BID_STATUSES, BidDraft } from '@marketplace/entities/bid/model';
import { BidWays, BidRow } from '@marketplace/entities/bid/ui';

/** Every record of this kind: bids. */
@Component({
  selector: 'records-bids-page',
  imports: [
    Alert,
    BidRow,
    BidWays,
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
  templateUrl: './bids-page.html',
  styleUrl: './bids-page.scss',
})
export class BidsPage {
  private readonly repository = inject(BidRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-placedAt',
    filters: ['status'],
  });
  protected readonly list = inject(BidLoader).list(this.address.request);
  protected readonly orders = [{ value: '-placedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: BID_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Bids',
      description: 'Every record of this kind: bids.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<BidDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
