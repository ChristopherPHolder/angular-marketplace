import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LedgerStore } from '@marketplace/finance/ledger/data-access';
import { LatestEntriesCompactRows } from '../latest-entries-compact-rows/latest-entries-compact-rows';
import {
  LatestEntriesOptions,
  readLatestEntriesOptions,
} from '../latest-entries-options';
import { LatestEntriesTable } from '../latest-entries-table/latest-entries-table';

/** What was booked last. */
@Component({
  selector: 'finance-latest-entries-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LatestEntriesCompactRows,
    LatestEntriesTable,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './latest-entries-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((ledgerEntries.hasValue() && !ledgerEntries.value().items.length))`,
  },
})
export class LatestEntriesWidget {
  private readonly widget = injectWidget<LatestEntriesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LedgerStore);
  protected readonly design = this.widget.design ?? 'table';
  protected readonly options = readLatestEntriesOptions(this.widget.options);
  protected readonly ledgerEntries = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
