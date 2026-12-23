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
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import {
  StockItem,
  StockItemDraft,
} from '@marketplace/entities/stock-item/model';
import {
  StockItemCard,
  StockItemHighlight,
  StockItemInspector,
  StockItemLabel,
  StockItemTile,
  StockItemTitlePipe,
} from '@marketplace/entities/stock-item/ui';

/** One record: stock item, the way it looks across the market. */
@Component({
  selector: 'records-stock-item-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    StockItemCard,
    StockItemHighlight,
    StockItemInspector,
    StockItemLabel,
    StockItemTile,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-item-record-page.html',
  styleUrl: './stock-item-record-page.scss',
})
export class StockItemRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(StockItemRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(StockItemLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Stock item',
      description: 'One record: stock item.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<StockItem>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<StockItemDraft>),
    );
    this.record.reload();
  }
}
