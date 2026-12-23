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
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingCard,
  ListingHighlight,
  ListingInspector,
  ListingLabel,
  ListingSponsoredCard,
  ListingTile,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';

/** One record: listing, the way it looks across the market. */
@Component({
  selector: 'records-listing-record-page',
  imports: [
    Alert,
    ErrorMessage,
    ListingCard,
    ListingHighlight,
    ListingInspector,
    ListingLabel,
    ListingSponsoredCard,
    ListingTile,
    ListingTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './listing-record-page.html',
  styleUrl: './listing-record-page.scss',
})
export class ListingRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ListingRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ListingLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Listing',
      description: 'One record: listing.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Listing>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ListingDraft>),
    );
    this.record.reload();
  }
}
