import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
} from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleCard,
  AuctionSaleHighlight,
  AuctionSaleInspector,
  AuctionSaleLabel,
  AuctionSaleTitlePipe,
} from '@marketplace/entities/auction-sale/ui';

/** One record: auction, the way it looks across the market. */
@Component({
  selector: 'records-auction-sale-record-page',
  imports: [
    Alert,
    AuctionSaleCard,
    AuctionSaleHighlight,
    AuctionSaleInspector,
    AuctionSaleLabel,
    AuctionSaleTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './auction-sale-record-page.html',
  styleUrl: './auction-sale-record-page.scss',
})
export class AuctionSaleRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(AuctionSaleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(AuctionSaleLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Auction',
      description: 'One record: auction.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<AuctionSale>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<AuctionSaleDraft>),
    );
    this.record.reload();
  }
}
