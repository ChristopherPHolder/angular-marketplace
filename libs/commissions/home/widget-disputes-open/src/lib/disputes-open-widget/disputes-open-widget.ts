import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/commissions/home/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { LEDGER_ENTRY_SIDE_OPTIONS } from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryLabel,
  LedgerEntryTitlePipe,
} from '@marketplace/entities/ledger-entry/ui';
import {
  DisputesOpenOptions,
  readDisputesOpenOptions,
} from '../disputes-open-options';

/** Bookings that are not posted because somebody objects. */
@Component({
  selector: 'commissions-disputes-open-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './disputes-open-widget.html',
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
export class DisputesOpenWidget {
  private readonly widget = injectWidget<DisputesOpenOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readDisputesOpenOptions(this.widget.options);
  protected readonly ledgerEntries = this.store.ledgerEntries(() => ({
    sort: '-bookedOn',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
  protected readonly sideOptions = LEDGER_ENTRY_SIDE_OPTIONS;
}
