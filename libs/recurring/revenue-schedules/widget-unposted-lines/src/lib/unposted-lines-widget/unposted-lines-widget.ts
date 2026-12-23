import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { LEDGER_ENTRY_SIDE_OPTIONS } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryLabel,
  LedgerEntryTitlePipe,
} from '@marketplace/entities/ledger-entry/ui';
import { RevenueSchedulesStore } from '@marketplace/recurring/revenue-schedules/data-access';
import {
  UnpostedLinesOptions,
  readUnpostedLinesOptions,
} from '../unposted-lines-options';

/** Bookings that are still drafts. */
@Component({
  selector: 'recurring-unposted-lines-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unposted-lines-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((ledgerEntries.hasValue() && !ledgerEntries.value().items.length))`,
  },
})
export class UnpostedLinesWidget {
  private readonly widget = injectWidget<UnpostedLinesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RevenueSchedulesStore);
  protected readonly options = readUnpostedLinesOptions(this.widget.options);
  protected readonly ledgerEntries = this.store.list(() => ({
    sort: 'bookedOn',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
  protected readonly sideOptions = LEDGER_ENTRY_SIDE_OPTIONS;
}
