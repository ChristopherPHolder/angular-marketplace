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
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import {
  MarketCard,
  MarketHeader,
  MarketHighlight,
  MarketInspector,
  MarketLabel,
  MarketSummary,
  MarketTile,
  MarketTitlePipe,
} from '@marketplace/entities/market/ui';

/** One record: market, the way it looks across the market. */
@Component({
  selector: 'records-market-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketCard,
    MarketHeader,
    MarketHighlight,
    MarketInspector,
    MarketLabel,
    MarketLink,
    MarketSummary,
    MarketTile,
    MarketTitlePipe,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './market-record-page.html',
  styleUrl: './market-record-page.scss',
})
export class MarketRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(MarketRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(MarketLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Market',
      description: 'One record: market.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Market>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<MarketDraft>),
    );
    this.record.reload();
  }
}
