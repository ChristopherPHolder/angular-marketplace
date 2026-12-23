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
  BidderLoader,
  BidderRepository,
} from '@marketplace/entities/bidder/data-access';
import { Bidder, BidderDraft } from '@marketplace/entities/bidder/model';
import {
  BidderCard,
  BidderHighlight,
  BidderInspector,
  BidderLabel,
  BidderTitlePipe,
} from '@marketplace/entities/bidder/ui';

/** One record: bidder, the way it looks across the market. */
@Component({
  selector: 'records-bidder-record-page',
  imports: [
    Alert,
    BidderCard,
    BidderHighlight,
    BidderInspector,
    BidderLabel,
    BidderTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './bidder-record-page.html',
  styleUrl: './bidder-record-page.scss',
})
export class BidderRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(BidderRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.auctions.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(BidderLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Bidder',
      description: 'One record: bidder.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Bidder>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<BidderDraft>),
    );
    this.record.reload();
  }
}
