import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { ReorderingStore } from '@marketplace/purchasing/reordering/data-access';
import {
  ReorderSuggestionsOptions,
  readReorderSuggestionsOptions,
} from '../reorder-suggestions-options';

/** What is low enough to order again. */
@Component({
  selector: 'purchasing-reorder-suggestions-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './reorder-suggestions-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class ReorderSuggestionsWidget {
  private readonly widget = injectWidget<ReorderSuggestionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReorderingStore);
  protected readonly options = readReorderSuggestionsOptions(
    this.widget.options,
  );
  protected readonly stockItems = this.store.list(() => ({
    sort: 'quantity',
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.stockItems.hasValue()
      ? (this.stockItems.value()?.items ?? [])
      : [];
    const fitting = all.filter(
      ({ quantity, onOrder, reorderAt }) => quantity + onOrder <= reorderAt,
    );
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
