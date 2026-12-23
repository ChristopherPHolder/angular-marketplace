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
  BidderLoader,
  BidderRepository,
} from '@marketplace/entities/bidder/data-access';
import {
  BIDDER_STATUSES,
  BidderDraft,
} from '@marketplace/entities/bidder/model';
import { BidderWays, BidderRow } from '@marketplace/entities/bidder/ui';

/** Every record of this kind: bidders. */
@Component({
  selector: 'records-bidders-page',
  imports: [
    Alert,
    BidderRow,
    BidderWays,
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
  templateUrl: './bidders-page.html',
  styleUrl: './bidders-page.scss',
})
export class BiddersPage {
  private readonly repository = inject(BidderRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'paddle',
    filters: ['status'],
  });
  protected readonly list = inject(BidderLoader).list(this.address.request);
  protected readonly orders = [{ value: 'paddle', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: BIDDER_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Bidders',
      description: 'Every record of this kind: bidders.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<BidderDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
