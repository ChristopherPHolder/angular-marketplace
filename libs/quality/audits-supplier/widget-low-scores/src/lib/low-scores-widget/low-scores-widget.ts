import { Component, inject } from '@angular/core';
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
  SupplierLabel,
  SupplierTitlePipe,
} from '@marketplace/entities/supplier/ui';
import { AuditsSupplierStore } from '@marketplace/quality/audits-supplier/data-access';
import { LowScoresOptions, readLowScoresOptions } from '../low-scores-options';

/** Suppliers that deliver late. */
@Component({
  selector: 'quality-low-scores-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    SupplierLabel,
    SupplierTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './low-scores-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class LowScoresWidget {
  private readonly widget = injectWidget<LowScoresOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuditsSupplierStore);
  protected readonly options = readLowScoresOptions(this.widget.options);
  protected readonly suppliers = this.store.suppliers(() => ({
    sort: 'onTime',
    pageSize: this.options.count,
  }));
}
