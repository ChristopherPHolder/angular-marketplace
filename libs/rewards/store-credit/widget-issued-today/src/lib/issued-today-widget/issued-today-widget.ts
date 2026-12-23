import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LedgerEntryRow } from '@marketplace/entities/ledger-entry/ui';
import { StoreCreditStore } from '@marketplace/rewards/store-credit/data-access';
import {
  IssuedTodayOptions,
  readIssuedTodayOptions,
} from '../issued-today-options';

/** The credit that was given last. */
@Component({
  selector: 'rewards-issued-today-widget',
  imports: [EmptyState, ErrorMessage, LedgerEntryRow, LoadingState, TextPipe],
  templateUrl: './issued-today-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((ledgerEntries.hasValue() && !ledgerEntries.value().items.length))`,
  },
})
export class IssuedTodayWidget {
  private readonly widget = injectWidget<IssuedTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StoreCreditStore);
  protected readonly options = readIssuedTodayOptions(this.widget.options);
  protected readonly ledgerEntries = this.store.list(() => ({
    sort: '-bookedOn',
    filters: { status: 'posted' },
    pageSize: this.options.count,
  }));
}
