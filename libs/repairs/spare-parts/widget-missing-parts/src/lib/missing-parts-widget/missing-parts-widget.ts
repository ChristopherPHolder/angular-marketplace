import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  StockItemLabel,
  StockItemTitlePipe,
} from '@marketplace/entities/stock-item/ui';
import { SparePartsStore } from '@marketplace/repairs/spare-parts/data-access';
import {
  MissingPartsOptions,
  readMissingPartsOptions,
} from '../missing-parts-options';

/** Parts that are running short, the fewest first. */
@Component({
  selector: 'repairs-missing-parts-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    StockItemLabel,
    StockItemTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './missing-parts-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class MissingPartsWidget {
  private readonly widget = injectWidget<MissingPartsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SparePartsStore);
  protected readonly options = readMissingPartsOptions(this.widget.options);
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
