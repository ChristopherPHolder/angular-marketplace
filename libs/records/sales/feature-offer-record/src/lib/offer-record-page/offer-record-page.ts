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
  OfferLoader,
  OfferRepository,
} from '@marketplace/entities/offer/data-access';
import { Offer, OfferDraft } from '@marketplace/entities/offer/model';
import {
  OfferCard,
  OfferHighlight,
  OfferInspector,
  OfferLabel,
  OfferTile,
  OfferTitlePipe,
} from '@marketplace/entities/offer/ui';

/** One record: offer, the way it looks across the market. */
@Component({
  selector: 'records-offer-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    OfferCard,
    OfferHighlight,
    OfferInspector,
    OfferLabel,
    OfferTile,
    OfferTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './offer-record-page.html',
  styleUrl: './offer-record-page.scss',
})
export class OfferRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(OfferRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(OfferLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Offer',
      description: 'One record: offer.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Offer>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<OfferDraft>),
    );
    this.record.reload();
  }
}
