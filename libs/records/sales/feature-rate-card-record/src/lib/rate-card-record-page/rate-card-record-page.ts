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
  RateCardLoader,
  RateCardRepository,
} from '@marketplace/entities/rate-card/data-access';
import { RateCard, RateCardDraft } from '@marketplace/entities/rate-card/model';
import {
  RateCardCard,
  RateCardHighlight,
  RateCardInspector,
  RateCardLabel,
  RateCardTile,
  RateCardTitlePipe,
} from '@marketplace/entities/rate-card/ui';

/** One record: rate card, the way it looks across the market. */
@Component({
  selector: 'records-rate-card-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RateCardCard,
    RateCardHighlight,
    RateCardInspector,
    RateCardLabel,
    RateCardTile,
    RateCardTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './rate-card-record-page.html',
  styleUrl: './rate-card-record-page.scss',
})
export class RateCardRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RateCardRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.sales.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RateCardLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Rate card',
      description: 'One record: rate card.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<RateCard>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RateCardDraft>),
    );
    this.record.reload();
  }
}
