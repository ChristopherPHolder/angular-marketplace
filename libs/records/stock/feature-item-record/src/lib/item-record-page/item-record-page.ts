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
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemCard,
  ItemHighlight,
  ItemInspector,
  ItemLabel,
  ItemTile,
  ItemTitlePipe,
} from '@marketplace/entities/item/ui';

/** One record: item, the way it looks across the market. */
@Component({
  selector: 'records-item-record-page',
  imports: [
    Alert,
    ErrorMessage,
    ItemCard,
    ItemHighlight,
    ItemInspector,
    ItemLabel,
    ItemTile,
    ItemTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './item-record-page.html',
  styleUrl: './item-record-page.scss',
})
export class ItemRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(ItemRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.stock.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(ItemLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Item',
      description: 'One record: item.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Item>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<ItemDraft>),
    );
    this.record.reload();
  }
}
