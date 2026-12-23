import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import {
  RunningLowOptions,
  readRunningLowOptions,
} from '../running-low-options';
import { RunningLowTable } from '../running-low-table/running-low-table';

/** What is down to the amount at which it is ordered again. */
@Component({
  selector: 'warehouse-running-low-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RunningLowTable,
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './running-low-widget.html',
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
export class RunningLowWidget {
  private readonly widget = injectWidget<RunningLowOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StockStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readRunningLowOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({
    sort: 'quantity',
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.stockItems.hasValue()
      ? (this.stockItems.value()?.items ?? [])
      : [];
    const fitting = all.filter(
      ({ quantity, reorderAt }) => quantity <= reorderAt,
    );
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
