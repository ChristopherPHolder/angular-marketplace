import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard, ItemRow } from '@marketplace/entities/item/ui';
import { ItemsStore } from '@marketplace/product-data/items/data-access';
import {
  RecentlyChangedItemsOptions,
  readRecentlyChangedItemsOptions,
} from '../recently-changed-items-options';

/** What was changed last. */
@Component({
  selector: 'product-data-recently-changed-items-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './recently-changed-items-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class RecentlyChangedItemsWidget {
  private readonly widget = injectWidget<RecentlyChangedItemsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ItemsStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readRecentlyChangedItemsOptions(
    this.widget.options,
  );
  protected readonly items = this.store.list(() => ({
    sort: '-updatedAt',
    pageSize: this.options.count,
  }));
}
