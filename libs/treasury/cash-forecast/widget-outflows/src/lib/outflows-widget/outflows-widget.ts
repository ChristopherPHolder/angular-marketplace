import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LedgerEntryRow } from '@marketplace/entities/ledger-entry/ui';
import { CashForecastStore } from '@marketplace/treasury/cash-forecast/data-access';
import { OutflowsOptions, readOutflowsOptions } from '../outflows-options';

/** Entries that are still drafts. */
@Component({
  selector: 'treasury-outflows-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LedgerEntryRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './outflows-widget.html',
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
export class OutflowsWidget {
  private readonly widget = injectWidget<OutflowsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CashForecastStore);
  protected readonly options = readOutflowsOptions(this.widget.options);
  protected readonly ledgerEntries = this.store.ledgerEntries(() => ({
    sort: 'bookedOn',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
