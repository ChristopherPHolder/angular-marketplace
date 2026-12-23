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
  StockMovementLoader,
  StockMovementRepository,
} from '@marketplace/entities/stock-movement/data-access';
import {
  StockMovement,
  StockMovementDraft,
} from '@marketplace/entities/stock-movement/model';
import {
  StockMovementCard,
  StockMovementHighlight,
  StockMovementInspector,
  StockMovementLabel,
  StockMovementTile,
  StockMovementTitlePipe,
} from '@marketplace/entities/stock-movement/ui';

/** One record: stock movement, the way it looks across the market. */
@Component({
  selector: 'records-stock-movement-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    StockMovementCard,
    StockMovementHighlight,
    StockMovementInspector,
    StockMovementLabel,
    StockMovementTile,
    StockMovementTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-movement-record-page.html',
  styleUrl: './stock-movement-record-page.scss',
})
export class StockMovementRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(StockMovementRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(StockMovementLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Stock movement',
      description: 'One record: stock movement.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<StockMovement>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<StockMovementDraft>),
    );
    this.record.reload();
  }
}
