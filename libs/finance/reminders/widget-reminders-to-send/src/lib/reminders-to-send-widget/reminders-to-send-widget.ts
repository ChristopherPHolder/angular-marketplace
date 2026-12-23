import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InvoiceRow } from '@marketplace/entities/invoice/ui';
import { RemindersStore } from '@marketplace/finance/reminders/data-access';
import {
  RemindersToSendOptions,
  readRemindersToSendOptions,
} from '../reminders-to-send-options';

/** Who to remind, the longest overdue first. */
@Component({
  selector: 'finance-reminders-to-send-widget',
  imports: [EmptyState, ErrorMessage, InvoiceRow, LoadingState, TextPipe],
  templateUrl: './reminders-to-send-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((invoices.hasValue() && !invoices.value().items.length))`,
  },
})
export class RemindersToSendWidget {
  private readonly widget = injectWidget<RemindersToSendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RemindersStore);
  protected readonly options = readRemindersToSendOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'overdue' },
    pageSize: this.options.count,
  }));
}
