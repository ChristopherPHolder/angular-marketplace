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
  BidLoader,
  BidRepository,
} from '@marketplace/entities/bid/data-access';
import { Bid, BidDraft } from '@marketplace/entities/bid/model';
import {
  BidCard,
  BidHighlight,
  BidInspector,
  BidLabel,
  BidTitlePipe,
} from '@marketplace/entities/bid/ui';

/** One record: bid, the way it looks across the market. */
@Component({
  selector: 'records-bid-record-page',
  imports: [
    Alert,
    BidCard,
    BidHighlight,
    BidInspector,
    BidLabel,
    BidTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './bid-record-page.html',
  styleUrl: './bid-record-page.scss',
})
export class BidRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(BidRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(BidLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Bid',
      description: 'One record: bid.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Bid>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<BidDraft>),
    );
    this.record.reload();
  }
}
