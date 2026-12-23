import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { ExchangesStore } from '@marketplace/returns-center/exchanges/data-access';
import {
  StockForSwapsOptions,
  readStockForSwapsOptions,
} from '../stock-for-swaps-options';

/** Items that can go out as a replacement. */
@Component({
  selector: 'returns-center-stock-for-swaps-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './stock-for-swaps-widget.html',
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
export class StockForSwapsWidget {
  private readonly widget = injectWidget<StockForSwapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ExchangesStore);
  protected readonly options = readStockForSwapsOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: '-updatedAt',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
